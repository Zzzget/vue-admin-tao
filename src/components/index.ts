/*
 * @@ 自动导入全局组件
 */

import { App } from 'vue';

// vite写法
const autoImportFn = import.meta.glob('../components/**/*.vue', { eager: true });

// webpack写法
// const autoImportFn = require.context('./', true, /\.vue$/);

export default {
  install(app: App) {
    Object.keys(autoImportFn).forEach(path => {
      // console.log(autoImportFn[path]);
      const component = autoImportFn[path].default;
      // console.log(component.name, path);
      app.component(component.name, component);
    });
  }
};
