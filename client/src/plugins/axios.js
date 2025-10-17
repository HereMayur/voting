import axios from "axios"


const instance = axios.create({
  baseURL: process.env.VUE_APP_API_URL || "http://localhost:3000/api",
  timeout: 10000,
})


instance.interceptors.request.use(
  (config) => {
    try {
      const token = localStorage.getItem("token")
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
    } catch (_) {}
    return config
  },
  (error) => Promise.reject(error),
)


instance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      try {
        localStorage.removeItem("token")
        localStorage.removeItem("user")
      } catch (_) {}
      if (typeof window !== 'undefined' && window.location && !window.location.pathname.includes('/login')) {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  },
)

export default instance
