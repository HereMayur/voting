<template>
  <v-card>
    <v-card-title class="error white--text">
      <v-icon left color="white">mdi-alert</v-icon>
      Recent Fraud Alerts
      <v-spacer />
      <v-chip dark small>
        {{ recentAlerts.length }}
      </v-chip>
    </v-card-title>
    
    <v-card-text class="pa-0" style="max-height: 400px; overflow-y: auto;">
      <v-list v-if="recentAlerts.length > 0" dense>
        <template v-for="(alert, index) in recentAlerts">
          <v-list-item :key="alert._id">
            <v-list-item-icon>
              <v-icon :color="getSeverityColor(alert.severity)">
                {{ getSeverityIcon(alert.severity) }}
              </v-icon>
            </v-list-item-icon>
            
            <v-list-item-content>
              <v-list-item-title class="font-weight-medium">
                {{ alert.type.replace('_', ' ') | capitalize }}
              </v-list-item-title>
              <v-list-item-subtitle>
                {{ alert.boothId?.name || 'Unknown Booth' }}
              </v-list-item-subtitle>
              <v-list-item-subtitle class="caption">
                {{ formatTime(alert.createdAt) }}
              </v-list-item-subtitle>
            </v-list-item-content>
            
            <v-list-item-action>
              <v-chip
                :color="getSeverityColor(alert.severity)"
                dark
                x-small
              >
                {{ alert.severity }}
              </v-chip>
            </v-list-item-action>
          </v-list-item>
          
          <v-divider v-if="index < recentAlerts.length - 1" :key="`divider-${index}`" />
        </template>
      </v-list>
      
      <div v-else class="text-center pa-8">
        <v-icon size="48" color="success">mdi-shield-check</v-icon>
        <div class="mt-2 success--text font-weight-medium">No Recent Alerts</div>
        <div class="caption grey--text">System is running smoothly</div>
      </div>
    </v-card-text>
    
    <v-card-actions v-if="recentAlerts.length > 0">
      <v-spacer />
      <v-btn
        text
        color="error"
        @click="$router.push('/alerts')"
      >
        View All Alerts
        <v-icon right>mdi-arrow-right</v-icon>
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<script>
import { mapGetters } from 'vuex'
import moment from 'moment'

export default {
  name: 'RecentAlertsCard',
  computed: {
    ...mapGetters('stats', ['recentAlerts'])
  },
  methods: {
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
    
    formatTime(date) {
      return moment(date).fromNow()
    }
  },
  filters: {
    capitalize(value) {
      if (!value) return ''
      return value.split(' ').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
      ).join(' ')
    }
  }
}
</script>
