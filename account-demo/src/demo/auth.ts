import { ref, watch, type Ref } from 'vue';
import { users, type Account, type User } from './data';
import { isUser, loadAccount, readSession, save } from './storage';

export const session = ref(readSession());
export const accounts = {} as Record<User, Ref<Account>>;

for (const id of users) {
  const state = ref(loadAccount(id));
  accounts[id] = state;
  watch(state, data => save(id, JSON.stringify(data)), { deep: true });
}

export function login(id: string, password: string) {
  if (!isUser(id) || accounts[id].value.password !== password) return false;
  session.value = id;
  save('session', id);
  return true;
}

export function logout() {
  session.value = null;
  save('session', null);
}
