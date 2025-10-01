import axios from "../../plugins/axios"

const state = {
  overview: null,
  boothTurnout: [],
  recentAlerts: [],
  hourlyTurnout: [],
  loading: false,
  error: null,
}

const getters = {
  overview: (state) => state.overview,
  boothTurnout: (state) => state.boothTurnout,
  recentAlerts: (state) => state.recentAlerts,
  hourlyTurnout: (state) => state.hourlyTurnout,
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
  SET_OVERVIEW(state, overview) {
    state.overview = overview
  },
  SET_BOOTH_TURNOUT(state, turnout) {
    state.boothTurnout = turnout
  },
  SET_RECENT_ALERTS(state, alerts) {
    state.recentAlerts = alerts
  },
  SET_HOURLY_TURNOUT(state, turnout) {
    state.hourlyTurnout = turnout
  },
}

const actions = {
  async fetchRealtimeStats({ commit }) {
    try {
      commit("SET_LOADING", true)
      commit("SET_ERROR", null)

      const response = await axios.get("/stats/realtime")
      const data = response.data

      if (data.overview) {
        commit("SET_OVERVIEW", data.overview)
      }
      if (data.boothTurnout) {
        commit("SET_BOOTH_TURNOUT", data.boothTurnout)
      }
      if (data.recentAlerts) {
        commit("SET_RECENT_ALERTS", data.recentAlerts)
      }

      return { success: true, data }
    } catch (error) {
      const message = error.response?.data?.message || "Failed to fetch stats"
      commit("SET_ERROR", message)
      return { success: false, message }
    } finally {
      commit("SET_LOADING", false)
    }
  },

  async fetchHourlyTurnout({ commit }, date) {
    try {
      const params = date ? { date } : {}
      const response = await axios.get("/stats/turnout/hourly", { params })
      commit("SET_HOURLY_TURNOUT", response.data)

      return { success: true, data: response.data }
    } catch (error) {
      const message = error.response?.data?.message || "Failed to fetch hourly turnout"
      commit("SET_ERROR", message)
      return { success: false, message }
    }
  },
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions,
}
