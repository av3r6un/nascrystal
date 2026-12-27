<script setup lang="ts">
import OrderStatus from '../../../app/components/OrderStatus.vue';

defineProps<{ phase: string }>();
</script>

<template>
  <div class="steps">
    <OrderStatus :model-value="phase" />
  </div>
</template>

<style lang="scss" scoped>
.steps { container-type: inline-size; }
.steps :deep(.order_status-states) { justify-content: center; }
.steps :deep(.order_status-text) { animation: none !important; }
@container (min-width: 500px) and (max-width: 610px) {
  .steps :deep(.order_status-states) { gap: 8px; }
  .steps :deep(.order_status-state::after) { right: -4px; }
  .steps :deep(.order_status-state::before) { left: -4px; }
}
@container (max-width: 499px) {
  .steps :deep(.order_status-states) { flex-direction: column; gap: 16px; }
  .steps :deep(.order_status-state) { flex-direction: row; align-items: center; gap: 12px; }
  .steps :deep(.order_status-state::before) { display: none; }
  .steps :deep(.order_status-state::after) { left: 16px; width: 3px; height: 16px; top: 100%; }
  .steps :deep(.order_status-text) { width: auto; font-size: 14px; text-align: left; }
  .steps :deep(.order_status-bullet) { margin-bottom: 0; }
}
</style>
