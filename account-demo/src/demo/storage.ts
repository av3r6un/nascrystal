import { ref } from 'vue';
import { defaults, users, type Account, type User } from './data';
import { product, profileError } from '../shop';

const prefix = 'nascrystal:lk-demo:v1:';
export const storageUnavailable = ref(false);

function read(key: string) {
  try {
    return typeof window === 'undefined' ? null : window.localStorage.getItem(prefix + key);
  } catch {
    storageUnavailable.value = true;
    return null;
  }
}

export function save(key: string, value: string | null) {
  if (typeof window === 'undefined') return;
  try {
    if (value === null) window.localStorage.removeItem(prefix + key);
    else window.localStorage.setItem(prefix + key, value);
  } catch {
    storageUnavailable.value = true;
  }
}

export const isUser = (id: unknown): id is User => users.some(user => user === id);

export function readSession() {
  const id = read('session');
  return isUser(id) ? id : null;
}

function validAccount(data: Account) {
  const validIds = (ids: string[]) => Array.isArray(ids) && ids.every(id => product(id)) && new Set(ids).size === ids.length;
  return data?.profile && Object.keys(defaults.demo.profile).every(key =>
    typeof data.profile[key as keyof Account['profile']] === 'string')
    && !profileError(data.profile)
    && typeof data.password === 'string' && data.password.trim().length >= 4
    && validIds(data.favorites) && validIds(data.recent)
    && Array.isArray(data.cart) && validIds(data.cart.map(line => line.id))
    && data.cart.every(line => Number.isSafeInteger(line.quantity) && line.quantity > 0);
}

export function loadAccount(id: User) {
  const raw = read(id);
  if (raw !== null) {
    try {
      const account = JSON.parse(raw);
      if (validAccount(account)) return account as Account;
    } catch {
      // Corrupt or incomplete data belongs only to this demo user.
    }
    save(id, null);
  }
  return structuredClone(defaults[id]);
}
