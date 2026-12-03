import http from './index.js'

//手机号+密码登陆
export const login = (data) => {
  return http({
    method: 'POST',
    url: '/user/login/account',
    data: data
  })
}
