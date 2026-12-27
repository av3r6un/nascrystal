<script setup lang="ts">
import { account } from '../account';
import ItemList from '../components/ItemList.vue';
</script>

<template>
  <div class="heading">
    <h1 class="base_title a-left">Корзина</h1>
    <RouterLink class="btn btn_add" :to="{ name: 'catalog' }">Перейти в каталог</RouterLink>
  </div>
  <ItemList v-if="account.cart.length" :lines="account.cart" editable />
  <p v-else class="empty">Корзина пока пуста. Добавьте товары из каталога или повторите заказ.</p>
</template>
