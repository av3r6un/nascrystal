<script setup lang="ts">
import { catalog } from '../shop';
import ProductCard from '../components/ProductCard.vue';
</script>

<template>
  <h1 class="heading base_title a-left">Каталог</h1>
  <div class="products">
    <ProductCard v-for="item in catalog" :key="item.id" :item="item" />
  </div>
</template>
