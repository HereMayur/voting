const state = {
  reports: [],
  publicStats: null,
  loading: false,
  error: null,
  submitLoading: false,
}

const mutations = {
  SET_LOADING(state, loading) {
    state.loading = loading
  },
  SET_SUBMIT_LOADING(state, loading) {
    state.submitLoading = loading
  },
  SET_ERROR(state, error) {
    state.error = error
  },
  SET_REPORTS(state, reports) {
    state.reports = reports
  },
  SET_PUBLIC_STATS(state, stats) {
    state.publicStats = stats
  },
  ADD_REPORT(state, report) {
    state.reports.unshift(report)
  },
}

const actions = {
  async fetchPublicStats({ commit }) {
    commit("SET_LOADING", true)
    try {
      const response = await this.$axios.get("/api/stats/public")
      commit("SET_PUBLIC_STATS", response.data)
    } catch (error) {
      commit("SET_ERROR", error.response?.data?.message || "Failed to fetch statistics")
    } finally {
      commit("SET_LOADING", false)
    }
  },

  async submitReport({ commit }, reportData) {
    commit("SET_SUBMIT_LOADING", true)
    try {
      const formData = new FormData()
      Object.keys(reportData).forEach((key) => {
        if (key === "evidence" && reportData[key]) {
          Array.from(reportData[key]).forEach((file) => {
            formData.append("evidence", file)
          })
        } else {
          formData.append(key, reportData[key])
        }
      })

      const response = await this.$axios.post("/api/reports", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })

      commit("ADD_REPORT", response.data)
      return response.data
    } catch (error) {
      commit("SET_ERROR", error.response?.data?.message || "Failed to submit report")
      throw error
    } finally {
      commit("SET_SUBMIT_LOADING", false)
    }
  },

  async fetchPublicReports({ commit }) {
    commit("SET_LOADING", true)
    try {
      const response = await this.$axios.get("/api/reports/public")
      commit("SET_REPORTS", response.data)
    } catch (error) {
      commit("SET_ERROR", error.response?.data?.message || "Failed to fetch reports")
    } finally {
      commit("SET_LOADING", false)
    }
  },
}

const getters = {
  reportsByType: (state) => {
    return state.reports.reduce((acc, report) => {
      acc[report.type] = (acc[report.type] || 0) + 1
      return acc
    }, {})
  },

  recentReports: (state) => {
    return state.reports.slice(0, 10)
  },
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters,
}
