import { createRouter, createWebHashHistory } from 'vue-router';
import { session } from './demo/auth';
import { purchases } from './account';
import { product } from './shop';
import LoginPage from './pages/LoginPage.vue';
import AccountPage from './pages/AccountPage.vue';
import CatalogPage from './pages/CatalogPage.vue';
import ProductPage from './pages/ProductPage.vue';
import OrderPage from './pages/OrderPage.vue';
import CartPage from './pages/CartPage.vue';

export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/login', name: 'login', component: LoginPage, meta: { title: 'Вход' } },
    { path: '/lk/', name: 'account', component: AccountPage, meta: { title: 'Личный кабинет' } },
    { path: '/catalog', name: 'catalog', component: CatalogPage, meta: { title: 'Каталог' } },
    { path: '/stock/:id', alias: '/product/:id', name: 'product', component: ProductPage, props: true, meta: { title: 'Товар' } },
    { path: '/orders/:number', name: 'order', component: OrderPage, props: true, meta: { title: 'Заказ' } },
    { path: '/cart', name: 'cart', component: CartPage, meta: { title: 'Корзина' } },
    { path: '/:pathMatch(.*)*', redirect: { name: 'account' } },
  ],
  scrollBehavior: (_to, _from, position) => position ?? { top: 0 },
});

router.beforeEach(to => {
  if (!session.value) return to.name === 'login' || { name: 'login' };
  if (to.name === 'login'
    || (to.name === 'product' && !product(String(to.params.id)))
    || (to.name === 'order' && !purchases.value.some(order => order.number === to.params.number))) {
    return { name: 'account' };
  }
});

router.afterEach(to => {
  document.title = `${to.meta.title} · NAS Crystal`;
});
