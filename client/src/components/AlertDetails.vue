<template>
  <v-card outlined class="ma-2">
    <v-card-text>
      <v-row>
        <v-col cols="12" md="8">
          <h4 class="mb-2">{{ alert.description }}</h4>
          <p class="mb-2">
            <strong>Evidence:</strong>
          </p>
          <v-card outlined class="pa-3">
            <pre class="caption">{{ JSON.stringify(alert.evidence, null, 2) }}</pre>
          </v-card>
        </v-col>
        
        <v-col cols="12" md="4">
          <v-list dense>
            <v-list-item>
              <v-list-item-content>
                <v-list-item-title class="font-weight-bold">Created</v-list-item-title>
                <v-list-item-subtitle>{{ formatDateTime(alert.createdAt) }}</v-list-item-subtitle>
              </v-list-item-content>
            </v-list-item>
            
            <v-list-item v-if="alert.assignedTo">
              <v-list-item-content>
                <v-list-item-title class="font-weight-bold">Assigned To</v-list-item-title>
                <v-list-item-subtitle>{{ alert.assignedTo.name }}</v-list-item-subtitle>
              </v-list-item-content>
            </v-list-item>
            
            <v-list-item v-if="alert.resolvedAt">
              <v-list-item-content>
                <v-list-item-title class="font-weight-bold">Resolved</v-list-item-title>
                <v-list-item-subtitle>{{ formatDateTime(alert.resolvedAt) }}</v-list-item-subtitle>
              </v-list-item-content>
            </v-list-item>
          </v-list>
        </v-col>
      </v-row>
    </v-card-text>
  </v-card>
</template>

<script>
import moment from 'moment'

export default {
  name: 'AlertDetails',
  props: {
    alert: {
      type: Object,
      required: true
    }
  },
  methods: {
    formatDateTime(date) {
      return moment(date).format('DD/MM/YYYY HH:mm:ss')
    }
  }
}
</script>
