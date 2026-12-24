<script setup lang="ts">
import { purchases, addToCart } from '../account';
import { dateLabel } from '../shop';
import OrderSteps from '../components/OrderSteps.vue';
import ItemList from '../components/ItemList.vue';
import UiIcon from '../components/UiIcon.vue';

const props = defineProps<{ number: string }>();
const order = purchases.value.find(item => item.number === props.number)!;
</script>

<template>
  <div class="purchase">
    <UiIcon name="diamond" :size="32" />
    <h1 class="base_title">Заказ № {{ number }}</h1>
    <OrderSteps v-if="typeof order.status === 'object'" :phase="order.status.phase" />
    <div class="details">
      <div class="panel">
        <h3>Информация о заказе</h3>
        <p><span>Дата оформления</span>{{ dateLabel(order.date) }}</p>
        <p v-if="typeof order.status === 'string'" :class="{ error: order.status === 'Возврат' }">
          <span>Статус</span>{{ order.status }}
        </p>
        <p v-else><span>Оплата</span>Подтверждена</p>
      </div>
      <div class="panel">
        <h3>Информация о доставке</h3>
        <p>{{ order.delivery }}</p>
        <p>{{ order.address }}</p>
      </div>
    </div>
    <button v-if="typeof order.status === 'string'" class="btn btn_add" @click="addToCart(order.lines, true)">
      <UiIcon name="repeat" />Повторить заказ
    </button>
  </div>
  <h2 class="heading">Состав заказа</h2>
  <ItemList :lines="order.lines" />
</template>

<style lang="scss" scoped>
.purchase { display: flex; flex-direction: column; align-items: center; gap: 24px; margin-bottom: 48px; }
h1 { font-size: 32px; }
.steps { width: min(100%, 720px); }
.details { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; width: min(100%, 732px); }
.panel { padding: 12px; }
h3 { margin-bottom: 12px; }
p { display: flex; gap: 20px; justify-content: space-between; font-size: 14px; }
p + p { margin-top: 8px; }
span { color: $light-brown; }
@media (max-width: 715px) { .details { grid-template-columns: 1fr; max-width: 360px; } }
</style>
