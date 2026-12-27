import { products, type Line, type Profile } from './demo/data';

export const catalog = products;

const currency = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 });
const calendar = new Intl.DateTimeFormat('ru-RU', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const money = (amount: number) => currency.format(amount);
export const dateLabel = (iso: string) => calendar.format(new Date(iso)).replace(/\sг\.$/, '');
export const product = (id: string) => products.find(item => item.id === id)!;
export const total = (lines: Line[]) => lines.reduce((sum, line) => sum + product(line.id).price * line.quantity, 0);

export function favoriteCategory(lines: Line[]) {
  const counts = new Map<string, number>();
  for (const { id, quantity } of lines) {
    const { category } = product(id);
    counts.set(category, (counts.get(category) ?? 0) + quantity);
  }
  return [...counts].sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'Пока нет';
}

export function profileError(profile: Profile) {
  if (profile.name.length < 2 || !/\p{L}/u.test(profile.name)) return 'Укажите имя, минимум 2 символа.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) return 'Проверьте адрес электронной почты.';
  if (!/^\+?[\d\s()-]+$/.test(profile.phone) || !/^\d{10,15}$/.test(profile.phone.replace(/\D/g, ''))) {
    return 'Укажите номер телефона, от 10 до 15 цифр.';
  }
  if (profile.messenger && !/^@?[\w.]{3,32}$/.test(profile.messenger)) return 'Проверьте имя в мессенджере. Пример: @daria_demo.';
  return '';
}
