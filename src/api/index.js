import axios from 'axios'
import { ElMessage } from 'element-plus'
import { httpBeforeStr } from '@/config/index.js'

const baseURL = import.meta.env.VITE_APP_BASE_API + httpBeforeStr
const contentType = 'application/json;charset=UTF-8'
const timeout = 20000

const http = axios.create({
  baseURL,
  timeout,
  headers: {
    'Content-Type': contentType,
    'Cache-Control': 'no-cache'
  }
})
// 请求拦截器
http.interceptors.request.use(
  config => {
    const token = localStorage.getItem('CourseAccessToken')
    if (token) {
      config.headers.Authorization = ' Bearer ' + token
    }
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// 响应拦截器
http.interceptors.response.use(
  response => {
    //网络请求成功
    if (response.status === 200) {
      // 业务逻辑错误提示, 非200的情况
      // 如果是文件流直接返回
      if (response.data.type?.includes('sheet')) {
        return response
      } else if (response.data.code !== 200) {
        if (response.data.code === 10001) {
          ElMessage.warning('登录过期，请重新登录')
        } else {
          ElMessage.warning(response.data.message || '系统错误')
        }
      }
      return response.data
    } else if (response.status === 500) {
      ElMessage.warning('请求错误')
    }
    return response
  },
  error => {
    if (error.status === 401) {
      localStorage.clear()
    }
    if (error.status === 500) {
      ElMessage.warning(error.response?.data?.message || '系统错误')
    }
    return Promise.reject(error)
  }
)

export default http
