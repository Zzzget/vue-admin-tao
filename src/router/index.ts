import { createRouter, createWebHashHistory } from 'vue-router';
import { useUsersStore } from '@/store';

const routes = [
  {
    path: '/',
    name: 'login',
    component: () => import('@/view/login.vue')
  },
  {
    path: '/home',
    component: () => import('@/view/Layout.vue'),
    // redirect: '/home/usersystem',
    children: [
      {
        path: '/home/usersystem',
        component: () => import('@/view/layout/UserSystem.vue')
      },
      {
        path: '/home/teamlist',
        component: () => import('@/view/layout/team/TeamList.vue')
      },
      {
        path: '/home/taskcategorize',
        component: () => import('@/view/layout/task/TaskCategorize.vue')
      },
      {
        path: '/home/tasklist',
        component: () => import('@/view/layout/task/TaskList.vue')
      },
      {
        path: '/home/newslist',
        component: () => import('@/view/layout/news/NewsList.vue')
      },
      {
        path: '/home/editNews',
        component: () => import('@/view/layout/news/EditNews.vue')
      },
      {
        path: '/home/qnrList',
        component: () => import('@/view/layout/qnr/QnrList.vue')
      },
      {
        path: '/home/editQnr',
        component: () => import('@/view/layout/qnr/EditQnr.vue')
      }
    ]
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
