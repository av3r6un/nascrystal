<script setup lang="ts">
import type { Product } from '../demo/data';

defineProps<{ item: Product }>();
</script>

<template>
  <div
    class="photo"
    role="img"
    :aria-label="item.name"
    :style="{ backgroundPosition: item.crop, backgroundColor: item.tint }"
  />
</template>

<style scoped>
.photo {
  width: 100%;
  aspect-ratio: 1;
  background-image: url('../../../public/img/banner1.png');
  background-size: 340% auto;
  background-blend-mode: multiply;
}
</style>
