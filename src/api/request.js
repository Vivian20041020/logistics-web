import axios from 'axios'
import { ElMessage } from 'element-plus'

// 统一的 axios 实例：所有后端请求必须经过这里，组件内禁止裸调 fetch/axios
const service = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || '/api',
  timeout: 15000
})

service.interceptors.request.use(
  (config) => {
    // TODO: 接入鉴权后在此注入 token
    // config.headers.Authorization = `Bearer ${token}`
    return config
  },
  (error) => Promise.reject(error)
)

service.interceptors.response.use(
  // 直接返回业务数据体；若后端统一包裹 { code, data, message }，可在此按 code 分流
  (response) => response.data,
  (error) => {
    const status = error.response?.status
    const data = error.response?.data
    const msg =
      (typeof data === 'string' ? data : data?.message) ||
      (status === 401 ? '未登录或登录已过期' : status === 403 ? '无权限操作' : status === 500 ? '服务器开小差了' : '网络请求失败')
    ElMessage.error(msg)
    return Promise.reject(error)
  }
)

export default service
