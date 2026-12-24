<script setup lang="ts">
import { computed } from 'vue';
import user from '../../../public/icons/user.svg';
import phone from '../../../public/icons/phone.svg';
import email from '../../../public/icons/email.svg';
import phoneBig from '../../../public/icons/phone-big.svg';
import emailBig from '../../../public/icons/email-big.svg';
import telegram from '../../../public/icons/telegram.svg';
import cart from '../../../public/icons/cart.svg';
import diamond from '../../../public/icons/diamond.svg';
import repeat from '../../../public/icons/refresh.svg';
import trash from '../../../public/icons/trash.svg';
import minus from '../../../public/icons/minus.svg';
import plus from '../../../public/icons/plus-small.svg';
import burger from '../../../public/icons/burger.svg';
import close from '../../../public/icons/burger-close.svg';
import back from '../../../public/icons/arrow-left.svg';

const icons: Record<string, string> = {
  user, phone, email, cart, diamond, repeat, trash, minus, burger, close, telegram, back,
  'plus-small': plus, 'phone-big': phoneBig, 'email-big': emailBig,
};
const props = defineProps<{ name: string; size?: number }>();
const key = computed(() => props.name.replace(/^nsc:/, ''));
const labels: Record<string, string> = { minus: 'Уменьшить количество', 'plus-small': 'Увеличить количество' };
</script>

<template>
  <svg
    v-if="name === 'heart'"
    class="icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    aria-hidden="true"
  >
    <path d="M20.5 5.7a5.4 5.4 0 0 0-7.6 0l-.9.9-.9-.9a5.4 5.4 0 0 0-7.6 7.6L12 21.5l8.5-8.2a5.4 5.4 0 0 0 0-7.6Z" />
  </svg>
  <img
    v-else
    class="icon"
    :src="icons[key]"
    :alt="labels[key] || ''"
    :width="size"
    :height="size"
  >
</template>

<style>
.icon { display: inline-block; flex: none; vertical-align: middle; }
.icon:not([width]) { width: 1.25em; height: 1.25em; }
</style>
