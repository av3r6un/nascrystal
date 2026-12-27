<script setup lang="ts">
import { ref } from 'vue';
import { account, notify } from '../account';
import { profileError } from '../shop';
import ModalBox from './ModalBox.vue';

defineProps<{ mode: 'profile' | 'password' }>();
const emit = defineEmits<{ close: [] }>();
const profile = ref({ ...account.value.profile });
const current = ref('');
const password = ref('');
const confirmation = ref('');
const error = ref('');

function edit() {
  error.value = profileError(profile.value);
  if (error.value) return;
  account.value.profile = profile.value;
  notify('Данные профиля обновлены');
  emit('close');
}

function changePassword() {
  if (current.value !== account.value.password) error.value = 'Неверный текущий пароль.';
  else if (password.value.trim().length < 6) error.value = 'Введите не менее 6 символов.';
  else if (password.value === current.value) error.value = 'Новый пароль совпадает с текущим.';
  else if (password.value !== confirmation.value) error.value = 'Пароли не совпадают.';
  else {
    account.value.password = password.value;
    notify('Пароль изменён');
    emit('close');
  }
}
</script>

<template>
  <ModalBox :title="mode === 'profile' ? 'Личные данные' : 'Изменить пароль'" @close="emit('close')">
    <form
      class="stack"
      novalidate
      @input="error = ''"
      @submit.prevent="mode === 'profile' ? edit() : changePassword()"
    >
      <template v-if="mode === 'profile'">
        <label>Имя и фамилия<input class="input_wide" v-model.trim="profile.name" maxlength="80" required></label>
        <label>Телефон<input class="input_wide"
v-model.trim="profile.phone"
type="tel"
maxlength="24"
required></label>
        <label>Электронная почта<input class="input_wide"
v-model.trim="profile.email"
type="email"
maxlength="120"
required></label>
        <label>Telegram / MAX (необязательно)<input class="input_wide" v-model.trim="profile.messenger" placeholder="@username"></label>
        <label>Адрес доставки (необязательно)
          <textarea class="input_wide-textarea" v-model.trim="profile.address" rows="2" maxlength="200" />
        </label>
      </template>
      <template v-else>
        <p>Используйте тестовый пароль. В демоверсии он хранится в браузере в открытом виде.</p>
        <label>Текущий пароль<input class="input_wide"
v-model="current"
type="password"
autocomplete="current-password"
required></label>
        <label>Новый пароль<input class="input_wide"
v-model="password"
type="password"
autocomplete="new-password"
required></label>
        <label>Повторите пароль<input class="input_wide"
v-model="confirmation"
type="password"
autocomplete="new-password"
required></label>
      </template>
      <p v-if="error" class="error" role="alert">{{ error }}</p>
      <div class="actions">
        <button class="btn btn_submit">Сохранить</button>
        <button type="button" class="btn btn_add" @click="emit('close')">Отмена</button>
      </div>
    </form>
  </ModalBox>
</template>
