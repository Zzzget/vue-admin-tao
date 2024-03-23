import request from '@/uits/axios';

export const getUserInfoServe = () => {
  return request(
    '/userInfo/getUserList',
    'get',
  )
}