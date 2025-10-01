<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <h1 class="text-h4 mb-6">Reports</h1>
        
        <!-- Reports Table -->
        <v-card>
          <v-card-title>
            <v-row align="center">
              <v-col>
                <span class="text-h6">All Reports</span>
              </v-col>
              <v-col cols="auto">
                <v-btn color="primary" @click="refreshReports">
                  <v-icon left>mdi-refresh</v-icon>
                  Refresh
                </v-btn>
              </v-col>
            </v-row>
          </v-card-title>
          
          <v-data-table
            :headers="headers"
            :items="reports"
            :loading="loading"
            class="elevation-1"
          >
            <template v-slot:item.severity="{ item }">
              <v-chip
                :color="getSeverityColor(item.severity)"
                small
                outlined
              >
                {{ item.severity }}
              </v-chip>
            </template>
            
            <template v-slot:item.status="{ item }">
              <v-chip
                :color="getStatusColor(item.status)"
                small
              >
                {{ item.status }}
              </v-chip>
            </template>
            
            <template v-slot:item.actions="{ item }">
              <v-btn
                small
                color="primary"
                @click="viewReport(item)"
              >
                View Details
              </v-btn>
            </template>
          </v-data-table>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'

export default {
  name: 'Reports',
  data() {
    return {
      loading: false,
      headers: [
        { text: 'ID', value: 'id' },
        { text: 'Type', value: 'type' },
        { text: 'Severity', value: 'severity' },
        { text: 'Status', value: 'status' },
        { text: 'Date', value: 'createdAt' },
        { text: 'Actions', value: 'actions', sortable: false }
      ]
    }
  },
  computed: {
    ...mapGetters('reports', ['reports'])
  },
  async created() {
    await this.loadReports()
  },
  methods: {
    ...mapActions('reports', ['fetchReports']),
    
    async loadReports() {
      this.loading = true
      try {
        await this.fetchReports()
      } catch (error) {
        this.$store.dispatch('showError', 'Failed to load reports')
      } finally {
        this.loading = false
      }
    },
    
    async refreshReports() {
      await this.loadReports()
    },
    
    viewReport(report) {
      // Navigate to report details or open dialog
      console.log('View report:', report)
    },
    
    getSeverityColor(severity) {
      const colors = {
        low: 'green',
        medium: 'orange',
        high: 'red'
      }
      return colors[severity] || 'grey'
    },
    
    getStatusColor(status) {
      const colors = {
        pending: 'orange',
        investigating: 'blue',
        resolved: 'green',
        dismissed: 'grey'
      }
      return colors[status] || 'grey'
    }
  }
}
</script>
