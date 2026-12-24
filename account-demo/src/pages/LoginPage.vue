<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { login } from '../demo/auth';
import { users } from '../demo/data';

const router = useRouter();
const username = ref('');
const password = ref('');
const error = ref('');

function submit() {
  if (login(username.value, password.value)) router.replace({ name: 'account' });
  else error.value = 'Неверный логин или пароль. Попробуйте ещё раз.';
}
</script>

<template>
  <article class="login">
    <h1 class="base_title">Авторизация</h1>
    <form @submit.prevent="submit" @input="error = ''">
      <input
        v-model.trim="username"
        class="input_wide"
        placeholder="Логин"
        aria-label="Логин"
        autocomplete="username"
        required
      >
      <input
        v-model="password"
        class="input_wide"
        type="password"
        placeholder="Пароль"
        aria-label="Пароль"
        autocomplete="current-password"
        required
      >
      <button class="btn btn_submit">Войти</button>
      <p v-if="error" class="error" role="alert">{{ error }}</p>
    </form>
    <div class="presets">
      <p>Демо-доступ · исходный пароль совпадает с логином</p>
      <div class="actions">
        <button
          v-for="user in users"
          :key="user"
          type="button"
          class="btn btn_add"
          @click="username = password = user; error = ''"
        >{{ user }}</button>
      </div>
    </div>
  </article>
</template>

<style lang="scss" scoped>
.login {
  margin: 0 auto;
  padding: 32px;
  max-width: 450px;
  width: 100%;
  border-radius: 8px;
  background: $light-pink;
}
h1 { margin-bottom: 20px; }
.error { margin-top: 16px; font-size: 14px; }
.presets { margin-top: 24px; color: $light-brown; font-size: 13px; }
.actions { margin-top: 12px; }
.actions button { flex: 1; }
@media (max-width: 480px) {
  .login { padding: 24px 16px; }
  .actions { gap: 6px; }
  .actions button { padding: 0 6px; }
}
</style>
