import Vue from "vue"
import Vuetify from "vuetify/lib/framework"
import colors from "vuetify/lib/util/colors"

Vue.use(Vuetify)

export default new Vuetify({
  theme: {
    themes: {
      light: {
        primary: colors.indigo.darken1,
        secondary: colors.grey.darken1,
        accent: colors.orange.darken2,
        error: colors.red.accent3,
        warning: colors.amber.base,
        info: colors.blue.base,
        success: colors.green.accent3,
      },
      dark: {
        primary: colors.indigo.lighten1,
        secondary: colors.grey.lighten1,
        accent: colors.orange.lighten2,
        error: colors.red.accent2,
        warning: colors.amber.base,
        info: colors.blue.base,
        success: colors.green.accent2,
      },
    },
  },
  icons: {
    iconfont: "mdi",
  },
})
