<script setup lang="ts">
import { computed } from 'vue';
import { account, purchases } from '../account';
import { money, product, total, favoriteCategory } from '../shop';
import ProfileCard from '../components/ProfileCard.vue';
import ProductCard from '../components/ProductCard.vue';
import OrderList from '../components/OrderList.vue';
import StoreStats from '../../../app/components/blocks/stats/View.vue';

const paid = computed(() => purchases.value.filter(order => order.status !== 'Возврат').flatMap(order => order.lines));
const stats = computed(() => [
  { caption: 'Всего заказов', title: purchases.value.length },
  { caption: 'Сумма покупок', title: money(total(paid.value)) },
  { caption: 'Любимая категория', title: favoriteCategory(paid.value) },
] as const);
</script>

<template>
  <div class="dashboard">
    <div class="intro">
      <h1 class="base_title a-left">Личный кабинет</h1>
      <p>Здесь вы можете отслеживать заказы, просматривать историю покупок и управлять личными данными.</p>
    </div>
    <ProfileCard />
    <section>
      <h2 class="heading">Статистика за всё время</h2>
      <StoreStats :model-value="{ content: stats }" />
    </section>
    <OrderList />
    <section>
      <div class="heading">
        <h2>Избранное</h2>
        <RouterLink class="btn btn_add" :to="{ name: 'catalog' }">Перейти в каталог</RouterLink>
      </div>
      <div v-if="account.favorites.length" class="products">
        <ProductCard v-for="id in account.favorites" :key="id" :item="product(id)" />
      </div>
      <p v-else class="empty">Нажмите на сердечко в каталоге, чтобы сохранить товар.</p>
    </section>
    <section>
      <h2 class="heading">Недавно просмотренные</h2>
      <div v-if="account.recent.length" class="recent" tabindex="0" aria-label="Просмотренные товары">
        <ProductCard v-for="id in account.recent" :key="id" :item="product(id)" compact />
      </div>
      <p v-else class="empty">Здесь появятся товары, которые вы открывали.</p>
    </section>
  </div>
</template>

<style lang="scss" scoped>
.dashboard { display: grid; grid-template-columns: minmax(0, 1fr); gap: 64px; }
.intro { margin-bottom: -24px; }
.intro p { margin-top: 16px; color: $light-brown; line-height: 1.5; }
.stat_list :deep(.stat) { flex: 1; }
.stat_list :deep(.stat_wrapper) { height: 100%; min-width: 0; display: flex; flex-direction: column; justify-content: center; }
.recent {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: min(290px, 94%);
  gap: 24px;
  overflow-x: auto;
  scroll-snap-type: x proximity;
  scrollbar-color: $light-grey $pinky;
  scrollbar-width: thin;
  padding-bottom: 16px;
}
@media (max-width: 846px) {
  .stat_list { gap: 16px; }
  .stat_list :deep(.stat) { flex-basis: 40%; }
  .stat_list :deep(.stat_wrapper) { padding: 24px 12px; }
}
@media (max-width: 600px) {
  .dashboard { gap: 40px; }
  .intro { margin-bottom: -12px; }
  .stat_list { gap: 12px; }
  .stat_list :deep(.stat_title) { font-size: 26px; margin-bottom: 10px; }
}
</style>
