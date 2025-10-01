<template>
  <div class="public-portal">
    <v-container fluid>
      <!-- Header Section -->
      <v-row class="mb-6">
        <v-col cols="12">
          <div class="text-center">
            <h1 class="display-1 font-weight-bold primary--text mb-2">
              Election Transparency Portal
            </h1>
            <p class="headline grey--text text--darken-1">
              Report irregularities and view real-time election statistics
            </p>
          </div>
        </v-col>
      </v-row>

      <!-- Action Cards -->
      <v-row class="mb-8">
        <v-col cols="12" md="6">
          <v-card class="h-100" elevation="4">
            <v-card-text class="text-center pa-6">
              <v-icon size="64" color="primary" class="mb-4">mdi-alert-circle</v-icon>
              <h2 class="headline mb-3">Report an Issue</h2>
              <p class="body-1 grey--text text--darken-1 mb-4">
                Witnessed voting irregularities? Report them anonymously to help ensure election integrity.
              </p>
              <v-btn 
                color="primary" 
                large 
                @click="showReportDialog = true"
                class="text-none"
              >
                <v-icon left>mdi-plus</v-icon>
                Submit Report
              </v-btn>
            </v-card-text>
          </v-card>
        </v-col>
        
        <v-col cols="12" md="6">
          <v-card class="h-100" elevation="4">
            <v-card-text class="text-center pa-6">
              <v-icon size="64" color="success" class="mb-4">mdi-chart-line</v-icon>
              <h2 class="headline mb-3">View Statistics</h2>
              <p class="body-1 grey--text text--darken-1 mb-4">
                Access real-time election statistics and transparency data from all polling locations.
              </p>
              <v-btn 
                color="success" 
                large 
                @click="activeTab = 1"
                class="text-none"
              >
                <v-icon left>mdi-chart-bar</v-icon>
                View Stats
              </v-btn>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>

      <!-- Tabs -->
      <v-tabs v-model="activeTab" background-color="transparent" color="primary">
        <v-tab>
          <v-icon left>mdi-format-list-bulleted</v-icon>
          Recent Reports
        </v-tab>
        <v-tab>
          <v-icon left>mdi-poll</v-icon>
          Public Statistics
        </v-tab>
      </v-tabs>

      <v-tabs-items v-model="activeTab">
        <!-- Recent Reports Tab -->
        <v-tab-item>
          <PublicReportsView />
        </v-tab-item>

        <!-- Public Statistics Tab -->
        <v-tab-item>
          <PublicStatsView />
        </v-tab-item>
      </v-tabs-items>
    </v-container>

    <!-- Report Dialog -->
    <ReportDialog 
      v-model="showReportDialog"
      @submitted="onReportSubmitted"
    />

    <!-- Success Snackbar -->
    <v-snackbar
      v-model="showSuccess"
      color="success"
      timeout="5000"
      top
    >
      <v-icon left>mdi-check-circle</v-icon>
      Report submitted successfully! Thank you for helping ensure election integrity.
      <template v-slot:action="{ attrs }">
        <v-btn text v-bind="attrs" @click="showSuccess = false">
          Close
        </v-btn>
      </template>
    </v-snackbar>
  </div>
</template>

<script>
import PublicReportsView from '@/components/PublicReportsView.vue'
import PublicStatsView from '@/components/PublicStatsView.vue'
import ReportDialog from '@/components/ReportDialog.vue'

export default {
  name: 'PublicPortal',
  components: {
    PublicReportsView,
    PublicStatsView,
    ReportDialog
  },
  data() {
    return {
      activeTab: 0,
      showReportDialog: false,
      showSuccess: false
    }
  },
  methods: {
    onReportSubmitted() {
      this.showReportDialog = false
      this.showSuccess = true
      this.activeTab = 0 // Switch to reports tab
    }
  }
}
</script>

<style scoped>
.public-portal {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

.v-card {
  transition: transform 0.2s ease-in-out;
}

.v-card:hover {
  transform: translateY(-2px);
}
</style>
