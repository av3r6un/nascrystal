<template>
  <article class="cart">
    <div class="cart_wrapper">
      <div class="cart_title base_title a-left">
        {{ t('cart.title') }}
      </div>
      <div class="cart_body">
        <div v-if="cartItems.length" class="cart_items">
          <StockCartCard
            v-for="item in cartItems"
            :id="item.id"
            :key="item.id"
            :name="item.name"
            :properties="item.properties"
            :price="item.price"
            :image="item.image"
            :sale-price="item.salePrice"
            :quantity="item.quantity"
            :discount="item.discount"
            @remove="remove"
            @quant-changed="changeQuantity"
          />
        </div>
        <div v-else class="cart_empty cart_items">
          {{ t('cart.empty') }}
          <div class="button_wrapper">
            <NuxtLink to="/catalog" class="base_link btn_submit big">{{ t('cart.to_catalog') }}</NuxtLink>
          </div>
        </div>
        <div class="cart_form">
          <CartForm
            :id="formId"
            v-model="order"
            @submit="makeOrder"
          />
          <div class="cart_form-section">
            <label for="delivery-module" class="delivery_section-title required">{{ t('cart.delivery_title') }}</label>
            <p v-if="deliveryModulesError" role="alert">
              {{ t('cart.delivery_load_error') }} <button type="button" class="base_link" @click="refreshDeliveryModules()">
                {{ t('cart.retry') }}
              </button>
            </p>
            <PanelSelection v-model="deliveryModule" :options="allDeliveryModules" placeholder="cart.choose_delivery" />
            <p v-if="deliveryModule === 'manual'" class="delivery_section-description">
              {{ t('cart.manual_delivery') }}
            </p>
            <CdekDelivery v-if="deliveryModule === 'cdek'" v-model="delivery" :quantity="deliveryQuantity" />
            <i18n-t
              v-if="deliveryModule === 'yandex_courier'"
              keypath="cart.yandex_delivery_description"
              tag="p"
              scope="global"
              class="delivery_section-description"
            >
              <template #link>
                <NuxtLink to="/faq" class="base_link"><u>{{ t('cart.instruction') }}</u></NuxtLink>
              </template>
            </i18n-t>
            <CmsElementsCheckbox
              v-if="deliveryModule === 'yandex_courier'"
              v-model="order.yandex_self_check"
              title="cart.yandex_self_check"
            />
          </div>
          <div class="cart_form-section">
            <label for="comm" class="delivery_section-title">{{ t('cart.comment_label') }}</label>
            <textarea
              id="comm"
              v-model="order.comment"
              class="input_wide-textarea"
              :placeholder="t('cart.comment_placeholder')"
            />
          </div>
          <div class="cart_form-section">
            <div class="cart_form-info">
              <div class="cart_form-label">
                {{ t('cart.total') }}
              </div>
              <div class="cart_form-value">
                {{ totalPrice }} ₽
              </div>
            </div>
          </div>
          <div class="cart_form-section">
            <div class="cart_form-item">
              <CmsElementsFormCheck v-model="order.privacy" required>
                {{ t('cart.form.consent.start') }} <NuxtLink to="/privacy-policy" class="base_link">{{ $t('cart.form.consent.privacy') }}</NuxtLink>
                {{ t('default.and') }} <NuxtLink to="/terms" class="base_link">{{ t('cart.form.consent.terms') }}</NuxtLink>
                {{ t('cart.form.consent.end') }}
              </CmsElementsFormCheck>
            </div>
            <div class="cart_form-item">
              <CmsElementsFormCheck v-model="order.consent" required>
                {{ t('cart.form.consent.start') }} <NuxtLink to="/public-offer" class="base_link">{{ $t('cart.form.consent.public_offer') }}</NuxtLink>
                {{ t('default.and') }} <NuxtLink to="/return" class="base_link">{{ t('cart.form.consent.return') }}</NuxtLink>
                {{ t('cart.form.consent.end') }}
              </CmsElementsFormCheck>
            </div>
          </div>
          <div class="cart_form-section transparent">
            <button type="submit" class="btn btn_submit" :form="formId" :disabled="isSubmitting || !selectedDelivery">
              {{ t('cart.submit') }}
            </button>
            <span class="caption">{{ t('cart.caption') }}</span>
          </div>
        </div>
      </div>
    </div>
  </article>
</template>

<script lang="ts" setup>
definePageMeta({
  pageKey: 'cart',
});

const { t } = useI18n();

const formId = ref('infoForm');

const { cartItems, changeQuantity, remove, clearCart } = useCart();
// const settings = useSettings();

const order = ref({
  phone: '',
  name: '',
  username: '',
  email: '',
  consent: false,
  privacy: false,
  comment: '',
  yandex_self_check: false,
});
const deliveryModule = ref('');
const delivery = ref<{ module: string; data: Record<string, unknown> } | null>(null);
watch(deliveryModule, () => {
  delivery.value = null;
}, { flush: 'sync' });
const { data: deliveryOptions, error: deliveryModulesError, refresh: refreshDeliveryModules } = await useFetch<{ items: { code: string; name: string; configured: boolean }[] }>('/internal/delivery/modules');
const deliveryModules = computed(() => deliveryOptions.value?.items.filter(module => module.configured) ?? []);
const allDeliveryModules = computed(() => [
  { id: 'manual', name: t('panel.purchases.form.delivery.manual') },
  { id: 'yandex_courier', name: t('cart.yandex_delivery') },
  ...deliveryModules.value.map(dm => ({ id: dm.code, name: dm.name })),
]);
const deliveryQuantity = computed(() => cartItems.value.reduce((total, item) => total + (item.quantity?.value ?? 1), 0));
const isSubmitting = ref(false);
const purchaseIdempotencyKey = ref('');

const subtotal = computed(() => {
  let price = 0;
  cartItems.value.forEach((ci) => {
    if (ci?.quantity) {
      price += ci.salePrice * ci.quantity.value;
    }
    else {
      price += ci.salePrice;
    }
  });
  return price;
});

const totalPrice = computed(() => {
  return subtotal.value;
});

type CreatePurchaseResponse = {
  uuid?: string;
  purchase_uuid?: string;
  payment?: {
    confirmation_url?: string;
  };
  purchase?: {
    uuid?: string;
    purchase_uuid?: string;
  };
};

const selectedDelivery = computed(() => {
  if (deliveryModule.value === 'yandex_courier') {
    return { module: deliveryModule.value, data: { yandex_self_check: order.value.yandex_self_check } };
  }
  if (deliveryModule.value === 'manual') {
    return { module: deliveryModule.value, data: {} };
  }
  return deliveryModule.value === 'cdek' ? delivery.value : null;
});

const makeOrder = async () => {
  if (isSubmitting.value || cartItems.value.length === 0) return;
  if (!order.value.consent || !order.value.privacy) return;
  if (!selectedDelivery.value) return;

  const newOrder = {
    comment: order.value.comment.trim() || undefined,
    customer: {
      name: order.value.name,
      phone: order.value.phone,
      username: order.value.username,
      email: order.value.email,
    },
    items: cartItems.value.map(item => ({
      id: item.id,
      properties: item.propertyValues,
      quantity: {
        value: item.quantity?.value ?? 1,
        max: item.quantity?.max,
      },
    })),
    price: subtotal.value,
    delivery: selectedDelivery.value,
  };

  isSubmitting.value = true;
  try {
    purchaseIdempotencyKey.value ||= crypto.randomUUID();
    const response = await $fetch<CreatePurchaseResponse>('/internal/purchases', {
      method: 'POST',
      headers: {
        'Idempotency-Key': purchaseIdempotencyKey.value,
      },
      body: newOrder,
    });
    const purchaseUuid = response.uuid ?? response.purchase_uuid ?? response.purchase?.uuid ?? response.purchase?.purchase_uuid;
    if (!purchaseUuid) {
      throw new Error('Purchase UUID is missing in create purchase response');
    }
    order.value = {
      yandex_self_check: false,
      comment: '',
      username: '',
      phone: '',
      name: '',
      email: '',
      consent: false,
      privacy: false,
    };
    delivery.value = null;
    deliveryModule.value = '';
    clearCart();
    purchaseIdempotencyKey.value = '';
    const confirmationUrl = response.payment?.confirmation_url;
    if (confirmationUrl) {
      window.location.assign(confirmationUrl);
      return;
    }
    await navigateTo({
      path: '/cart/purchase',
      query: {
        purchase: purchaseUuid,
      },
    });
  }
  finally {
    isSubmitting.value = false;
  }
};
</script>

<style lang="scss" scoped>
.cart{
  padding: 112px 0;
  &_wrapper{
    max-width: $wrapper-width;
    margin: $wrapper-pos;
    padding: $wrapper-px0;
  }
  &_body{
    margin-top: 40px;
    display: flex;
    gap: 40px;
    align-items: flex-start;
    @media (max-width: 910px) {
      gap: 20px;
    }
    @media (max-width: 830px) {
      flex-direction: column;
      align-items: center;
    }
  }
  &_items{
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  &_empty{
    color: $light-brown;
    .button_wrapper{
      max-width: 400px;
    }
  }
  &_form{
    display: flex;
    flex-direction: column;
    gap: 18px;
    max-width: 500px;
    @media (max-width: 830px) {
      width: 100%;
      max-width: auto;
    }
    &-section{
      padding: 20px;
      border: 1px solid $semi-grey;
      background: $light-pink;
      border-radius: 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      &.transparent{
        background: transparent;
        padding: 0;
        border: none;
      }
      .input_wide-textarea{
        margin-bottom: 0;
      }
    }
    &-value{
      color: $brown;
      font-weight: 600;
    }
    &-label{
      color: $brown;
      font-weight: 650;
    }
    &-info{
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: $brown;
        &-total{
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 8px;
          color: $brown;
        }
      }
    }
  .caption{
    text-align: center;
    color: $light-brown;
    font-size: 12px;
  }
  .delivery_section{
    &-title{
      color: $brown;
      font-weight: 600;
      font-size: 16px;
      &.required{
        position: relative;
        &:after{
          position: relative;
          content: '*';
          right: -2px;
          color: red;
          font-size: 11px;
          top: -5px;
        }
      }
    }
    &-description{
      color: $light-brown;
      font-size: 14px;
    }
  }
}
</style>
