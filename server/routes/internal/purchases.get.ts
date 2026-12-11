import { callFastApiAsUser } from '@@/server/services/auth.service';

type PurchaseRow = {
  status: string;
  payment?: { status: string; confirmation_url?: string | null } | null;
};

export default defineEventHandler(async (event) => {
  try {
    const response = await callFastApiAsUser<{ body: { items: PurchaseRow[] } }>(event, '/api/purchases/', {
      method: 'GET',
    });

    return (response?.body?.items ?? []).map(purchase => ({
      ...purchase,
      paymentUrl: purchase.payment?.status === 'canceled' ? null : purchase.payment?.confirmation_url,
      displayStatus: purchase.status === 'awaiting_payment' && purchase.payment?.status === 'canceled'
        ? 'payment_canceled'
        : purchase.status,
    }));
  }
  catch (error) {
    throw createError({
      statusCode: (error as { statusCode?: number }).statusCode || 502,
      statusMessage: 'Failed to load purchases',
    });
  }
});
