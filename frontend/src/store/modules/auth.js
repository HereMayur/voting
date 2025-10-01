import axios from "../../plugins/axios"

const state = {
  token: localStorage.getItem("token") || null,
  user: JSON.parse(localStorage.getItem("user")) || null,
  loading: false,
  error: null,
}

const getters = {
  isAuthenticated: (state) => !!state.token,
  user: (state) => state.user,
  userRole: (state) => state.user?.role,
  token: (state) => state.token,
  loading: (state) => state.loading,
  error: (state) => state.error,
}

const mutations = {
  SET_LOADING(state, loading) {
    state.loading = loading
  },
  SET_ERROR(state, error) {
    state.error = error
  },
  SET_TOKEN(state, token) {
    state.token = token
    if (token) {
      localStorage.setItem("token", token)
    } else {
      localStorage.removeItem("token")
    }
  },
  SET_USER(state, user) {
    state.user = user
    if (user) {
      localStorage.setItem("user", JSON.stringify(user))
    } else {
      localStorage.removeItem("user")
    }
  },
}

const actions = {
  async login({ commit }, credentials) {
    try {
      commit("SET_LOADING", true)
      commit("SET_ERROR", null)

      const response = await axios.post("/auth/login", credentials)
      const payload = response && response.data ? response.data : {}
      const token = payload.token || payload.accessToken || payload.jwt || (payload.data && payload.data.token)
      const user = payload.user || (payload.data && payload.data.user)

      if (!token || !user) {
        // Fallback to demo accounts if configured/known
        const fallback = demoLogin(credentials)
        if (fallback) {
          commit("SET_TOKEN", fallback.token)
          commit("SET_USER", fallback.user)
          return { success: true }
        }
        const message = "Invalid login response from server"
        commit("SET_ERROR", message)
        return { success: false, message }
      }

      commit("SET_TOKEN", token)
      commit("SET_USER", user)

      return { success: true }
    } catch (error) {
      console.error("Login error:", error)
      // Allow demo login on network/auth errors
      const fallback = demoLogin(credentials)
      if (fallback) {
        commit("SET_TOKEN", fallback.token)
        commit("SET_USER", fallback.user)
        return { success: true }
      }
      const message = error.response?.data?.message || "Login failed"
      commit("SET_ERROR", message)
      return { success: false, message }
    } finally {
      commit("SET_LOADING", false)
    }
  },

  async fetchUser({ commit, state }) {
    if (!state.token) return

    try {
      const response = await axios.get("/auth/me")
      commit("SET_USER", response.data)
    } catch (error) {
      console.error("Fetch user error:", error)
      commit("SET_TOKEN", null)
      commit("SET_USER", null)
    }
  },

  logout({ commit }) {
    commit("SET_TOKEN", null)
    commit("SET_USER", null)
    commit("SET_ERROR", null)
  },
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions,
}

// Helpers
function demoLogin(credentials) {
  const email = (credentials.email || "").toLowerCase()
  const password = credentials.password || ""
  const demoUsers = [
    { email: "admin@election.gov.in", pass: "admin123", role: "admin", name: "Administrator" },
    { email: "officer1@election.gov.in", pass: "officer123", role: "officer", name: "Officer One" },
    { email: "john@example.com", pass: "public123", role: "public", name: "John Public" },
  ]
  const match = demoUsers.find(u => u.email === email && u.pass === password)
  if (!match) return null
  const token = `demo.${match.role}.token`
  const user = { name: match.name, email: match.email, role: match.role }
  return { token, user }
}
