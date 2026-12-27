import ru from '../../../i18n/locales/ru.json';

// Static labels and public shop contacts from the Russian storefront locale.
export const { footer, work_hours: hours } = ru;
export const contacts = { phone: ru.contacts.long[0], email: ru.contacts.long[3].replace("{'@'}", '@') };

const labels: Record<string, string> = {
  'default.more': ru.default.more,
  'default.stock_empty': ru.default.stock_empty,
  ...Object.fromEntries(Object.entries(ru.panel.statuses).map(([key, text]) => ['panel.statuses.' + key, text])),
};

export function useI18n() {
  return { t: (key: string) => labels[key] ?? key };
}
