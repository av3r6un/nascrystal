// Fixed keys only. Never share user, order, stock or payment data across requests.
type PublicKey = 'settings' | 'ru' | 'en';
type Payload = Record<string, unknown>;
type Entry = {
  value?: Payload;
  freshUntil: number;
  staleUntil: number;
  pending?: Promise<Payload>;
};

const entries = new Map<PublicKey, Entry>();

export function invalidatePublicData(...keys: PublicKey[]) {
  // A pending refresh only writes to its old entry, never to its replacement.
  for (const key of keys) entries.delete(key);
}

export async function readPublicData(key: PublicKey, load: () => Promise<Payload>): Promise<Payload> {
  const entry: Entry = entries.get(key) ?? { freshUntil: 0, staleUntil: 0 };
  if (entry.value && Date.now() < entry.freshUntil) return entry.value;
  if (entry.pending) return entry.pending;

  entries.set(key, entry);
  entry.pending = Promise.resolve().then(load).then((value) => {
    const now = Date.now();
    entry.value = value;
    entry.freshUntil = now + (key === 'settings' ? 30_000 : 60_000);
    entry.staleUntil = now + 300_000;
    return value;
  }).catch((error: unknown) => {
    const now = Date.now();
    if (!entry.value || now >= entry.staleUntil) throw error;
    entry.freshUntil = Math.min(now + 5_000, entry.staleUntil);
    return entry.value;
  }).finally(() => {
    delete entry.pending;
  });
  return entry.pending;
}
