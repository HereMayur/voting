<template>
  <v-container fluid>
     Header 
    <v-row>
      <v-col cols="12">
        <v-card color="error" dark class="mb-4">
          <v-card-text class="pa-6">
            <v-row align="center">
              <v-col>
                <h2 class="display-1 font-weight-light">
                  <v-icon left size="36">mdi-alert</v-icon>
                  Fraud Alert Management
                </h2>
                <p class="subtitle-1 mb-0">
                  Monitor and manage fraud detection alerts across all polling booths
                </p>
              </v-col>
              <v-col cols="auto">
                <v-btn
                  large
                  outlined
                  dark
                  @click="refreshAlerts"
                  :loading="loading"
                >
                  <v-icon left>mdi-refresh</v-icon>
                  Refresh
                </v-btn>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

     Alert Statistics 
    <v-row>
      <v-col cols="12">
        <AlertStatsCards />
      </v-col>
    </v-row>

     Filters and Search 
    <v-row class="mt-4">
      <v-col cols="12">
        <AlertFilters @filter-changed="handleFilterChange" />
      </v-col>
    </v-row>

     Alerts Table 
    <v-row class="mt-4">
      <v-col cols="12">
        <AlertsTable />
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import AlertStatsCards from '../components/AlertStatsCards.vue'
import AlertFilters from '../components/AlertFilters.vue'
import AlertsTable from '../components/AlertsTable.vue'

export default {
  name: 'Alerts',
  components: {
    AlertStatsCards,
    AlertFilters,
    AlertsTable
  },
  data() {
    return {
      currentFilters: {}
    }
  },
  computed: {
    ...mapGetters('alerts', ['loading'])
  },
  async created() {
    await this.fetchAlerts()
    await this.fetchAlertStats()
    
    // Listen for real-time alerts
    this.$store.watch(
      (state) => state.socket.alerts,
      (alerts) => {
        if (alerts.length > 0) {
          const latestAlert = alerts[0]
          this.$store.dispatch('alerts/addRealtimeAlert', latestAlert)
        }
      }
    )
  },
  methods: {
    ...mapActions('alerts', ['fetchAlerts', 'fetchAlertStats']),
    
    async refreshAlerts() {
      await this.fetchAlerts(this.currentFilters)
      await this.fetchAlertStats()
    },
    
    async handleFilterChange(filters) {
      this.currentFilters = filters
      await this.fetchAlerts(filters)
    }
  }
}
</script>
