<template>
  <v-container fluid>
     Welcome Header 
    <v-row>
      <v-col cols="12">
        <v-card color="primary" dark class="mb-4">
          <v-card-text class="pa-6">
            <v-row align="center">
              <v-col>
                <h2 class="display-1 font-weight-light">
                  Welcome, {{ user.name }}
                </h2>
                <p class="subtitle-1 mb-0">
                  {{ getDashboardMessage() }}
                </p>
              </v-col>
              <v-col cols="auto">
                <v-icon size="64">{{ getDashboardIcon() }}</v-icon>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

     Role-specific Dashboard Content 
    <div v-if="user.role === 'admin'">
      <AdminDashboard />
    </div>
    
    <div v-else-if="user.role === 'officer'">
      <OfficerDashboard />
    </div>
    
    <div v-else-if="user.role === 'public'">
      <PublicDashboard />
    </div>
  </v-container>
</template>

<script>
import { mapGetters } from 'vuex'
import AdminDashboard from '../components/AdminDashboard.vue'
import OfficerDashboard from '../components/OfficerDashboard.vue'
import PublicDashboard from '../components/PublicDashboard.vue'

export default {
  name: 'Dashboard',
  components: {
    AdminDashboard,
    OfficerDashboard,
    PublicDashboard
  },
  computed: {
    ...mapGetters('auth', ['user'])
  },
  methods: {
    getDashboardMessage() {
      switch (this.user.role) {
        case 'admin':
          return 'Monitor election progress and manage fraud alerts across all polling booths.'
        case 'officer':
          return `Verify voters at ${this.user.boothId?.name || 'your assigned booth'}.`
        case 'public':
          return 'Submit reports and track election transparency.'
        default:
          return 'Welcome to the Voter Monitoring System.'
      }
    },
    
    getDashboardIcon() {
      switch (this.user.role) {
        case 'admin':
          return 'mdi-view-dashboard'
        case 'officer':
          return 'mdi-account-check'
        case 'public':
          return 'mdi-file-document'
        default:
          return 'mdi-account'
      }
    }
  }
}
</script>
