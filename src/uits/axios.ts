//  封装axios请求方法
import router from '@/router';
// import { useUsersStore } from '@/store/users';

// 处理  类型“AxiosResponse<any, any>”上不存在属性“errorinfo”。ts(2339) 脑壳疼！关键一步。
declare module 'axios' {
  interface AxiosResponse<T = any> {
    (config: AxiosResponse): Promise<any>;
    (res: AxiosResponse): Promise<any>;
    taskList: Array<Object>;
    res: Array<Object>;
    // 这里追加你的参数
  }
  export function create(config?: AxiosRequestConfig): AxiosInstance;
}

import { useUsersStore } from '@/store';
import axios, { Method } from 'axios';
import { ElMessage } from 'element-plus';
const userStore = useUsersStore();
export const baseURL = 'http://8.138.132.154:3001';
const request = axios.create({
  baseURL,
  timeout: 5000
});

request.interceptors.request.use(
  config => {
    const token = userStore.token;
    config.headers.Authorization = token;
    return config;
  },
  err => {
    return Promise.reject(err);
  }
);

request.interceptors.response.use(
  res => {
    if (res.data.status !== 200) {
      ElMessage.error(res.data.message || res.data.errorMessage);
      return Promise.reject(res.data);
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

export default (url: string, method: Method | string, submitData?: object) => {
  return request({
    url,
    method,
    [['get', 'delete'].includes(method.toLowerCase(), 0) ? 'params' : 'data']: submitData
  });
};
