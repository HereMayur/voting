<template>
  <v-container fluid class="pa-0">
    <v-card elevation="2" class="mt-4">
      <v-card-title>
        <v-icon left color="primary">mdi-format-list-bulleted</v-icon>
        Recent Public Reports
        <v-spacer></v-spacer>
        <v-btn
          color="primary"
          @click="fetchReports"
          :loading="loading"
          small
        >
          <v-icon left>mdi-refresh</v-icon>
          Refresh
        </v-btn>
      </v-card-title>

      <v-card-text>
        <!-- Report Statistics -->
        <v-row class="mb-4">
          <v-col cols="12" sm="6" md="3" v-for="(count, type) in reportsByType" :key="type">
            <v-card outlined>
              <v-card-text class="text-center">
                <div class="headline primary--text">{{ count }}</div>
                <div class="caption text-capitalize">{{ type.replace('_', ' ') }}</div>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>

        <!-- Reports List -->
        <v-data-table
          :headers="headers"
          :items="reports"
          :loading="loading"
          class="elevation-1"
          :items-per-page="10"
          :footer-props="{
            'items-per-page-options': [10, 25, 50]
          }"
        >
          <template v-slot:item.type="{ item }">
            <v-chip
              :color="getTypeColor(item.type)"
              dark
              small
            >
              {{ getTypeLabel(item.type) }}
            </v-chip>
          </template>

          <template v-slot:item.status="{ item }">
            <v-chip
              :color="getStatusColor(item.status)"
              dark
              small
            >
              {{ item.status.toUpperCase() }}
            </v-chip>
          </template>

          <template v-slot:item.createdAt="{ item }">
            {{ formatDate(item.createdAt) }}
          </template>

          <template v-slot:item.actions="{ item }">
            <v-btn
              icon
              small
              @click="viewReport(item)"
            >
              <v-icon>mdi-eye</v-icon>
            </v-btn>
          </template>
        </v-data-table>
      </v-card-text>
    </v-card>

    <!-- Report Details Dialog -->
    <v-dialog v-model="showDetails" max-width="600px">
      <v-card v-if="selectedReport">
        <v-card-title class="headline">
          Report Details
          <v-spacer></v-spacer>
          <v-btn icon @click="showDetails = false">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-card-title>
        
        <v-card-text>
          <v-row>
            <v-col cols="12" md="6">
              <strong>Type:</strong> {{ getTypeLabel(selectedReport.type) }}
            </v-col>
            <v-col cols="12" md="6">
              <strong>Status:</strong> 
              <v-chip :color="getStatusColor(selectedReport.status)" dark small class="ml-2">
                {{ selectedReport.status.toUpperCase() }}
              </v-chip>
            </v-col>
            <v-col cols="12" md="6">
              <strong>Location:</strong> {{ selectedReport.location }}
            </v-col>
            <v-col cols="12" md="6" v-if="selectedReport.boothNumber">
              <strong>Booth:</strong> {{ selectedReport.boothNumber }}
            </v-col>
            <v-col cols="12">
              <strong>Description:</strong>
              <p class="mt-2">{{ selectedReport.description }}</p>
            </v-col>
            <v-col cols="12">
              <strong>Submitted:</strong> {{ formatDate(selectedReport.createdAt) }}
            </v-col>
          </v-row>
        </v-card-text>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script>
import { mapState, mapActions, mapGetters } from 'vuex'

export default {
  name: 'PublicReportsView',
  data() {
    return {
      showDetails: false,
      selectedReport: null,
      headers: [
        { text: 'Type', value: 'type', sortable: true },
        { text: 'Location', value: 'location', sortable: true },
        { text: 'Status', value: 'status', sortable: true },
        { text: 'Date', value: 'createdAt', sortable: true },
        { text: 'Actions', value: 'actions', sortable: false, width: '100px' }
      ]
    }
  },
  computed: {
    ...mapState('reports', ['reports', 'loading']),
    ...mapGetters('reports', ['reportsByType'])
  },
  methods: {
    ...mapActions('reports', ['fetchPublicReports']),
    
    async fetchReports() {
      await this.fetchPublicReports()
    },

    viewReport(report) {
      this.selectedReport = report
      this.showDetails = true
    },

    getTypeColor(type) {
      const colors = {
        intimidation: 'red',
        equipment: 'orange',
        delays: 'yellow darken-2',
        procedures: 'blue',
        accessibility: 'purple',
        ballot: 'green',
        misconduct: 'red darken-2',
        other: 'grey'
      }
      return colors[type] || 'grey'
    },

    getTypeLabel(type) {
      const labels = {
        intimidation: 'Voter Intimidation',
        equipment: 'Equipment Issue',
        delays: 'Long Wait Times',
        procedures: 'Improper Procedures',
        accessibility: 'Accessibility Issue',
        ballot: 'Ballot Issue',
        misconduct: 'Staff Misconduct',
        other: 'Other'
      }
      return labels[type] || type
    },

    getStatusColor(status) {
      const colors = {
        pending: 'orange',
        investigating: 'blue',
        resolved: 'green',
        dismissed: 'grey'
      }
      return colors[status] || 'grey'
    },

    formatDate(date) {
      return new Date(date).toLocaleString()
    }
  },
  mounted() {
    this.fetchReports()
  }
}
</script>
