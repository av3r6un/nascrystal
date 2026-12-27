import { computed, ref } from 'vue';
import { accounts, session } from './demo/auth';
import { orders, type Line } from './demo/data';

export const account = computed(() => accounts[session.value!].value);
export const purchases = computed(() => orders[session.value!]);
export const notice = ref('');
let timeout: ReturnType<typeof setTimeout>;

export function notify(message: string) {
  clearTimeout(timeout);
  notice.value = message;
  timeout = setTimeout(() => { notice.value = ''; }, 3000);
}

export function toggleFavorite(id: string) {
  const { favorites } = account.value;
  const index = favorites.indexOf(id);
  if (index < 0) favorites.unshift(id);
  else favorites.splice(index, 1);
  notify(index < 0 ? 'Товар добавлен в избранное' : 'Товар удалён из избранного');
}

export function viewed(id: string) {
  account.value.recent = [id, ...account.value.recent.filter(item => item !== id)];
}

export function addToCart(lines: Line[], repeat = false) {
  const { cart } = account.value;
  for (const { id, quantity } of lines) {
    const line = cart.find(item => item.id === id);
    if (line) line.quantity += quantity;
    else cart.push({ id, quantity });
  }
  notify(repeat ? 'Товары из заказа добавлены в корзину' : 'Товар добавлен в корзину');
}
