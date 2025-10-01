import axios from "axios"

// Create axios instance
const instance = axios.create({
  baseURL: process.env.VUE_APP_API_URL || "http://localhost:3000/api",
  timeout: 10000,
})

// Request interceptor to add auth token from localStorage (avoid store import to prevent cycles)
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

// Response interceptor to handle auth errors (no router/store to avoid cycles)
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
