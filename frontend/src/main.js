import Vue from "vue"
import App from "./App.vue"
import router from "./router"
import store from "./store"
import vuetify from "./plugins/vuetify"
import axios from "./plugins/axios"
import "./plugins/leaflet"

Vue.config.productionTip = false

// Global axios instance
Vue.prototype.$http = axios

new Vue({
  router,
  store,
  vuetify,
  render: (h) => h(App),
}).$mount("#app")
