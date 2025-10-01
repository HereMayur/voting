<template>
  <v-card outlined>
    <v-card-title class="subtitle-1">
      <v-icon left>mdi-filter</v-icon>
      Filter Alerts
    </v-card-title>
    
    <v-card-text>
      <v-row>
        <v-col cols="12" md="3">
          <v-select
            v-model="filters.status"
            :items="statusOptions"
            label="Status"
            clearable
            outlined
            dense
            @change="applyFilters"
          />
        </v-col>
        
        <v-col cols="12" md="3">
          <v-select
            v-model="filters.severity"
            :items="severityOptions"
            label="Severity"
            clearable
            outlined
            dense
            @change="applyFilters"
          />
        </v-col>
        
        <v-col cols="12" md="3">
          <v-select
            v-model="filters.type"
            :items="typeOptions"
            label="Alert Type"
            clearable
            outlined
            dense
            @change="applyFilters"
          />
        </v-col>
        
        <v-col cols="12" md="3">
          <v-text-field
            v-model="filters.search"
            label="Search..."
            prepend-inner-icon="mdi-magnify"
            clearable
            outlined
            dense
            @input="debounceSearch"
          />
        </v-col>
      </v-row>
      
      <v-row>
        <v-col cols="12">
          <v-btn
            color="primary"
            @click="applyFilters"
          >
            <v-icon left>mdi-filter</v-icon>
            Apply Filters
          </v-btn>
          
          <v-btn
            text
            @click="clearFilters"
          >
            <v-icon left>mdi-filter-off</v-icon>
            Clear All
          </v-btn>
        </v-col>
      </v-row>
    </v-card-text>
  </v-card>
</template>

<script>
export default {
  name: 'AlertFilters',
  data() {
    return {
      filters: {
        status: null,
        severity: null,
        type: null,
        search: ''
      },
      searchTimeout: null,
      statusOptions: [
        { text: 'Open', value: 'open' },
        { text: 'Investigating', value: 'investigating' },
        { text: 'Resolved', value: 'resolved' },
        { text: 'False Positive', value: 'false_positive' }
      ],
      severityOptions: [
        { text: 'Critical', value: 'critical' },
        { text: 'High', value: 'high' },
        { text: 'Medium', value: 'medium' },
        { text: 'Low', value: 'low' }
      ],
      typeOptions: [
        { text: 'Duplicate Vote', value: 'duplicate_vote' },
        { text: 'Unusual Turnout', value: 'unusual_turnout' },
        { text: 'Device Misuse', value: 'device_misuse' },
        { text: 'Biometric Mismatch', value: 'biometric_mismatch' },
        { text: 'Time Anomaly', value: 'time_anomaly' }
      ]
    }
  },
  methods: {
    applyFilters() {
      const activeFilters = {}
      
      Object.keys(this.filters).forEach(key => {
        if (this.filters[key]) {
          activeFilters[key] = this.filters[key]
        }
      })
      
      this.$emit('filter-changed', activeFilters)
    },
    
    clearFilters() {
      this.filters = {
        status: null,
        severity: null,
        type: null,
        search: ''
      }
      this.applyFilters()
    },
    
    debounceSearch() {
      if (this.searchTimeout) {
        clearTimeout(this.searchTimeout)
      }
      
      this.searchTimeout = setTimeout(() => {
        this.applyFilters()
      }, 500)
    }
  }
}
</script>
