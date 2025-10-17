<template>
  <v-card>
    <v-card-title class="error white--text">
      <v-icon left color="white">mdi-table</v-icon>
      Fraud Alerts
      <v-spacer />
      <span class="caption">{{ pagination.total }} total alerts</span>
    </v-card-title>
    
    <v-data-table
      :headers="headers"
      :items="alerts"
      :loading="loading"
      :server-items-length="pagination.total"
      :options.sync="tableOptions"
      @update:options="handleOptionsUpdate"
      class="elevation-0"
    >
      <template v-slot:item.severity="{ item }">
        <v-chip
          :color="getSeverityColor(item.severity)"
          dark
          small
        >
          <v-icon left small>{{ getSeverityIcon(item.severity) }}</v-icon>
          {{ item.severity | capitalize }}
        </v-chip>
      </template>
      
      <template v-slot:item.type="{ item }">
        <span class="font-weight-medium">
          {{ item.type.replace('_', ' ') | capitalize }}
        </span>
      </template>
      
      <template v-slot:item.boothId="{ item }">
        <div>
          <div class="font-weight-medium">{{ item.boothId?.name || 'Unknown' }}</div>
          <div class="caption grey--text">{{ item.boothId?.boothNumber || '' }}</div>
        </div>
      </template>
      
      <template v-slot:item.status="{ item }">
        <v-chip
          :color="getStatusColor(item.status)"
          dark
          small
        >
          {{ item.status.replace('_', ' ') | capitalize }}
        </v-chip>
      </template>
      
      <template v-slot:item.score="{ item }">
        <div class="d-flex align-center">
          <v-progress-linear
            :value="item.score"
            :color="getScoreColor(item.score)"
            height="8"
            class="mr-2"
            style="min-width: 60px;"
          />
          <span class="caption">{{ item.score }}</span>
        </div>
      </template>
      
      <template v-slot:item.createdAt="{ item }">
        <div>
          <div>{{ formatDate(item.createdAt) }}</div>
          <div class="caption grey--text">{{ formatTime(item.createdAt) }}</div>
        </div>
      </template>
      
      <template v-slot:item.actions="{ item }">
        <v-menu offset-y>
          <template v-slot:activator="{ on, attrs }">
            <v-btn
              icon
              v-bind="attrs"
              v-on="on"
            >
              <v-icon>mdi-dots-vertical</v-icon>
            </v-btn>
          </template>
          
          <v-list dense>
            <v-list-item @click="viewAlert(item)">
              <v-list-item-icon>
                <v-icon>mdi-eye</v-icon>
              </v-list-item-icon>
              <v-list-item-title>View Details</v-list-item-title>
            </v-list-item>
            
            <v-list-item 
              v-if="item.status === 'open'"
              @click="updateAlertStatus(item, 'investigating')"
            >
              <v-list-item-icon>
                <v-icon>mdi-magnify</v-icon>
              </v-list-item-icon>
              <v-list-item-title>Start Investigation</v-list-item-title>
            </v-list-item>
            
            <v-list-item 
              v-if="item.status !== 'resolved'"
              @click="updateAlertStatus(item, 'resolved')"
            >
              <v-list-item-icon>
                <v-icon>mdi-check</v-icon>
              </v-list-item-icon>
              <v-list-item-title>Mark Resolved</v-list-item-title>
            </v-list-item>
            
            <v-list-item 
              v-if="item.status !== 'false_positive'"
              @click="updateAlertStatus(item, 'false_positive')"
            >
              <v-list-item-icon>
                <v-icon>mdi-close</v-icon>
              </v-list-item-icon>
              <v-list-item-title>Mark False Positive</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-menu>
      </template>
      
      <template v-slot:expanded-item="{ headers, item }">
        <td :colspan="headers.length" class="pa-4">
          <AlertDetails :alert="item" />
        </td>
      </template>
    </v-data-table>

     Alert Details Dialog 
    <AlertDetailsDialog
      v-model="detailsDialog"
      :alert="selectedAlert"
      @update-status="handleStatusUpdate"
    />
  </v-card>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import moment from 'moment'
import AlertDetails from './AlertDetails.vue'
import AlertDetailsDialog from './AlertDetailsDialog.vue'

export default {
  name: 'AlertsTable',
  components: {
    AlertDetails,
    AlertDetailsDialog
  },
  data() {
    return {
      detailsDialog: false,
      selectedAlert: null,
      tableOptions: {
        page: 1,
        itemsPerPage: 20,
        sortBy: ['createdAt'],
        sortDesc: [true]
      },
      headers: [
        { text: 'Severity', value: 'severity', sortable: true },
        { text: 'Type', value: 'type', sortable: true },
        { text: 'Booth', value: 'boothId', sortable: false },
        { text: 'Status', value: 'status', sortable: true },
        { text: 'Score', value: 'score', sortable: true },
        { text: 'Created', value: 'createdAt', sortable: true },
        { text: 'Actions', value: 'actions', sortable: false }
      ]
    }
  },
  computed: {
    ...mapGetters('alerts', ['alerts', 'loading', 'pagination'])
  },
  methods: {
    ...mapActions('alerts', ['fetchAlerts', 'updateAlert']),
    
    handleOptionsUpdate(options) {
      const params = {
        page: options.page,
        limit: options.itemsPerPage
      }
      
      if (options.sortBy.length > 0) {
        params.sortBy = options.sortBy[0]
        params.sortDesc = options.sortDesc[0]
      }
      
      this.fetchAlerts(params)
    },
    
    viewAlert(alert) {
      this.selectedAlert = alert
      this.detailsDialog = true
    },
    
    async updateAlertStatus(alert, status) {
      const result = await this.updateAlert({
        id: alert._id,
        updateData: { status }
      })
      
      if (result.success) {
        this.$emit('alert-updated', result.data)
      }
    },
    
    async handleStatusUpdate(alertId, updateData) {
      const result = await this.updateAlert({
        id: alertId,
        updateData
      })
      
      if (result.success) {
        this.detailsDialog = false
        this.$emit('alert-updated', result.data)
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
    
    formatDate(date) {
      return moment(date).format('DD/MM/YYYY')
    },
    
    formatTime(date) {
      return moment(date).format('HH:mm:ss')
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
