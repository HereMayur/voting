<template>
  <v-card>
    <v-card-title class="primary white--text">
      <v-icon left color="white">mdi-history</v-icon>
      Recent Verifications
      <v-spacer />
      <v-btn
        icon
        color="white"
        @click="refreshData"
        :loading="loading"
      >
        <v-icon>mdi-refresh</v-icon>
      </v-btn>
    </v-card-title>
    
    <v-card-text class="pa-0">
      <v-data-table
        :headers="headers"
        :items="recentVotes"
        :loading="loading"
        :items-per-page="10"
        class="elevation-0"
      >
        <template v-slot:item.result="{ item }">
          <v-chip
            :color="getResultColor(item.result)"
            dark
            small
          >
            {{ item.result | capitalize }}
          </v-chip>
        </template>
        
        <template v-slot:item.matchScore="{ item }">
          <div class="d-flex align-center">
            <v-progress-linear
              :value="item.matchScore"
              :color="getScoreColor(item.matchScore)"
              height="8"
              class="mr-2"
              style="min-width: 60px;"
            />
            <span class="caption">{{ item.matchScore }}%</span>
          </div>
        </template>
        
        <template v-slot:item.timestamp="{ item }">
          {{ formatDateTime(item.timestamp) }}
        </template>
        
        <template v-slot:no-data>
          <div class="text-center pa-4">
            <v-icon size="48" color="grey">mdi-database-off</v-icon>
            <div class="mt-2 grey--text">No recent verifications found</div>
          </div>
        </template>
      </v-data-table>
    </v-card-text>
  </v-card>
</template>

<script>
import { mapGetters } from 'vuex'
import moment from 'moment'

export default {
  name: 'RecentVerifications',
  data() {
    return {
      recentVotes: [],
      loading: false,
      headers: [
        { text: 'EPIC Number', value: 'epic', sortable: true },
        { text: 'Result', value: 'result', sortable: true },
        { text: 'Match Score', value: 'matchScore', sortable: true },
        { text: 'Timestamp', value: 'timestamp', sortable: true }
      ]
    }
  },
  computed: {
    ...mapGetters('socket', ['turnoutUpdates'])
  },
  created() {
    this.fetchRecentVotes()
    
    // Listen for real-time updates
    this.$store.watch(
      (state) => state.socket.turnoutUpdates,
      (updates) => {
        if (updates.length > 0) {
          this.fetchRecentVotes()
        }
      }
    )
  },
  methods: {
    async fetchRecentVotes() {
      try {
        this.loading = true
        const response = await this.$http.get('/stats/realtime')
        this.recentVotes = response.data.recentVotes || []
      } catch (error) {
        console.error('Failed to fetch recent votes:', error)
      } finally {
        this.loading = false
      }
    },
    
    refreshData() {
      this.fetchRecentVotes()
    },
    
    getResultColor(result) {
      switch (result) {
        case 'verified': return 'success'
        case 'suspicious': return 'warning'
        case 'rejected': return 'error'
        default: return 'grey'
      }
    },
    
    getScoreColor(score) {
      if (score >= 80) return 'success'
      if (score >= 60) return 'warning'
      return 'error'
    },
    
    formatDateTime(date) {
      return moment(date).format('DD/MM/YY HH:mm')
    }
  },
  filters: {
    capitalize(value) {
      if (!value) return ''
      return value.charAt(0).toUpperCase() + value.slice(1)
    }
  }
}
</script>
