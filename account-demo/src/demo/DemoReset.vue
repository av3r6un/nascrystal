<script setup lang="ts">
import { ref } from 'vue';
import { defaults } from './data';
import { accounts, session } from './auth';
import { notify } from '../account';
import ModalBox from '../components/ModalBox.vue';

const open = ref(false);

function reset() {
  if (!session.value) return;
  accounts[session.value].value = structuredClone(defaults[session.value]);
  open.value = false;
  notify('Демо-данные восстановлены');
}
</script>

<template>
  <button class="link" @click="open = true">Сбросить демо-данные</button>
  <Teleport to="body">
    <ModalBox v-if="open" title="Сбросить демо-данные?" @close="open = false">
      <div class="stack">
        <p>Вернутся исходные данные профиля, пароль, избранное, просмотры и корзина для {{ session }}. Вы останетесь в кабинете.</p>
        <div class="actions">
          <button class="btn btn_add" autofocus @click="open = false">Отмена</button>
          <button class="btn btn_submit" @click="reset">Сбросить</button>
        </div>
      </div>
    </ModalBox>
  </Teleport>
</template>
