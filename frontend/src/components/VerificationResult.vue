<template>
  <v-card outlined>
    <v-card-title :class="resultClass">
      <v-icon left color="white">{{ resultIcon }}</v-icon>
      Verification {{ result.result | capitalize }}
    </v-card-title>
    
    <v-card-text class="pa-6">
      <v-row>
        <v-col cols="12" md="6">
          <v-list dense>
            <v-list-item>
              <v-list-item-icon>
                <v-icon color="primary">mdi-card-account-details</v-icon>
              </v-list-item-icon>
              <v-list-item-content>
                <v-list-item-title class="font-weight-bold">EPIC Number</v-list-item-title>
                <v-list-item-subtitle class="text-h6">{{ result.voter.epic }}</v-list-item-subtitle>
              </v-list-item-content>
            </v-list-item>

            <v-list-item>
              <v-list-item-icon>
                <v-icon color="primary">mdi-account</v-icon>
              </v-list-item-icon>
              <v-list-item-content>
                <v-list-item-title class="font-weight-bold">Voter Name</v-list-item-title>
                <v-list-item-subtitle class="text-h6">{{ result.voter.name }}</v-list-item-subtitle>
              </v-list-item-content>
            </v-list-item>
          </v-list>
        </v-col>

        <v-col cols="12" md="6">
          <v-list dense>
            <v-list-item>
              <v-list-item-icon>
                <v-icon color="primary">mdi-percent</v-icon>
              </v-list-item-icon>
              <v-list-item-content>
                <v-list-item-title class="font-weight-bold">Match Score</v-list-item-title>
                <v-list-item-subtitle>
                  <v-progress-linear
                    :value="result.matchScore"
                    :color="scoreColor"
                    height="20"
                    class="mt-2"
                  >
                    <strong>{{ result.matchScore }}%</strong>
                  </v-progress-linear>
                </v-list-item-subtitle>
              </v-list-item-content>
            </v-list-item>

            <v-list-item>
              <v-list-item-icon>
                <v-icon :color="resultIconColor">{{ resultIcon }}</v-icon>
              </v-list-item-icon>
              <v-list-item-content>
                <v-list-item-title class="font-weight-bold">Final Result</v-list-item-title>
                <v-chip :color="resultColor" dark>
                  {{ result.result | capitalize }}
                </v-chip>
              </v-list-item-content>
            </v-list-item>
          </v-list>
        </v-col>
      </v-row>

       Result Message 
      <v-alert
        :type="alertType"
        prominent
        class="mt-4"
      >
        <v-row align="center">
          <v-col class="grow">
            <div class="title">{{ resultMessage.title }}</div>
            <div>{{ resultMessage.description }}</div>
          </v-col>
          <v-col class="shrink">
            <v-icon size="48">{{ resultMessage.icon }}</v-icon>
          </v-col>
        </v-row>
      </v-alert>

       Next Steps 
      <div class="mt-6">
        <h4 class="mb-3">Next Steps</h4>
        <v-list dense>
          <v-list-item v-for="step in nextSteps" :key="step.text">
            <v-list-item-icon>
              <v-icon :color="step.color">{{ step.icon }}</v-icon>
            </v-list-item-icon>
            <v-list-item-content>
              <v-list-item-title>{{ step.text }}</v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </v-list>
      </div>

       Action Buttons 
      <v-row class="mt-6">
        <v-col cols="12">
          <v-btn
            color="primary"
            large
            @click="$emit('new-verification')"
          >
            <v-icon left>mdi-plus</v-icon>
            Verify Another Voter
          </v-btn>
        </v-col>
      </v-row>
    </v-card-text>
  </v-card>
</template>

<script>
export default {
  name: 'VerificationResult',
  props: {
    result: {
      type: Object,
      required: true
    }
  },
  computed: {
    resultClass() {
      return `${this.resultColor} white--text`
    },
    
    resultColor() {
      switch (this.result.result) {
        case 'verified': return 'success'
        case 'suspicious': return 'warning'
        case 'rejected': return 'error'
        default: return 'grey'
      }
    },
    
    resultIcon() {
      switch (this.result.result) {
        case 'verified': return 'mdi-check-circle'
        case 'suspicious': return 'mdi-alert-circle'
        case 'rejected': return 'mdi-close-circle'
        default: return 'mdi-help-circle'
      }
    },
    
    resultIconColor() {
      return this.resultColor
    },
    
    scoreColor() {
      if (this.result.matchScore >= 80) return 'success'
      if (this.result.matchScore >= 60) return 'warning'
      return 'error'
    },
    
    alertType() {
      switch (this.result.result) {
        case 'verified': return 'success'
        case 'suspicious': return 'warning'
        case 'rejected': return 'error'
        default: return 'info'
      }
    },
    
    resultMessage() {
      switch (this.result.result) {
        case 'verified':
          return {
            title: 'Verification Successful',
            description: 'The voter has been successfully verified and can proceed to vote.',
            icon: 'mdi-check-circle'
          }
        case 'suspicious':
          return {
            title: 'Verification Suspicious',
            description: 'The biometric match is questionable. Manual review may be required.',
            icon: 'mdi-alert-triangle'
          }
        case 'rejected':
          return {
            title: 'Verification Failed',
            description: 'The biometric verification failed. The voter cannot proceed to vote.',
            icon: 'mdi-close-circle'
          }
        default:
          return {
            title: 'Unknown Result',
            description: 'An unexpected result occurred.',
            icon: 'mdi-help-circle'
          }
      }
    },
    
    nextSteps() {
      switch (this.result.result) {
        case 'verified':
          return [
            { text: 'Direct voter to voting booth', icon: 'mdi-arrow-right', color: 'success' },
            { text: 'Record has been updated automatically', icon: 'mdi-database', color: 'info' }
          ]
        case 'suspicious':
          return [
            { text: 'Alert has been generated for review', icon: 'mdi-alert', color: 'warning' },
            { text: 'Consider manual verification', icon: 'mdi-account-search', color: 'warning' },
            { text: 'Contact supervisor if needed', icon: 'mdi-phone', color: 'info' }
          ]
        case 'rejected':
          return [
            { text: 'Voter cannot proceed to vote', icon: 'mdi-block-helper', color: 'error' },
            { text: 'Incident has been logged', icon: 'mdi-file-document', color: 'info' },
            { text: 'Consider alternative verification', icon: 'mdi-refresh', color: 'warning' }
          ]
        default:
          return []
      }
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
