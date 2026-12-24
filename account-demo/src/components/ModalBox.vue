<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import UiIcon from './UiIcon.vue';

defineProps<{ title: string }>();
defineEmits<{ close: [] }>();
const dialog = ref<HTMLDialogElement>();
onMounted(() => dialog.value?.showModal());
onBeforeUnmount(() => dialog.value?.close());
</script>

<template>
  <dialog ref="dialog" aria-labelledby="modal-heading" @close="$emit('close')">
    <div class="heading">
      <h2 id="modal-heading">{{ title }}</h2>
      <button class="icon-btn" aria-label="Закрыть" @click="dialog?.close()">
        <UiIcon name="close" />
      </button>
    </div>
    <slot />
  </dialog>
</template>

<style scoped lang="scss">
dialog {
  width: min(490px, calc(100% - 32px));
  max-height: 90svh;
  margin: auto;
  padding: clamp(20px, 4vw, 36px);
  border: 0;
  border-radius: 8px;
  background: $light-pink;
  color: $brown;
}
dialog::backdrop { background: rgb(45 30 18 / 42%); }
.heading { margin: 0 0 22px; align-items: center; flex-wrap: nowrap; }
</style>
