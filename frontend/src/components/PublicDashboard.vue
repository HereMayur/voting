<template>
  <div>
     Public Statistics 
    <v-row>
      <v-col cols="12" md="4">
        <StatCard
          title="Total Registered Voters"
          :value="publicStats?.totalVoters || 0"
          icon="mdi-account-group"
          color="primary"
        />
      </v-col>
      
      <v-col cols="12" md="4">
        <StatCard
          title="Votes Cast"
          :value="publicStats?.totalVoted || 0"
          icon="mdi-vote"
          color="success"
        />
      </v-col>
      
      <v-col cols="12" md="4">
        <StatCard
          title="Overall Turnout"
          :value="`${publicStats?.turnoutPercentage || 0}%`"
          icon="mdi-chart-line"
          color="info"
        />
      </v-col>
    </v-row>

     Submit Report Section 
    <v-row class="mt-4">
      <v-col cols="12">
        <v-card>
          <v-card-title class="accent white--text">
            <v-icon left color="white">mdi-file-document-plus</v-icon>
            Report Election Issues
          </v-card-title>
          
          <v-card-text class="pa-6">
            <p class="mb-4">
              Help maintain election integrity by reporting any suspicious activities, 
              technical issues, or misconduct you observe at polling booths.
            </p>
            
            <v-btn
              large
              color="accent"
              @click="$router.push('/submit-report')"
            >
              <v-icon left>mdi-plus-circle</v-icon>
              Submit New Report
            </v-btn>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

     My Reports 
    <v-row class="mt-4">
      <v-col cols="12">
        <v-card>
          <v-card-title class="secondary white--text">
            <v-icon left color="white">mdi-file-document</v-icon>
            My Reports
            <v-spacer />
            <v-btn
              icon
              color="white"
              @click="$router.push('/reports')"
            >
              <v-icon>mdi-arrow-right</v-icon>
            </v-btn>
          </v-card-title>
          
          <v-card-text class="pa-4">
            <div class="text-center pa-4">
              <v-icon size="48" color="grey">mdi-file-document-outline</v-icon>
              <div class="mt-2 grey--text">
                Your submitted reports will appear here
              </div>
              <v-btn
                text
                color="primary"
                class="mt-2"
                @click="$router.push('/reports')"
              >
                View All Reports
              </v-btn>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import StatCard from './StatCard.vue'

export default {
  name: 'PublicDashboard',
  components: {
    StatCard
  },
  computed: {
    ...mapGetters('stats', ['loading']),
    
    publicStats() {
      // This would come from the stats store for public data
      return {
        totalVoters: 50000,
        totalVoted: 18500,
        turnoutPercentage: 37.0
      }
    }
  },
  async created() {
    await this.fetchRealtimeStats()
  },
  methods: {
    ...mapActions('stats', ['fetchRealtimeStats'])
  }
}
</script>
