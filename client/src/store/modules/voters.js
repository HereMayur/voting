import axios from "../../plugins/axios"

const state = {
  searchResults: [],
  currentVoter: null,
  verificationResult: null,
  loading: false,
  error: null,
}

const getters = {
  searchResults: (state) => state.searchResults,
  currentVoter: (state) => state.currentVoter,
  verificationResult: (state) => state.verificationResult,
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
  SET_SEARCH_RESULTS(state, results) {
    state.searchResults = results
  },
  SET_CURRENT_VOTER(state, voter) {
    state.currentVoter = voter
  },
  SET_VERIFICATION_RESULT(state, result) {
    state.verificationResult = result
  },
  CLEAR_VERIFICATION(state) {
    state.currentVoter = null
    state.verificationResult = null
    state.error = null
  },
}

const actions = {
  async searchVoters({ commit }, searchParams) {
    try {
      commit("SET_LOADING", true)
      commit("SET_ERROR", null)

      const response = await axios.get("/voters/search", { params: searchParams })
      commit("SET_SEARCH_RESULTS", response.data)

      return { success: true, data: response.data }
    } catch (error) {
      const message = error.response?.data?.message || "Search failed"
      commit("SET_ERROR", message)
      return { success: false, message }
    } finally {
      commit("SET_LOADING", false)
    }
  },

  async getVoterDetails({ commit }, epic) {
    try {
      commit("SET_LOADING", true)
      commit("SET_ERROR", null)

      const response = await axios.get(`/voters/${epic}`)
      commit("SET_CURRENT_VOTER", response.data)

      return { success: true, data: response.data }
    } catch (error) {
      const message = error.response?.data?.message || "Failed to get voter details"
      commit("SET_ERROR", message)
      return { success: false, message }
    } finally {
      commit("SET_LOADING", false)
    }
  },

  async verifyVoter({ commit }, verificationData) {
    try {
      commit("SET_LOADING", true)
      commit("SET_ERROR", null)

      const response = await axios.post("/voters/verify", verificationData)
      commit("SET_VERIFICATION_RESULT", response.data)

      return { success: true, data: response.data }
    } catch (error) {
      const message = error.response?.data?.message || "Verification failed"
      commit("SET_ERROR", message)
      return { success: false, message }
    } finally {
      commit("SET_LOADING", false)
    }
  },

  clearVerification({ commit }) {
    commit("CLEAR_VERIFICATION")
  },
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions,
}
