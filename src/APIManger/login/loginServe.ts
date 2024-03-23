import request from '@/uits/axios';

export const loginServe = (submitData: { account: string, password: string }) => {
  const { account, password } = submitData
  return request(
    '/users/login',
    'post',
    {
      adminName: account,
      password,
    }
  )
}