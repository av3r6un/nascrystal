// Types for the two auto-imports supplied to storefront components by Vite.
declare const computed: typeof import('vue').computed;
declare const useI18n: typeof import('./storefront').useI18n;

// The storefront permits string limits too. The demo supplies numeric quantities only.
declare module '@storefront/stock/Quantity.vue' {
  import type { DefineComponent } from 'vue';
  const StockQuantity: DefineComponent<{
    modelValue: number;
    max: number;
    'onUpdate:modelValue'?: (value: number) => void;
  }>;
  export default StockQuantity;
}
