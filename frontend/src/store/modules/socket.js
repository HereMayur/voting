import io from "socket.io-client"

const state = {
  socket: null,
  connected: false,
  alerts: [],
  turnoutUpdates: [],
}

const getters = {
  socket: (state) => state.socket,
  connected: (state) => state.connected,
  realtimeAlerts: (state) => state.alerts,
  turnoutUpdates: (state) => state.turnoutUpdates,
}

const mutations = {
  SET_SOCKET(state, socket) {
    state.socket = socket
  },
  SET_CONNECTED(state, connected) {
    state.connected = connected
  },
  ADD_ALERT(state, alert) {
    state.alerts.unshift(alert)
    if (state.alerts.length > 50) {
      state.alerts = state.alerts.slice(0, 50)
    }
  },
  ADD_TURNOUT_UPDATE(state, update) {
    state.turnoutUpdates.unshift(update)
    if (state.turnoutUpdates.length > 100) {
      state.turnoutUpdates = state.turnoutUpdates.slice(0, 100)
    }
  },
}

const actions = {
  connect({ commit, rootGetters }) {
    const socket = io(process.env.VUE_APP_SOCKET_URL || "http://localhost:3000")

    socket.on("connect", () => {
      commit("SET_CONNECTED", true)

      // Join appropriate room based on user role
      const userRole = rootGetters["auth/userRole"]
      if (userRole === "admin") {
        socket.emit("join-room", "admin")
      } else if (userRole === "officer") {
        const boothId = rootGetters["auth/user"]?.boothId?._id
        if (boothId) {
          socket.emit("join-room", `booth-${boothId}`)
        }
      }
    })

    socket.on("disconnect", () => {
      commit("SET_CONNECTED", false)
    })

    socket.on("fraud-alert", (alert) => {
      commit("ADD_ALERT", alert)
    })

    socket.on("turnout-update", (update) => {
      commit("ADD_TURNOUT_UPDATE", update)
    })

    commit("SET_SOCKET", socket)
  },

  disconnect({ commit, state }) {
    if (state.socket) {
      state.socket.disconnect()
      commit("SET_SOCKET", null)
      commit("SET_CONNECTED", false)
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
