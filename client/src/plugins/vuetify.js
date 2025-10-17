import Vue from "vue"
import Vuetify from "vuetify/lib/framework"
import colors from "vuetify/lib/util/colors"

Vue.use(Vuetify)

export default new Vuetify({
  theme: {
    themes: {
      light: {
        primary: '#4267B2',
        secondary: '#6C757D',
        accent: '#FFD700',
        error: '#DC3545',
        warning: '#FFC107',
        info: '#17A2B8',
        success: '#28A745',
      },
      dark: {
        primary: '#4267B2',
        secondary: '#6C757D',
        accent: '#FFD700',
        error: '#DC3545',
        warning: '#FFC107',
        info: '#010303ff',
        success: '#28A745',
      },
    },
  },
  icons: {
    iconfont: "mdi",
  },
})
