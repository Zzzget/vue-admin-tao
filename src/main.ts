import { createApp } from 'vue';
import './style.css';
import App from './App.vue';
import ElementPlus from 'element-plus';
import zhCn from 'element-plus/dist/locale/zh-cn.mjs';
import * as ElementPlusIconsVue from '@element-plus/icons-vue';
import 'element-plus/dist/index.css';
import UI from '@/components/index.ts';
import '@/styles/index.scss';
import { createPinia } from 'pinia';
import router from '@/router/index.ts';

const app = createApp(App);
const pinia = createPinia();
app.use(UI);
app.use(pinia).use(router);
app
  .use(ElementPlus, {
    locale: zhCn
  })
  .mount('#app');
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component);
}
