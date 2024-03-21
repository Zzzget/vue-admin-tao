import { createRouter, createWebHashHistory } from 'vue-router';
import { useUsersStore } from '@/store/users';

// 页面
import Login from '@/view/login.vue';
import Layout from '@/view/Layout.vue';

const routes = [
  {
    path: '/',
    name: 'login',
    component: Login
  },
  {
    path: '/care',
    component: Layout,
    children: [{ path: '/Home' }]
  }
];

const router = createRouter({
  history: createWebHashHistory(),
  routes
});

router.beforeEach(async (to, from) => {
  const usersStroe = useUsersStore();

  if (to.name !== 'login' && !usersStroe.token) {
    console.log('路由拦截');
    return { name: 'login' };
  }
});

export default router;
