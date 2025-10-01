<template>
  <div>
     Booth Statistics 
    <v-row>
      <v-col cols="12" sm="6" md="3">
        <StatCard
          title="Booth Voters"
          :value="boothStats?.totalVoters || 0"
          icon="mdi-account-group"
          color="primary"
        />
      </v-col>
      
      <v-col cols="12" sm="6" md="3">
        <StatCard
          title="Verified Today"
          :value="boothStats?.totalVoted || 0"
          icon="mdi-check-circle"
          color="success"
        />
      </v-col>
      
      <v-col cols="12" sm="6" md="3">
        <StatCard
          title="Booth Turnout"
          :value="`${boothStats?.turnoutPercentage || 0}%`"
          icon="mdi-chart-pie"
          color="info"
        />
      </v-col>
      
      <v-col cols="12" sm="6" md="3">
        <StatCard
          title="Alerts"
          :value="boothStats?.activeAlerts || 0"
          icon="mdi-alert"
          :color="boothStats?.activeAlerts > 0 ? 'warning' : 'success'"
        />
      </v-col>
    </v-row>

     Quick Actions 
    <v-row class="mt-4">
      <v-col cols="12">
        <v-card>
          <v-card-title class="primary white--text">
            <v-icon left color="white">mdi-lightning-bolt</v-icon>
            Quick Actions
          </v-card-title>
          
          <v-card-text class="pa-6">
            <v-row>
              <v-col cols="12" md="6">
                <v-btn
                  large
                  block
                  color="success"
                  @click="$router.push('/voter-verify')"
                >
                  <v-icon left>mdi-account-check</v-icon>
                  Verify Voter
                </v-btn>
              </v-col>
              
              <v-col cols="12" md="6">
                <v-btn
                  large
                  block
                  outlined
                  color="primary"
                  @click="refreshStats"
                  :loading="loading"
                >
                  <v-icon left>mdi-refresh</v-icon>
                  Refresh Stats
                </v-btn>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

     Recent Activity 
    <v-row class="mt-4">
      <v-col cols="12">
        <RecentVerifications />
      </v-col>
    </v-row>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import StatCard from './StatCard.vue'
import RecentVerifications from './RecentVerifications.vue'

export default {
  name: 'OfficerDashboard',
  components: {
    StatCard,
    RecentVerifications
  },
  computed: {
    ...mapGetters('stats', ['loading']),
    
    boothStats() {
      // This would come from the stats store for officer-specific data
      return {
        totalVoters: 1200,
        totalVoted: 456,
        turnoutPercentage: 38.0,
        activeAlerts: 0
      }
    }
  },
  async created() {
    await this.fetchRealtimeStats()
  },
  methods: {
    ...mapActions('stats', ['fetchRealtimeStats']),
    
    async refreshStats() {
      await this.fetchRealtimeStats()
    }
  }
}
</script>
