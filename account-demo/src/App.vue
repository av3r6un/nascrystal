<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { session, logout } from './demo/auth';
import { storageUnavailable } from './demo/storage';
import { contacts, footer, hours } from './demo/storefront';
import { account, notice } from './account';
import DemoReset from './demo/DemoReset.vue';
import UiIcon from './components/UiIcon.vue';

const route = useRoute();
const router = useRouter();
const menu = ref(false);
const count = computed(() => account.value.cart.reduce((n, item) => n + item.quantity, 0));
const links = [
  { name: 'catalog', label: 'Каталог' },
  { name: 'account', label: 'Личный кабинет' },
];

watch(() => route.path, () => { menu.value = false; });

function signOut() {
  notice.value = '';
  logout();
  router.replace({ name: 'login' });
}
</script>

<template>
  <header class="header" @keydown.esc="menu = false">
    <div class="header_pre">
      <div class="header_pre-wrapper">
        <span class="header_pre-item"><UiIcon name="phone" :size="15" />{{ contacts.phone }}</span>
        <span class="header_pre-item email"><UiIcon name="email" :size="15" />{{ contacts.email }}</span>
        <span class="header_pre-item">{{ hours.short }}</span>
      </div>
    </div>
    <div class="header_nav">
      <RouterLink class="header_nav-item logo" :to="{ name: session ? 'account' : 'login' }" @click="menu = false">
        {{ footer.title }}
      </RouterLink>
      <template v-if="session">
        <button v-if="menu"
class="backdrop"
tabindex="-1"
aria-label="Закрыть меню"
@click="menu = false" />
        <nav id="navigation" class="header_navbar" :class="{ shown: menu }" aria-label="Навигация">
          <div v-for="link in links" :key="link.name" class="header_navbar-item">
            <RouterLink :to="{ name: link.name }" @click="menu = false">{{ link.label }}</RouterLink>
          </div>
          <button class="header_navbar-item" @click="signOut">Выйти</button>
        </nav>
        <RouterLink class="cart" :to="{ name: 'cart' }" :aria-label="'Корзина, ' + count" @click="menu = false">
          <UiIcon name="cart" :size="24" />
          <span v-if="count" class="cart_size">{{ count }}</span>
        </RouterLink>
        <button
          class="burger icon-btn"
          aria-label="Меню"
          aria-controls="navigation"
          :aria-expanded="menu"
          @click="menu = !menu"
        >
          <UiIcon :name="menu ? 'close' : 'burger'" :size="24" />
        </button>
      </template>
    </div>
  </header>
  <main class="content wp-px0" :class="{ guest: !session }">
    <p v-if="storageUnavailable" class="warning" role="alert">
      Хранилище браузера недоступно. После перезагрузки изменения могут потеряться.
    </p>
    <RouterView v-if="session || route.name === 'login'" :key="route.path" />
  </main>
  <footer class="footer">
    <div class="footer_wrapper">
      <div class="footer_menu">
        <div class="footer_info">
          <div class="footer_info-title">{{ footer.title }}</div>
          <p class="footer_info-description">{{ footer.description }}</p>
        </div>
        <div v-if="session" class="footer_navbar">
          <div class="footer_navbar-item first">{{ footer.navbar }}</div>
          <RouterLink v-for="link in links" :key="link.name" class="footer_navbar-item" :to="{ name: link.name }">{{ link.label }}</RouterLink>
          <RouterLink class="footer_navbar-item" :to="{ name: 'cart' }">Корзина</RouterLink>
        </div>
        <div class="footer_contacts">
          <div class="footer_contacts-item first">{{ footer.contacts }}</div>
          <p class="footer_contacts-item">{{ contacts.phone }}</p>
          <p class="footer_contacts-item">{{ contacts.email }}</p>
        </div>
        <div class="footer_hours">
          <div class="footer_hours-item first">{{ footer.work_hours }}</div>
          <p v-for="day in hours.long" :key="day" class="footer_hours-item">{{ day }}</p>
        </div>
      </div>
      <div class="footer_copy">
        {{ footer.copyright }}
        <DemoReset v-if="session && route.name === 'account'" />
      </div>
    </div>
  </footer>
  <div role="status" aria-live="polite">
    <div v-if="notice" class="toast">{{ notice }}</div>
  </div>
</template>

<style lang="scss" scoped>

.header{
  position: fixed;
  z-index: 5;
  background: $white;
  width: 100%;
  top: 0;
  &_pre{
    border-bottom: 0.8px solid $semi-grey;
    font-size: 14px;
    &-wrapper{
      max-width: $wrapper-width;
      margin: $wrapper-pos;
      padding: $wrapper-px0;
      display: flex;
      align-items: center;
      gap: 20px;
      height: 32px;
    }
    &-item{
      color: $light-grey;
      font-weight: 300;
      display: flex;
      align-items: center;
      .icon{
        margin-right: 7px;
      }
      &:last-child{
        margin-left: auto;
      }
      &.email{
        @media screen {
          @media (max-width: 560px) {
            display: none;
          }
        }
      }
    }
  }
  &_nav{
    display: flex;
    align-items: center;
    justify-content: space-between;
    max-width: $wrapper-width;
    margin: $wrapper-pos;
    padding: $wrapper-px0;
    height: 64px;
    .cart{
      margin-left: auto;
      position: relative;
      .cart_size{
        position: absolute;
        background: $brown;
        color: $white;
        border-radius: 50%;
        min-width: 16px;
        padding: 0 3px;
        height: 16px;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 12px;
        right: -5px;
        bottom: -3px;
      }
    }
    &-item{
      &.logo{
        font-family: $title-font;
        font-weight: bold;
        font-size: 24px;
        text-transform: none;
        margin-right: auto;
        color: $brown;
      }
    }
  }
  &_navbar{
    display: flex;
    align-items: center;
    gap: 32px;
    @media screen {
      @media (max-width: 768px) {
        display: none;
      }
    }
    &-item{

      font-family: $text-font;
      font-size: 18px;
      text-transform: uppercase;
      color: $light-brown;
      @media (max-width: 768px) {
        font-size: 16px;
      }
    }
  }
}


.footer{
  background: $pinky;
  &_wrapper{
    max-width: $wrapper-width;
    margin: $wrapper-pos;
    padding: $wrapper-px64;
  }
  &_menu{
    display: flex;
    gap: 40px;
    justify-content: space-between;
    font-weight: 300;
    font-size: 14px;
    color: $light-brown;
    @media screen {
      @media (max-width: 766px) {
        flex-basis: 275px;
        flex-wrap: wrap;
      }
      @media (max-width: 666px) {
        flex-direction: column;
        align-items: center;

      }
    }
  }
  &_info{
    &-title{
      font-family: $title-font;
      color: $brown;
      font-size: 20px;
      margin-bottom: 15px;
      font-weight: 600;
    }
    &-description{
      max-width: 274px;
      font-size: 14px;
      color: $light-brown;
    }
  }
  &_navbar,
  &_contacts,
  &_hours{
    @media (max-width: 766px) {
      flex-basis: 275px;
    }
    @media (max-width: 666px) {
      flex-basis: auto;
      width: min(100%, 275px);
    }
    &-item{
      margin-bottom: 10px;
    }
  }
  .first{
    text-transform: uppercase;
    margin-bottom: 16px;
  }
  &_copy{
    text-align: center;
    margin-top: 48px;
    color: $light-brown;
    font-size: 14px;
  }
}

.header_navbar button:hover { color: $yellow-brown; }
.header_navbar .header_navbar-item { text-align: left; }
.header_nav .cart .cart_size { border-radius: 12px; }
.burger, .backdrop { display: none; }
.guest { display: flex; flex-direction: column; justify-content: center; min-height: calc(100svh - 97px); }
.footer_menu a { display: block; }
.footer_copy { display: grid; justify-items: center; gap: 18px; }
@media (max-width: 768px) {
  .burger { display: flex; margin-left: 20px; }
  .backdrop { display: block; position: fixed; inset: 97px 0 0; width: 100%; background: $blur; }
  nav.shown {
    position: fixed;
    right: 0;
    inset-block: 97px 0;
    display: flex;
    flex-direction: column;
    align-items: start;
    gap: 20px;
    padding: 24px;
    background: $light-pink;
  }
}
@media (max-width: 600px) {
  .header_pre-item.email { display: none; }
  .header_pre-wrapper, .header_nav { padding: 0 20px; gap: 6px; }
  .header_pre { font-size: 12px; }
  .footer_wrapper { padding: 40px 20px; }
}
@media (max-width: 360px) {
  .header_pre { font-size: 11px; }
  .header_pre .icon { display: none; }
}
</style>
