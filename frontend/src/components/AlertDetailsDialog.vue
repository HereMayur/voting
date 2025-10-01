<template>
  <v-dialog
    :value="value"
    @input="$emit('input', $event)"
    max-width="800px"
    scrollable
  >
    <v-card v-if="alert">
      <v-card-title :class="getSeverityColor(alert.severity) + ' white--text'">
        <v-icon left color="white">{{ getSeverityIcon(alert.severity) }}</v-icon>
        {{ alert.type.replace('_', ' ') | capitalize }} Alert
        <v-spacer />
        <v-btn
          icon
          dark
          @click="$emit('input', false)"
        >
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </v-card-title>
      
      <v-card-text class="pa-6">
         Alert Information 
        <v-row>
          <v-col cols="12" md="6">
            <v-list dense>
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="primary">mdi-alert</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title class="font-weight-bold">Alert Type</v-list-item-title>
                  <v-list-item-subtitle>{{ alert.type.replace('_', ' ') | capitalize }}</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>

              <v-list-item>
                <v-list-item-icon>
                  <v-icon :color="getSeverityColor(alert.severity)">{{ getSeverityIcon(alert.severity) }}</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title class="font-weight-bold">Severity</v-list-item-title>
                  <v-chip :color="getSeverityColor(alert.severity)" dark small>
                    {{ alert.severity | capitalize }}
                  </v-chip>
                </v-list-item-content>
              </v-list-item>

              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="primary">mdi-percent</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title class="font-weight-bold">Fraud Score</v-list-item-title>
                  <v-progress-linear
                    :value="alert.score"
                    :color="getScoreColor(alert.score)"
                    height="20"
                    class="mt-2"
                  >
                    <strong>{{ alert.score }}/100</strong>
                  </v-progress-linear>
                </v-list-item-content>
              </v-list-item>
            </v-list>
          </v-col>

          <v-col cols="12" md="6">
            <v-list dense>
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="primary">mdi-map-marker</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title class="font-weight-bold">Polling Booth</v-list-item-title>
                  <v-list-item-subtitle>{{ alert.boothId?.name || 'Unknown' }}</v-list-item-subtitle>
                  <v-list-item-subtitle class="caption">{{ alert.boothId?.boothNumber || '' }}</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>

              <v-list-item>
                <v-list-item-icon>
                  <v-icon :color="getStatusColor(alert.status)">mdi-flag</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title class="font-weight-bold">Status</v-list-item-title>
                  <v-chip :color="getStatusColor(alert.status)" dark small>
                    {{ alert.status.replace('_', ' ') | capitalize }}
                  </v-chip>
                </v-list-item-content>
              </v-list-item>

              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="primary">mdi-clock</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title class="font-weight-bold">Created</v-list-item-title>
                  <v-list-item-subtitle>{{ formatDateTime(alert.createdAt) }}</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
            </v-list>
          </v-col>
        </v-row>

         Description 
        <v-divider class="my-4" />
        <h4 class="mb-3">Description</h4>
        <p>{{ alert.description }}</p>

         Evidence 
        <v-divider class="my-4" />
        <h4 class="mb-3">Evidence</h4>
        <v-card outlined>
          <v-card-text>
            <pre class="caption">{{ JSON.stringify(alert.evidence, null, 2) }}</pre>
          </v-card-text>
        </v-card>

         Resolution (if resolved) 
        <div v-if="alert.resolution">
          <v-divider class="my-4" />
          <h4 class="mb-3">Resolution</h4>
          <p>{{ alert.resolution }}</p>
          <p class="caption grey--text">
            Resolved on {{ formatDateTime(alert.resolvedAt) }}
          </p>
        </div>

         Update Status Form 
        <v-divider class="my-4" />
        <h4 class="mb-3">Update Alert</h4>
        <v-form ref="updateForm" @submit.prevent="updateStatus">
          <v-row>
            <v-col cols="12" md="6">
              <v-select
                v-model="updateData.status"
                :items="statusOptions"
                label="Status"
                outlined
                dense
              />
            </v-col>
            
            <v-col cols="12" md="6">
              <v-text-field
                v-model="updateData.assignedTo"
                label="Assign To (User ID)"
                outlined
                dense
              />
            </v-col>
          </v-row>
          
          <v-textarea
            v-model="updateData.resolution"
            label="Resolution Notes"
            rows="3"
            outlined
          />
          
          <v-btn
            type="submit"
            color="primary"
            :loading="updating"
          >
            <v-icon left>mdi-content-save</v-icon>
            Update Alert
          </v-btn>
        </v-form>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script>
import moment from 'moment'

export default {
  name: 'AlertDetailsDialog',
  props: {
    value: Boolean,
    alert: Object
  },
  data() {
    return {
      updating: false,
      updateData: {
        status: '',
        assignedTo: '',
        resolution: ''
      },
      statusOptions: [
        { text: 'Open', value: 'open' },
        { text: 'Investigating', value: 'investigating' },
        { text: 'Resolved', value: 'resolved' },
        { text: 'False Positive', value: 'false_positive' }
      ]
    }
  },
  watch: {
    alert: {
      handler(newAlert) {
        if (newAlert) {
          this.updateData = {
            status: newAlert.status,
            assignedTo: newAlert.assignedTo?._id || '',
            resolution: newAlert.resolution || ''
          }
        }
      },
      immediate: true
    }
  },
  methods: {
    async updateStatus() {
      this.updating = true
      
      try {
        this.$emit('update-status', this.alert._id, this.updateData)
      } finally {
        this.updating = false
      }
    },
    
    getSeverityColor(severity) {
      switch (severity) {
        case 'critical': return 'error'
        case 'high': return 'deep-orange'
        case 'medium': return 'warning'
        case 'low': return 'info'
        default: return 'grey'
      }
    },
    
    getSeverityIcon(severity) {
      switch (severity) {
        case 'critical': return 'mdi-alert-octagon'
        case 'high': return 'mdi-alert'
        case 'medium': return 'mdi-alert-circle'
        case 'low': return 'mdi-information'
        default: return 'mdi-help-circle'
      }
    },
    
    getStatusColor(status) {
      switch (status) {
        case 'open': return 'error'
        case 'investigating': return 'warning'
        case 'resolved': return 'success'
        case 'false_positive': return 'grey'
        default: return 'info'
      }
    },
    
    getScoreColor(score) {
      if (score >= 80) return 'error'
      if (score >= 60) return 'warning'
      return 'info'
    },
    
    formatDateTime(date) {
      return moment(date).format('DD/MM/YYYY HH:mm:ss')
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
