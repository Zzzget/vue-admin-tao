import { createApp } from 'vue';
import './style.css';
import App from './App.vue';
import ElementPlus from 'element-plus';
import zhCn from 'element-plus/dist/locale/zh-cn.mjs';
import * as ElementPlusIconsVue from '@element-plus/icons-vue';
import 'element-plus/dist/index.css';
import SvgIcon from '@/components/SvgIcon';
import UI from '@/components/index.ts';
import '@/styles/index.scss';
import { calculateDate } from './method/utilityMethod';
console.log(calculateDate(new Date(), '-', 'year', 'date'));
console.log(calculateDate(new Date(), '-', 'year', 'minute'));
const app = createApp(App);
app
  .use(ElementPlus, {
    locale: zhCn
  })
  .mount('#app');
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component);
}

app.use(UI);
