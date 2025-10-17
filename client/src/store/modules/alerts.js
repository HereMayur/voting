import axios from "../../plugins/axios"

const state = {
  alerts: [],
  alertStats: null,
  loading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 20,
    total: 0,
    pages: 0,
  },
}

const getters = {
  alerts: (state) => state.alerts,
  alertStats: (state) => state.alertStats,
  loading: (state) => state.loading,
  error: (state) => state.error,
  pagination: (state) => state.pagination,
}

const mutations = {
  SET_LOADING(state, loading) {
    state.loading = loading
  },
  SET_ERROR(state, error) {
    state.error = error
  },
  SET_ALERTS(state, alerts) {
    state.alerts = alerts
  },
  SET_ALERT_STATS(state, stats) {
    state.alertStats = stats
  },
  SET_PAGINATION(state, pagination) {
    state.pagination = pagination
  },
  UPDATE_ALERT(state, updatedAlert) {
    const index = state.alerts.findIndex((alert) => alert._id === updatedAlert._id)
    if (index !== -1) {
      state.alerts.splice(index, 1, updatedAlert)
    }
  },
  ADD_REALTIME_ALERT(state, alert) {
    state.alerts.unshift(alert)
    if (state.alerts.length > state.pagination.limit) {
      state.alerts.pop()
    }
  },
}

const actions = {
  async fetchAlerts({ commit }, params = {}) {
    try {
      commit("SET_LOADING", true)
      commit("SET_ERROR", null)

      const response = await axios.get("/alerts", { params })
      commit("SET_ALERTS", response.data.alerts)
      commit("SET_PAGINATION", response.data.pagination)

      return { success: true, data: response.data }
    } catch (error) {
      const message = error.response?.data?.message || "Failed to fetch alerts"
      commit("SET_ERROR", message)
      return { success: false, message }
    } finally {
      commit("SET_LOADING", false)
    }
  },

  async updateAlert({ commit }, { id, updateData }) {
    try {
      commit("SET_LOADING", true)
      commit("SET_ERROR", null)

      const response = await axios.put(`/alerts/${id}`, updateData)
      commit("UPDATE_ALERT", response.data)

      return { success: true, data: response.data }
    } catch (error) {
      const message = error.response?.data?.message || "Failed to update alert"
      commit("SET_ERROR", message)
      return { success: false, message }
    } finally {
      commit("SET_LOADING", false)
    }
  },

  async fetchAlertStats({ commit }) {
    try {
      const response = await axios.get("/alerts/stats/summary")
      commit("SET_ALERT_STATS", response.data)

      return { success: true, data: response.data }
    } catch (error) {
      const message = error.response?.data?.message || "Failed to fetch alert stats"
      commit("SET_ERROR", message)
      return { success: false, message }
    }
  },

  addRealtimeAlert({ commit }, alert) {
    commit("ADD_REALTIME_ALERT", alert)
  },
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions,
}
