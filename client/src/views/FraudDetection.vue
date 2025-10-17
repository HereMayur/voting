<template>
  <v-container fluid>
    <!-- Header -->
    <v-row>
      <v-col cols="12">
        <v-card color="error" dark class="mb-4">
          <v-card-text class="pa-6">
            <v-row align="center">
              <v-col>
                <h2 class="display-1 font-weight-light">
                  Fraud Detection Engine
                </h2>
                <p class="subtitle-1 mb-0">
                  Real-time monitoring and AI-powered fraud detection
                </p>
              </v-col>
              <v-col cols="auto">
                <v-icon size="64">mdi-shield-alert</v-icon>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Fraud Statistics -->
    <v-row>
      <v-col cols="12" sm="6" md="3">
        <v-card color="error" dark>
          <v-card-text class="pa-4">
            <v-row align="center">
              <v-col>
                <div class="subtitle-2 mb-1">Active Alerts</div>
                <div class="display-1 font-weight-bold">{{ fraudStats.activeAlerts }}</div>
              </v-col>
              <v-col cols="auto">
                <v-icon size="40">mdi-alert</v-icon>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
      
      <v-col cols="12" sm="6" md="3">
        <v-card color="warning" dark>
          <v-card-text class="pa-4">
            <v-row align="center">
              <v-col>
                <div class="subtitle-2 mb-1">Suspicious Events</div>
                <div class="display-1 font-weight-bold">{{ fraudStats.suspiciousEvents }}</div>
              </v-col>
              <v-col cols="auto">
                <v-icon size="40">mdi-eye</v-icon>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
      
      <v-col cols="12" sm="6" md="3">
        <v-card color="info" dark>
          <v-card-text class="pa-4">
            <v-row align="center">
              <v-col>
                <div class="subtitle-2 mb-1">ML Anomalies</div>
                <div class="display-1 font-weight-bold">{{ fraudStats.mlAnomalies }}</div>
              </v-col>
              <v-col cols="auto">
                <v-icon size="40">mdi-brain</v-icon>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
      
      <v-col cols="12" sm="6" md="3">
        <v-card color="success" dark>
          <v-card-text class="pa-4">
            <v-row align="center">
              <v-col>
                <div class="subtitle-2 mb-1">Resolved</div>
                <div class="display-1 font-weight-bold">{{ fraudStats.resolved }}</div>
              </v-col>
              <v-col cols="auto">
                <v-icon size="40">mdi-check-circle</v-icon>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Fraud Detection Rules -->
    <v-row class="mt-4">
      <v-col cols="12" md="6">
        <v-card>
          <v-card-title>
            <v-icon left color="primary">mdi-shield-check</v-icon>
            Rule-Based Detection
          </v-card-title>
          <v-card-text>
            <v-list>
              <v-list-item>
                <v-list-item-icon>
                  <v-icon :color="rulesStatus.duplicateVoting ? 'error' : 'success'">
                    {{ rulesStatus.duplicateVoting ? 'mdi-alert' : 'mdi-check' }}
                  </v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Duplicate Voting</v-list-item-title>
                  <v-list-item-subtitle>
                    {{ rulesStatus.duplicateVoting ? 'Alert: Same EPIC voted multiple times' : 'No duplicates detected' }}
                  </v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
              
              <v-list-item>
                <v-list-item-icon>
                  <v-icon :color="rulesStatus.turnoutSpike ? 'error' : 'success'">
                    {{ rulesStatus.turnoutSpike ? 'mdi-alert' : 'mdi-check' }}
                  </v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Turnout Spike</v-list-item-title>
                  <v-list-item-subtitle>
                    {{ rulesStatus.turnoutSpike ? 'Alert: Turnout > 5σ from baseline' : 'Turnout within normal range' }}
                  </v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
              
              <v-list-item>
                <v-list-item-icon>
                  <v-icon :color="rulesStatus.lowBiometricScore ? 'error' : 'success'">
                    {{ rulesStatus.lowBiometricScore ? 'mdi-alert' : 'mdi-check' }}
                  </v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Low Biometric Scores</v-list-item-title>
                  <v-list-item-subtitle>
                    {{ rulesStatus.lowBiometricScore ? 'Alert: Unusually low scores marked OK' : 'Biometric scores normal' }}
                  </v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
            </v-list>
          </v-card-text>
        </v-card>
      </v-col>
      
      <v-col cols="12" md="6">
        <v-card>
          <v-card-title>
            <v-icon left color="secondary">mdi-brain</v-icon>
            ML-Based Detection
          </v-card-title>
          <v-card-text>
            <v-list>
              <v-list-item>
                <v-list-item-icon>
                  <v-icon :color="mlStatus.isolationForest ? 'error' : 'success'">
                    {{ mlStatus.isolationForest ? 'mdi-alert' : 'mdi-check' }}
                  </v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Isolation Forest</v-list-item-title>
                  <v-list-item-subtitle>
                    {{ mlStatus.isolationForest ? 'Anomaly: Identical fingerprints detected' : 'No fingerprint anomalies' }}
                  </v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
              
              <v-list-item>
                <v-list-item-icon>
                  <v-icon :color="mlStatus.clustering ? 'error' : 'success'">
                    {{ mlStatus.clustering ? 'mdi-alert' : 'mdi-check' }}
                  </v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Geographic Clustering</v-list-item-title>
                  <v-list-item-subtitle>
                    {{ mlStatus.clustering ? 'Anomaly: Abnormal complaint clusters' : 'Geographic patterns normal' }}
                  </v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
              
              <v-list-item>
                <v-list-item-icon>
                  <v-icon :color="mlStatus.autoencoder ? 'error' : 'success'">
                    {{ mlStatus.autoencoder ? 'mdi-alert' : 'mdi-check' }}
                  </v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Autoencoder</v-list-item-title>
                  <v-list-item-subtitle>
                    {{ mlStatus.autoencoder ? 'Anomaly: Unusual voting patterns' : 'Voting patterns normal' }}
                  </v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
            </v-list>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Recent Fraud Alerts -->
    <v-row class="mt-4">
      <v-col cols="12">
        <v-card>
          <v-card-title>
            <v-icon left color="error">mdi-alert-circle</v-icon>
            Recent Fraud Alerts
          </v-card-title>
          <v-card-text>
            <v-data-table
              :headers="alertHeaders"
              :items="fraudAlerts"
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
              
              <template v-slot:item.confidence="{ item }">
                <v-progress-linear
                  :value="item.confidence"
                  :color="getConfidenceColor(item.confidence)"
                  height="20"
                  rounded
                >
                  <template v-slot:default="{ value }">
                    <strong>{{ Math.ceil(value) }}%</strong>
                  </template>
                </v-progress-linear>
              </template>
              
              <template v-slot:item.actions="{ item }">
                <v-btn
                  small
                  color="primary"
                  @click="investigateAlert(item)"
                >
                  Investigate
                </v-btn>
              </template>
            </v-data-table>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Investigation Dialog -->
    <v-dialog v-model="investigationDialog" max-width="800">
      <v-card>
        <v-card-title>
          <v-icon left color="primary">mdi-magnify</v-icon>
          Fraud Investigation
        </v-card-title>
        
        <v-card-text v-if="selectedAlert">
          <v-row>
            <v-col cols="12" md="6">
              <h3>Alert Details</h3>
              <v-list dense>
                <v-list-item>
                  <v-list-item-title>Type:</v-list-item-title>
                  <v-list-item-subtitle>{{ selectedAlert.type }}</v-list-item-subtitle>
                </v-list-item>
                <v-list-item>
                  <v-list-item-title>Severity:</v-list-item-title>
                  <v-list-item-subtitle>{{ selectedAlert.severity }}</v-list-item-subtitle>
                </v-list-item>
                <v-list-item>
                  <v-list-item-title>Confidence:</v-list-item-title>
                  <v-list-item-subtitle>{{ selectedAlert.confidence }}%</v-list-item-subtitle>
                </v-list-item>
                <v-list-item>
                  <v-list-item-title>Timestamp:</v-list-item-title>
                  <v-list-item-subtitle>{{ selectedAlert.timestamp }}</v-list-item-subtitle>
                </v-list-item>
              </v-list>
            </v-col>
            
            <v-col cols="12" md="6">
              <h3>Evidence</h3>
              <v-list dense>
                <v-list-item v-for="evidence in selectedAlert.evidence" :key="evidence.type">
                  <v-list-item-icon>
                    <v-icon color="primary">{{ getEvidenceIcon(evidence.type) }}</v-icon>
                  </v-list-item-icon>
                  <v-list-item-content>
                    <v-list-item-title>{{ evidence.type }}</v-list-item-title>
                    <v-list-item-subtitle>{{ evidence.description }}</v-list-item-subtitle>
                  </v-list-item-content>
                </v-list-item>
              </v-list>
            </v-col>
          </v-row>
          
          <v-divider class="my-4"></v-divider>
          
          <h3>Actions</h3>
          <v-row>
            <v-col cols="12" md="4">
              <v-btn color="success" block @click="resolveAlert">
                <v-icon left>mdi-check</v-icon>
                Resolve Alert
              </v-btn>
            </v-col>
            <v-col cols="12" md="4">
              <v-btn color="warning" block @click="escalateAlert">
                <v-icon left>mdi-arrow-up</v-icon>
                Escalate
              </v-btn>
            </v-col>
            <v-col cols="12" md="4">
              <v-btn color="error" block @click="dismissAlert">
                <v-icon left>mdi-close</v-icon>
                Dismiss
              </v-btn>
            </v-col>
          </v-row>
        </v-card-text>
        
        <v-card-actions>
          <v-spacer />
          <v-btn color="primary" @click="investigationDialog = false">
            Close
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script>
export default {
  name: 'FraudDetection',
  data() {
    return {
      loading: false,
      investigationDialog: false,
      selectedAlert: null,
      fraudStats: {
        activeAlerts: 3,
        suspiciousEvents: 12,
        mlAnomalies: 5,
        resolved: 28
      },
      rulesStatus: {
        duplicateVoting: true,
        turnoutSpike: false,
        lowBiometricScore: true
      },
      mlStatus: {
        isolationForest: true,
        clustering: false,
        autoencoder: true
      },
      alertHeaders: [
        { text: 'Type', value: 'type' },
        { text: 'Severity', value: 'severity' },
        { text: 'Confidence', value: 'confidence' },
        { text: 'Timestamp', value: 'timestamp' },
        { text: 'Actions', value: 'actions', sortable: false }
      ],
      fraudAlerts: [
        {
          id: 1,
          type: 'Duplicate Voting',
          severity: 'High',
          confidence: 95,
          timestamp: '2025-09-28T17:21:00Z',
          evidence: [
            { type: 'EPIC', description: 'MH1234567 voted at 2 booths' },
            { type: 'Biometric', description: 'Same fingerprint used' },
            { type: 'Location', description: 'Booths 45km apart' }
          ]
        },
        {
          id: 2,
          type: 'Low Biometric Score',
          severity: 'Medium',
          confidence: 78,
          timestamp: '2025-09-28T17:15:00Z',
          evidence: [
            { type: 'Score', description: 'Match score: 0.65 (threshold: 0.8)' },
            { type: 'Officer', description: 'Officer marked as OK anyway' }
          ]
        },
        {
          id: 3,
          type: 'ML Anomaly',
          severity: 'High',
          confidence: 92,
          timestamp: '2025-09-28T17:10:00Z',
          evidence: [
            { type: 'Pattern', description: 'Identical fingerprint for 3 different EPICs' },
            { type: 'Location', description: 'Same booth within 10 minutes' }
          ]
        }
      ]
    }
  },
  methods: {
    getSeverityColor(severity) {
      const colors = {
        'High': 'error',
        'Medium': 'warning',
        'Low': 'info'
      }
      return colors[severity] || 'grey'
    },
    
    getConfidenceColor(confidence) {
      if (confidence >= 90) return 'error'
      if (confidence >= 70) return 'warning'
      return 'success'
    },
    
    getEvidenceIcon(type) {
      const icons = {
        'EPIC': 'mdi-card-account-details',
        'Biometric': 'mdi-fingerprint',
        'Location': 'mdi-map-marker',
        'Score': 'mdi-chart-line',
        'Officer': 'mdi-account',
        'Pattern': 'mdi-brain'
      }
      return icons[type] || 'mdi-information'
    },
    
    investigateAlert(alert) {
      this.selectedAlert = alert
      this.investigationDialog = true
    },
    
    resolveAlert() {
      this.$store.dispatch('showSuccess', 'Alert resolved successfully')
      this.investigationDialog = false
    },
    
    escalateAlert() {
      this.$store.dispatch('showInfo', 'Alert escalated to higher authority')
      this.investigationDialog = false
    },
    
    dismissAlert() {
      this.$store.dispatch('showWarning', 'Alert dismissed')
      this.investigationDialog = false
    }
  }
}
</script>

<style scoped>
.v-card {
  transition: transform 0.2s ease-in-out;
}

.v-card:hover {
  transform: translateY(-2px);
}
</style>
