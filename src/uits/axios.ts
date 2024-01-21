//  封装axios请求方法

import axios, { Axios, AxiosRequestConfig, Method } from 'axios';

export const baseURL = 'http://127.0.0.1:3001';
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
    (err.response && err.response.status === 401) {

    }
    return Promise.reject(err)
  }
)

export default (url: string, method: Method | string, submitData: object) {
  return request({
    url,
    method,
    [method.toLowerCase() === 'get' ? 'params' : 'data']: submitData
  })
}
