import { createApp } from 'vue';
import { RouterLink } from 'vue-router';
import App from './App.vue';
import { router } from './router';
import UiIcon from './components/UiIcon.vue';
import '../../app/assets/main.scss';
import './styles/base.scss';

createApp(App)
  .component('NuxtLink', RouterLink)
  .component('Icon', UiIcon)
  .use(router)
  .mount('#app');
