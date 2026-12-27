<script setup lang="ts">
import { ref } from 'vue';
import StockQuantity from '@storefront/stock/Quantity.vue';
import { account, viewed, addToCart, toggleFavorite } from '../account';
import { product, money } from '../shop';
import ProductImage from '../components/ProductImage.vue';
import UiIcon from '../components/UiIcon.vue';

const props = defineProps<{ id: string }>();
const item = product(props.id);
const quantity = ref(1);
viewed(item.id);
</script>

<template>
  <RouterLink :to="{ name: 'catalog' }" class="btn btn_add">
    <UiIcon name="back" />Каталог
  </RouterLink>
  <article class="stock_row">
    <ProductImage class="stock_image" :item="item" />
    <div class="stock_info">
      <p>{{ item.category }}</p>
      <h1>{{ item.name }}</h1>
      <div class="attribute"><span>Размер</span>{{ item.size }}</div>
      <div class="attribute"><span>В упаковке</span>{{ item.pack }} шт.</div>
      <div class="price">{{ money(item.price) }}</div>
      <p class="quantity-title">Количество</p>
      <StockQuantity v-model="quantity" :max="Number.MAX_SAFE_INTEGER" />
      <button class="btn btn_submit" @click="addToCart([{ id, quantity }])">Добавить в корзину</button>
      <button class="btn btn_add" :aria-pressed="account.favorites.includes(id)" @click="toggleFavorite(id)">
        <UiIcon name="heart" />
        {{ account.favorites.includes(id) ? 'В избранном' : 'В избранное' }}
      </button>
    </div>
  </article>
</template>

<style lang="scss" scoped>
.stock_row { display: flex; gap: 48px; align-items: flex-start; margin-top: 24px; }
.stock_image, .stock_info { width: 50%; }
.stock_image { border-radius: 12px; }
.stock_info { display: flex; flex-direction: column; gap: 10px; }
h1 { font: 600 32px $title-font; }
p, span { color: $light-brown; }
.attribute { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid $semi-grey; }
.attribute span { font-weight: 300; }
.price { margin: 10px 0 20px; font-size: 24px; font-weight: bold; }
.quantity-title { text-transform: uppercase; }
@media (max-width: 730px) {
  .stock_row { flex-direction: column; align-items: center; gap: 24px; }
  .stock_image, .stock_info { width: min(100%, 460px); }
  .stock_info { align-items: center; }
  .attribute { width: 100%; }
}
</style>
