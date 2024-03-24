//  封装axios请求方法
import router from '@/router';
import { useUsersStore } from '@/store/users';

import axios, { Method } from 'axios';
import { ElMessage } from 'element-plus';

export const baseURL = 'http://8.138.132.154:3001';
const request = axios.create({
  baseURL,
  timeout: 5000
});

request.interceptors.request.use(
  config => {
    const token = localStorage.getItem('Token');
    config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  err => {
    return Promise.reject(err);
  }
);

request.interceptors.response.use(
  res => {
    if (res.data.status === 400) {
      ElMessage.error('账号或密码错误');
      return Promise.reject(res.data.message);
    }
    return res.data;
  },
  err => {
    if (err.response && err.response.status === 401) {
      const usersStroe = useUsersStore();
      usersStroe.emptyToken();
      // 路由重定向
      router.push('/');
    }
    console.log('axios', err);
    if (err.response && err.response.status === 401) {
    }
    ElMessage.error('请求失败，请稍后重试');
    return Promise.reject(err.response);
  }
);

export default (url: string, method: Method | string, submitData: object) => {
  return request({
    url,
    method,
    [method.toLowerCase() === 'get' ? 'params' : 'data']: submitData
  });
};
