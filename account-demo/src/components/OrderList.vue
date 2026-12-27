<script setup lang="ts">
import { computed } from 'vue';
import { purchases, addToCart } from '../account';
import { dateLabel, money, total } from '../shop';
import OrderSteps from './OrderSteps.vue';
import UiIcon from './UiIcon.vue';

const active = computed(() => purchases.value.filter(order => typeof order.status === 'object'));
const history = computed(() => purchases.value.filter(order => typeof order.status === 'string'));
</script>

<template>
  <section>
    <h2 class="heading">Активные заказы</h2>
    <div v-if="active.length" class="active">
      <article v-for="order in active" :key="order.number" class="panel order">
        <div class="summary">
          <div>
            <h3>Заказ № {{ order.number }}</h3>
          </div>
          <div class="price">{{ money(total(order.lines)) }}</div>
        </div>
        <div class="shipping">
          <div><div class="label">Дата</div>{{ dateLabel(order.date) }}</div>
          <div><div class="label">Доставка</div>{{ order.delivery }}</div>
        </div>
        <OrderSteps v-if="typeof order.status === 'object'" :phase="order.status.phase" />
        <div class="bottom">
          <RouterLink class="btn btn_add" :to="{ name: 'order', params: { number: order.number } }">
            Подробнее
          </RouterLink>
        </div>
      </article>
    </div>
    <p v-else class="empty">Сейчас нет заказов в работе.</p>
  </section>
  <section>
    <h2 class="heading">История заказов</h2>
    <table v-if="history.length">
      <thead>
        <tr class="label">
          <th>Номер заказа</th><th>Дата</th><th>Сумма</th><th>Статус</th><th>Действия</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="order in history" :key="order.number">
          <td>№ {{ order.number }}</td>
          <td>{{ dateLabel(order.date) }}</td>
          <td class="price">{{ money(total(order.lines)) }}</td>
          <td><span class="label status" :class="{ error: order.status === 'Возврат' }">{{ order.status }}</span></td>
          <td>
            <div class="actions">
              <button class="btn btn_add" @click="addToCart(order.lines, true)">
                <UiIcon name="repeat" /> Повторить
              </button>
              <RouterLink class="link" :to="{ name: 'order', params: { number: order.number } }">
                Подробнее
              </RouterLink>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
    <p v-else class="empty">Здесь появятся завершённые заказы.</p>
  </section>
</template>

<style lang="scss" scoped>
.active { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; }
.order { display: grid; grid-template-columns: minmax(0, 1fr); align-content: space-between; gap: 24px; }
.summary, .shipping > div { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
.shipping { display: grid; gap: 8px; font-size: 14px; text-align: right; }
.label { color: $light-brown; }
.price { font-weight: 600; white-space: nowrap; }
.bottom a { width: 100%; }
table { width: 100%; text-align: left; font-size: 14px; }
th, td { padding: 16px 10px; border-bottom: 1px solid $pinky; vertical-align: middle; }
th { border-color: $semi-grey; }
th:first-child, td:first-child { padding-left: 0; }
td:first-child { font-weight: 600; }
th:last-child, td:last-child { padding-right: 0; text-align: right; }
.status { color: $light-green; font-weight: 600; font-size: 12px; text-transform: uppercase; }
.status.error { color: $light-red; }
.actions { justify-content: end; gap: 24px; }
tbody tr:hover { background: $white; }
@media (max-width: 930px) {
  .active { grid-template-columns: minmax(0, 1fr); }
  table, tbody { display: block; }
  thead { display: none; }
  tbody tr { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 8px; padding: 16px 0; border-bottom: 1px solid $semi-grey; }
  tbody tr td { padding: 0; border: 0; }
  td:nth-child(2) { grid-row: 2; }
  td:nth-child(3), td:nth-child(4) { text-align: right; }
  td:last-child { grid-column: 1 / -1; margin-top: 6px; }
  .actions { justify-content: start; }
}
@media (max-width: 500px) {
  .order { padding: 16px; }
  .summary { flex-wrap: wrap; }
  .summary h3 { font-size: 21px; }
}
</style>
