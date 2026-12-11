<template>
  <form class="product-search" role="search" @submit.prevent="emit('submit', draft.trim())">
    <input
      v-model="draft"
      type="search"
      maxlength="200"
      :placeholder="t('panel.stock.search_placeholder')"
      :aria-label="t('panel.stock.search_placeholder')"
    >
    <button type="submit" class="btn btn_submit">
      {{ t('catalog.search_submit') }}
    </button>
  </form>
</template>

<script setup lang="ts">
const { t } = useI18n();
const draft = defineModel<string>({ required: true });
const emit = defineEmits<{ submit: [query: string] }>();
</script>

<style lang="scss" scoped>
.product-search {
  display: flex;
  width: 100%;
  gap: 8px;
  margin-bottom: 12px;
  input {
    padding: 0 14px;
    border: 1px solid $semi-grey;
    border-radius: 10px;
    background: $white;
    color: $brown;
    width: 100%;
    font: inherit;
    &::placeholder { color: $light-brown; }
    &:focus { border-color: $yellow-brown; }
  }
  .btn_submit{
    width: 120px;
    border-radius: 12px;
  }
}
</style>
