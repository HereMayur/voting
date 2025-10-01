<template>
  <v-app>
    <AppNavigation v-if="isAuthenticated" />
    <PublicHeader v-if="!isAuthenticated && $route.name === 'PublicPortal'" />
    
    <v-main>
      <router-view />
    </v-main>

    <!-- Global snackbar for notifications -->
    <v-snackbar
      v-model="snackbar.show"
      :color="snackbar.color"
      :timeout="snackbar.timeout"
      top
      right
    >
      {{ snackbar.message }}
      <template v-slot:action="{ attrs }">
        <v-btn
          text
          v-bind="attrs"
          @click="snackbar.show = false"
        >
          Close
        </v-btn>
      </template>
    </v-snackbar>
  </v-app>
</template>

<script>
import { mapGetters } from 'vuex'
import AppNavigation from './components/AppNavigation.vue'
import PublicHeader from './components/PublicHeader.vue'

export default {
  name: 'App',
  components: {
    AppNavigation,
    PublicHeader
  },
  data() {
    return {
      snackbar: {
        show: false,
        message: '',
        color: 'info',
        timeout: 4000
      }
    }
  },
  computed: {
    ...mapGetters('auth', ['isAuthenticated'])
  },
  async created() {
    // Initialize auth state
    if (this.isAuthenticated) {
      await this.$store.dispatch('auth/fetchUser')
      this.$store.dispatch('socket/connect')
    }

    // Listen for socket alerts
    this.$store.watch(
      (state) => state.socket.alerts,
      (alerts) => {
        if (alerts.length > 0) {
          const latestAlert = alerts[0]
          this.showNotification(`New ${latestAlert.severity} fraud alert: ${latestAlert.type}`, 'warning')
        }
      }
    )
  },
  beforeDestroy() {
    this.$store.dispatch('socket/disconnect')
  },
  methods: {
    showNotification(message, color = 'info', timeout = 4000) {
      this.snackbar = {
        show: true,
        message,
        color,
        timeout
      }
    }
  }
}
</script>

<style>
.v-application {
  font-family: 'Roboto', sans-serif !important;
}
</style>
