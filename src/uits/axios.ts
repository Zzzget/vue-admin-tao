//  封装axios请求方法

import axios, { Axios, AxiosRequestConfig, Method } from 'axios';
import { useUsersStore } from '@/store/users';
import router from '@/router';

export const baseURL = '8.138.132.154:3001';
const request = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_API,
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
  res => res.data,
  err => {
    if (err.response && err.response.status === 401) {
      const usersStroe = useUsersStore();
      usersStroe.emptyToken();
      // 路由重定向
      router.push('/');
    }
    return Promise.reject(err);
  }
);

export default (url: string, method: Method | string, submitData: object) => {
  return request({
    url,
    method,
    [method.toLowerCase() === 'get' ? 'params' : 'data']: submitData
  });
};
