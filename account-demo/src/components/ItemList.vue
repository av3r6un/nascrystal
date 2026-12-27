<script setup lang="ts">
import StockQuantity from '@storefront/stock/Quantity.vue';
import { account, notify } from '../account';
import type { Line } from '../demo/data';
import { money, product, total } from '../shop';
import ProductImage from './ProductImage.vue';
import UiIcon from './UiIcon.vue';

defineProps<{ lines: Line[]; editable?: boolean }>();

function change(id: string, quantity: number) {
  const { cart } = account.value;
  const index = cart.findIndex(item => item.id === id);
  if (quantity > 0) cart[index].quantity = quantity;
  else {
    cart.splice(index, 1);
    notify('Товар удалён из корзины');
  }
}
</script>

<template>
  <div class="items">
    <article class="panel" v-for="line in lines" :key="line.id">
      <RouterLink class="item" :to="{ name: 'product', params: { id: line.id } }">
        <ProductImage :item="product(line.id)" />
        <div>
          <h3>{{ product(line.id).name }}</h3>
          <div class="label">{{ product(line.id).size }} · {{ product(line.id).pack }} шт.</div>
          <p>{{ money(product(line.id).price) }} за уп.</p>
        </div>
      </RouterLink>
      <div v-if="editable" class="actions">
        <StockQuantity
          :model-value="line.quantity"
          :max="Number.MAX_SAFE_INTEGER"
          @update:model-value="change(line.id, $event)"
        />
        <button class="icon-btn" :aria-label="'Удалить ' + product(line.id).name" @click="change(line.id, 0)">
          <UiIcon name="trash" />
        </button>
      </div>
      <span v-else>{{ line.quantity }} уп.</span>
      <div class="price">{{ money(total([line])) }}</div>
    </article>
    <div class="sum"><h2>Итого</h2><h2>{{ money(total(lines)) }}</h2></div>
  </div>
</template>

<style lang="scss" scoped>
.items { display: grid; gap: 16px; }
article, .sum { display: grid; gap: 20px; align-items: center; grid-template-columns: 1fr auto minmax(100px, auto); }
article.panel { border-radius: 8px; }
.sum { grid-template-columns: 1fr auto; margin-top: 16px; }
.item { display: flex; align-items: center; gap: 20px; color: $light-brown; font-size: 14px; }
h3 { font-size: 20px; }
.item:hover h3 { text-decoration: underline; }
.photo { width: 80px; flex: none; border-radius: 8px; }
.label { margin: 6px 0; font-size: 12px; }
.price { text-align: right; font-weight: bold; }
.quantity { margin-bottom: 0; }
@media (max-width: 720px) {
  article { grid-template-columns: 1fr auto; padding: 16px; gap: 12px; }
  .item { grid-column: 1 / -1; gap: 14px; }
  .actions { gap: 4px; }
}
@media (max-width: 400px) {
  article { gap: 8px; padding: 12px; }
  .price { font-size: 14px; }
  .actions :deep(.quantity) { gap: 3px; }
}
</style>
