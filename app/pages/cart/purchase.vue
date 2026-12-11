<template>
  <article class="payment">
    <div v-if="!loading && purchase" class="payment_wrapper">
      <div class="payment_icon">
        <Icon name="nsc:diamond" :size="32" />
      </div>
      <div class="payment_title">
        {{ t(`purchase.title.${purchaseStatus}`) }}
      </div>
      <div class="payment_caption">
        {{ t(`purchase.caption.${purchaseStatus}`) }}
      </div>
      <div v-if="purchase.status !== 'canceled'" class="payment_status">
        <OrderStatus v-model="purchase.status" />
      </div>
      <div class="payment_info">
        <div class="payment_info-purchase payment_section">
          <div class="payment_info-title">
            {{ t('purchase.info_title') }}
          </div>
          <div class="payment_info-body">
            <div class="payment_info-row">
              <div class="payment_info-label">
                {{ t('purchase.purchase.id') }}
              </div>
              <div class="payment_info-value">
                {{ NASID }}
              </div>
            </div>
            <div class="payment_info-row">
              <div class="payment_info-label">
                {{ t('purchase.purchase.date') }}
              </div>
              <div class="payment_info-value">
                {{ normalDate }}
              </div>
            </div>
            <div v-if="purchase.price" class="payment_info-row">
              <div class="payment_info-label">
                {{ t('purchase.purchase.amount') }}
              </div>
              <div class="payment_info-value">
                {{ purchase.price }} ₽
              </div>
            </div>
            <div v-else class="payment_info-row">
              <div class="payment_info-label">
                {{ t('purchase.purchase.total') }}
              </div>
              <div class="payment_info-value">
                {{ purchase.final_price }} ₽
              </div>
            </div>
          </div>
        </div>
        <div v-if="purchase.delivery?.module === 'yandex_courier'" class="payment_info-delivery payment_section">
          <div class="payment_info-title">
            {{ t('cart.yandex_delivery') }}
          </div>
          <p>{{ t('cart.yandex_delivery_description') }}</p>
        </div>
        <div v-else-if="purchase.delivery" class="payment_info-delivery payment_section">
          <div class="payment_info-title">
            {{ t('purchase.delivery.title') }}
          </div>
          <div class="payment_info-body">
            <div class="payment_info-row">
              <div class="payment_info-label">
                {{ t('purchase.delivery.status_title') }}
              </div>
              <div class="payment_info-value">
                {{ deliveryStatus }}
              </div>
            </div>
            <div class="payment_info-row">
              <div class="payment_info-label">
                {{ t('purchase.delivery.address') }}
              </div>
              <div class="payment_info-value address" :title="fullAddress">
                {{ delivery.delivery_point }}
                <Icon name="nsc:info" :size="16" />
              </div>
            </div>
            <div class="payment_info-row">
              <div class="payment_info-label">
                {{ t('purchase.delivery.amount') }}
              </div>
              <div class="payment_info-value">
                &asymp; {{ Number(delivery.delivery_cost).toFixed() }} ₽
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="payment_links">
        <div v-if="paymentShown" class="payment_action" :class="paymentClass">
          <button
            v-if="!payment?.paid"
            type="button"
            class="btn btn_add"
            :disabled="paymentLoading"
            @click="getPaymentLink"
          >
            {{ t('purchase.go_to_payment') }}
          </button>
          <a
            v-else-if="payment.paid && !purchase.delivery?.tracking_number"
            :href="payment?.confirmation_url"
            class="base_link btn_add"
          >
            {{ t('purchase.check_payment') }}
          </a>
          <a
            v-else
            :href="trackingLink"
            class="base_link btn_add"
          >
            {{ t('purchase.track_order') }}
          </a>
        </div>
        <div class="payment_leave">
          <NuxtLink to="/catalog" class="base_link btn_add">{{ t('purchase.back_to_catalog') }}</NuxtLink>
        </div>
      </div>
      <div class="purchase_contacts payment_section">
        <div class="purchase_contacts-title">
          {{ t('purchase.contacts') }}
        </div>
        <div class="purchase_contacts-body">
          <div v-for="(c, idx) in purchaseContacts" :key="idx" class="purchase_contact">
            <div class="purchase_contact-name">
              {{ c.name }}
            </div>
            <div v-for="l in c.links" :key="l.id" class="purchase_contact-link">
              <div class="purchase_contact-platform">
                {{ t(`contacts_page.${l.id}`) }}
              </div>
              <a :href="l.url" class="base_link">{{ l.text }}</a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-else class="payment_wrapper not_found">
      <div class="payment_icon">
        <Icon name="nsc:diamond" :size="32" />
      </div>
      <div class="payment_title">
        {{ t(`purchase.title.not_found`) }}
      </div>
      <div class="payment_caption">
        {{ t(`purchase.caption.not_found`) }}
      </div>
    </div>
  </article>
</template>

<script lang="ts" setup>
definePageMeta({
  pageKey: 'purchase',
});

const route = useRoute();

const { t, te } = useI18n();

type DeliveryData = {
  delivery_point: string;
  package: object;
  delivery_cost: string;
  address: string;
  city_name: string;
  recipient: object;
};

type DeliveryResponse = {
  tracking_number?: string;
  status?: string;
  module: string;
  data: DeliveryData;
};

type PurchasePayment = {
  confirmation_url?: string;
  amount_value: string;
  paid: boolean;
  status: string;
  currency: string;
};

type PurchaseDetails = {
  id: number;
  created_ts: number;
  final_price?: number;
  price?: number;
  status: string;
  contact_info: {
    name?: string;
    phone?: string;
  };
  delivery: DeliveryResponse | null;
};

type PurchaseResponse = {
  purchase: PurchaseDetails;
  payment: PurchasePayment;
};

type PurchasePaymentResponse = {
  payment?: PurchasePayment;
};

const purchase = ref<PurchaseDetails | null>(null);
const payment = ref<PurchasePayment | null>(null);
const loading = ref(true);
const paymentLoading = ref(false);

const purchaseStatus = computed(() => purchase.value?.status ?? 'created');

const purchaseID = computed(() => purchase.value?.id ?? 1);

const purchaseDate = computed(() => purchase.value?.created_ts
  ? purchase.value.created_ts * 1000
  : Date.now());

const normalDate = computed(() => {
  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(purchaseDate.value);
});

const NASID = computed(() => `NAS-${purchaseID.value.toFixed().padStart(4, '0')}`);

const purchaseContacts = ref([
  { name: 'Ульяна', links: [
    { id: 'max', url: 'https://max.ru/u/f9LHodD0cOLzAu_ARk421-IlF_i3S0Y7-6JZfn49xaCMPSWr--PMpcUFaTI', text: '+7-961-440-30-09' },
    { id: 'telegram', url: '//t.me/salimooova_u', text: '@salimooova_u' },
  ] },
  { name: 'Елена', links: [
    { id: 'max', url: 'https://max.ru/u/f9LHodD0cOKV8jTzVdzSPSfasAVBb5AWsWn61xK4zjC9MIgEq_jhSzS2kw8', text: '+7-910-408-26-98' },
    { id: 'telegram', url: '//t.me/Elena_78_111', text: '@Elena_78_111' },
  ] },
]);

onMounted(async () => {
  try {
    const response = await $fetch<PurchaseResponse>(`/internal/purchase`, {
      method: 'GET',
      params: {
        purchase: route.query.purchase,
      },
    });
    purchase.value = response.purchase;
    payment.value = response.payment;
    console.log(payment.value);
    console.log(purchase.value);
  }
  catch {
    purchase.value = null;
  }
  finally {
    loading.value = false;
  }
});

const paymentClass = computed(() => {
  const isPaid = payment.value?.paid && payment.value.status === 'succeeded';
  return isPaid ? 'check' : 'pay';
});

const paymentShown = computed(() => {
  const canBeShownPayment = ['awaiting_payment', 'delivering', 'finished', 'assembling', 'succeeded'];
  return canBeShownPayment.includes(purchase.value?.status ?? '');
});

const getPaymentLink = async () => {
  if (paymentLoading.value) return;

  paymentLoading.value = true;
  try {
    const response = await $fetch<PurchasePaymentResponse>('/internal/purchase/payment', {
      method: 'POST',
      params: {
        purchase: route.query.purchase,
      },
    });

    payment.value = response.payment ?? null;
    const confirmationUrl = response.payment?.confirmation_url;
    if (confirmationUrl) {
      window.location.href = confirmationUrl;
    }
  }
  finally {
    paymentLoading.value = false;
  }
};

const delivery = computed<Partial<DeliveryData>>(() => purchase.value?.delivery?.data ?? {});
const deliveryStatus = computed(() => {
  const status = purchase.value?.delivery?.status ?? 'draft';
  const key = `purchase.delivery.status.${status}`;
  return t(te(key) ? key : 'purchase.delivery.status.unknown');
});

const fullAddress = computed(() =>
  (`${delivery.value.delivery_point}, ${delivery.value.city_name}, ${delivery.value.address}`),
);

const trackingLink = computed(() => `https://lk.cdek.ru/order-history/trace?orderNumber=${purchase.value?.delivery?.tracking_number}`);
</script>

<style lang="scss" scoped>
.payment{
  padding: 112px 0;
  &_wrapper{
    max-width: $wrapper-width;
    margin: $wrapper-pos;
    padding: $wrapper-px0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 24px;
    &.not_found{
      margin: 61px auto;
    }
  }
  &_title{
    font-family: $title-font;
    font-size: 32px;
    color: $brown;
    font-weight: 600;
  }
  &_caption{
    color: $light-brown;
    font-size: 15px;
    max-width: 600px;
  }
  &_info{
    display: flex;
    gap: 12px;
    @media screen {
      @media (max-width: 715px) {
        flex-direction: column;
      }
    }
    &-body{
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    &-row {
      display: flex;
      justify-content: space-between;
      gap: 20px;
    }
    &-value{
      text-align: right;
      cursor: default;
      &.address{
        display: flex;
        align-items: center;
        gap: 5px;
      }
    }
    &-title{
      color: $brown;
      font-family: $title-font;
      font-size: 24px;
      font-weight: 600;
      margin-bottom: 12px;
      user-select: none;
    }
    &-label{
      color: $light-brown;
      font-size: 14px;
    }
  }
  &_section{
    background: $light-pink;
    border-radius: 12px;
    border: 1px solid $semi-grey;
    padding: 12px;
    max-width: 360px;
  }
  &_links{
    display: flex;
    gap: 12px;
    font-size: 16px;
    .base_link{
      text-align: center;
    }
    @media (max-width: 400px) {
      flex-direction: column;
      width: 100%;
      gap: 8px;
      .base_link{
        display: flex;
        justify-content: center;
      }
    }
  }
  &_leave {
    .base_link{
      border-color: $brown;
      background: $brown;
      color: $white;
    }
  }
}
.purchase{
  &_contacts{
    max-width: 100%;
    &-title{
      text-align: center;
      margin-bottom: 10px;
      font-family: $title-font;
      color: $brown;
      font-size: 24px;
      font-weight: bold;
    }
    &-body{
      display: flex;
      gap: 15px;
    }
  }
  &_contact{
    font-family: $text-font;
    &-name{
      text-align: center;
      font-weight: 600;
      color: $brown;
      font-size: 18px;
      margin-bottom: 5px;
    }
    &-platform{
      font-size: 14px;
      min-width: 100px;
      color: $brown;
    }
    &-link{
      display: flex;
      margin-bottom: 5px;
      .base_link{
        color: $light-brown;
        text-decoration: underline;
      }
    }
  }
}
</style>
