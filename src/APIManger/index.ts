import request from '@/uits/axios';

export default class APIManger {
  // 登录接口
  static loginServe(submitData: { account: string, password: string }) {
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
}