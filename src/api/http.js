import axios from 'axios'
import { Message } from 'element-ui'

const http = axios.create({
  baseURL: '/api/ems-demo',
  timeout: 30000,
  withCredentials: true
})

let lastUnauthorizedAt = 0

function redirectToLogin(message) {
  window.sessionStorage.removeItem('zunle-user')

  const now = Date.now()
  if (now - lastUnauthorizedAt > 1500) {
    Message.error(message || '未登录')
    lastUnauthorizedAt = now
  }

  if (window.location.hash !== '#/login') {
    window.location.hash = '#/login'
  }
}

http.interceptors.response.use(
  response => {
    const payload = response.data
    if (payload && typeof payload.code !== 'undefined' && payload.code !== 200) {
      const message = payload.msg || '请求失败'
      if (payload.code === 401) {
        redirectToLogin(message)
        const error = new Error(message)
        error.payload = payload
        error.messageShown = true
        return Promise.reject(error)
      }
      Message.error(message)
      const error = new Error(message)
      error.payload = payload
      error.messageShown = true
      return Promise.reject(error)
    }
    return payload
  },
  error => {
    const message = error.response && error.response.data && error.response.data.msg
      ? error.response.data.msg
      : error.message || '网络异常，请稍后重试'
    if (error.response && error.response.status === 401) {
      redirectToLogin(message)
      error.messageShown = true
      return Promise.reject(error)
    }
    Message.error(message)
    error.messageShown = true
    return Promise.reject(error)
  }
)

export default http
