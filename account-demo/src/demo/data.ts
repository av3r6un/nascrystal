export const users = ['demo', 'demo1', 'demo2'] as const;
export type User = typeof users[number];

export interface Profile {
  name: string;
  phone: string;
  email: string;
  messenger: string;
  address: string;
}

export interface Line {
  id: string;
  quantity: number;
}

export interface Account {
  profile: Profile;
  password: string;
  favorites: string[];
  recent: string[];
  cart: Line[];
}

export interface Order {
  number: string;
  date: string;
  delivery: string;
  address: string;
  status: { phase: 'assembling' | 'delivering' } | 'Доставлен' | 'Возврат';
  lines: Line[];
}

const cold = 'Стразы холодной фиксации';
const hot = 'Стразы горячей фиксации';

export const products = [
  { id: 'crystal', name: 'Crystal AB Premium', size: 'SS12', pack: 1440, price: 2480, category: cold, crop: '54% 37%', tint: '#ecedff' },
  { id: 'rose', name: 'Light Rose Opal', size: 'SS16', pack: 1440, price: 3140, category: cold, crop: '75% 53%', tint: '#f5bfc9' },
  { id: 'jet', name: 'Jet Hematite Mirror', size: 'SS10', pack: 1440, price: 2190, category: hot, crop: '33% 79%', tint: '#77747c' },
  { id: 'gold', name: 'Golden Shadow', size: 'SS20', pack: 720, price: 2860, category: cold, crop: '4% 55%', tint: '#ffe1a3' },
  { id: 'aurora', name: 'Aurora Borealis', size: 'SS16', pack: 1440, price: 2940, category: hot, crop: '39% 37%', tint: '#c8e3f2' },
  { id: 'silk', name: 'Silk Pearl', size: 'SS12', pack: 1440, price: 1820, category: cold, crop: '93% 20%', tint: '#fff3ec' },
  { id: 'vintage', name: 'Vintage Rose', size: 'SS20', pack: 720, price: 3280, category: cold, crop: '8% 93%', tint: '#e5afa2' },
  { id: 'black', name: 'Black Diamond', size: 'SS10', pack: 1440, price: 2050, category: hot, crop: '70% 91%', tint: '#8b9098' },
  { id: 'champagne', name: 'Champagne Mist', size: 'SS16', pack: 1440, price: 2740, category: cold, crop: '96% 54%', tint: '#f8dbbd' },
];

export type Product = typeof products[number];

export const defaults: Record<User, Account> = {
  demo: {
    profile: {
      name: 'Дарья Коваленко', phone: '+7 (000) 418-57-70', email: 'daria@example.com',
      messenger: '@daria_demo', address: 'Москва, ул. Самоцветная, д. 8, кв. 21',
    },
    password: 'demo',
    favorites: ['crystal', 'rose', 'jet', 'gold'],
    recent: ['aurora', 'silk', 'vintage', 'black', 'champagne'],
    cart: [],
  },
  demo1: {
    profile: {
      name: 'Алиса Лебедева', phone: '+7 (000) 411-79-40', email: 'alisa@example.org',
      messenger: '@alisa_demo', address: 'Казань, ул. Жемчужная, д. 15, кв. 4',
    },
    password: 'demo1', favorites: ['gold', 'aurora'], recent: ['rose', 'black'], cart: [],
  },
  demo2: {
    profile: { name: 'Нина Орлова', phone: '+7 (000) 236-15-88', email: 'nina@example.net', messenger: '', address: '' },
    password: 'demo2', favorites: [], recent: [], cart: [],
  },
};

const pickup = { delivery: 'СДЭК · до пункта выдачи, Москва', address: 'Москва, ул. Лунная, д. 5' };
const courier = { delivery: 'Почта России · курьером, Москва', address: defaults.demo.profile.address };
const kazan = { delivery: 'СДЭК · курьером, Казань', address: defaults.demo1.profile.address };

export const orders: Record<User, Order[]> = {
  demo: [
    { number: 'NC-2026-0418', date: '2026-06-18', ...pickup, status: { phase: 'assembling' }, lines: [{ id: 'crystal', quantity: 1 }, { id: 'silk', quantity: 1 }] },
    { number: 'NC-2026-0411', date: '2026-06-11', ...courier, status: { phase: 'delivering' }, lines: [{ id: 'rose', quantity: 2 }, { id: 'silk', quantity: 1 }] },
    { number: 'NC-2026-0382', date: '2026-06-02', ...pickup, status: 'Доставлен', lines: [{ id: 'gold', quantity: 1 }, { id: 'jet', quantity: 1 }] },
    { number: 'NC-2026-0341', date: '2026-05-18', ...courier, status: 'Доставлен', lines: [{ id: 'crystal', quantity: 5 }] },
    { number: 'NC-2026-0298', date: '2026-05-04', ...pickup, status: 'Доставлен', lines: [{ id: 'silk', quantity: 2 }] },
    { number: 'NC-2026-0254', date: '2026-04-21', ...pickup, status: 'Доставлен', lines: [{ id: 'vintage', quantity: 1 }, { id: 'champagne', quantity: 2 }] },
    { number: 'NC-2026-0212', date: '2026-04-03', ...courier, status: 'Возврат', lines: [{ id: 'black', quantity: 1 }] },
  ],
  demo1: [
    { number: 'NC-2026-0421', date: '2026-06-20', ...kazan, status: { phase: 'delivering' }, lines: [{ id: 'jet', quantity: 2 }] },
    { number: 'NC-2026-0317', date: '2026-05-12', ...kazan, status: 'Доставлен', lines: [{ id: 'aurora', quantity: 3 }, { id: 'black', quantity: 1 }] },
  ],
  demo2: [],
};
