import { createApp } from 'vue';
import App from './App.vue';
import './style.css';
import Antd from 'ant-design-vue';
import 'ant-design-vue/dist/reset.css';
import { createPinia } from 'pinia';
import router from '@/router';

const app = createApp(App);
app.use(createPinia());
app.use(Antd);
app.use(router);
app.mount('#app');
