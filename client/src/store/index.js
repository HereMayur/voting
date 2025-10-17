import Vue from "vue"
import Vuex from "vuex"
import auth from "./modules/auth"
import voters from "./modules/voters"
import alerts from "./modules/alerts"
import reports from "./modules/reports"
import stats from "./modules/stats"
import socket from "./modules/socket"

Vue.use(Vuex)

export default new Vuex.Store({
  modules: {
    auth,
    voters,
    alerts,
    reports,
    stats,
    socket,
  },
  strict: process.env.NODE_ENV !== "production",
})
