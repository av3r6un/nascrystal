<script setup lang="ts">
import { computed } from 'vue';
import StockCard from '../../../app/components/stock/Card.vue';
import image from '../../../public/img/banner1.png';
import type { Product } from '../demo/data';
import { account, toggleFavorite, addToCart } from '../account';
import UiIcon from './UiIcon.vue';

const props = defineProps<{ item: Product; compact?: boolean }>();

const stock = computed(() => ({
  id: props.item.id,
  name: props.item.name,
  category: { name: props.item.size + ' · ' + props.item.pack + ' шт.' },
  images: [{ url: image }],
  variants: [{ attributes: [] }],
  min_price: props.item.price,
}));
</script>

<template>
  <article class="card" :style="{ '--crop': item.crop, '--tint': item.tint }">
    <StockCard :product="stock" />
    <template v-if="!compact">
      <button
        class="icon-btn favorite"
        :aria-label="'Избранное · ' + item.name"
        :aria-pressed="account.favorites.includes(item.id)"
        @click="toggleFavorite(item.id)"
      >
        <UiIcon name="heart" />
      </button>
      <div class="buy">
        <button class="btn btn_submit" @click="addToCart([{ id: item.id, quantity: 1 }])">В корзину</button>
      </div>
    </template>
  </article>
</template>

<style lang="scss" scoped>
.card {
  width: min(100%, 290px);
  position: relative;
  scroll-snap-align: start;
  background: $light-pink;
  border-radius: 8px;
}
.card :deep(.product_image) { width: 100%; background: var(--tint); }
.card :deep(.base_image) { object-position: var(--crop); transform-origin: var(--crop); transform: scale(3.4); mix-blend-mode: multiply; }
.card :deep(.product_more a::after) { content: ''; position: absolute; inset: 0; }
.card :deep(.product_more a:focus-visible::after) { outline: 2px solid $brown; }
.buy { padding: 0 20px 20px; }
.buy button { position: relative; }
.favorite { position: absolute; top: 12px; right: 12px; background: $white; border-radius: 50%; }
</style>
