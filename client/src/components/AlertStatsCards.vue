<template>
  <v-row>
    <v-col cols="12" sm="6" md="3">
      <StatCard
        title="Open Alerts"
        :value="getStatValue('open')"
        icon="mdi-alert-circle"
        color="error"
      />
    </v-col>
    
    <v-col cols="12" sm="6" md="3">
      <StatCard
        title="Under Investigation"
        :value="getStatValue('investigating')"
        icon="mdi-magnify"
        color="warning"
      />
    </v-col>
    
    <v-col cols="12" sm="6" md="3">
      <StatCard
        title="Resolved"
        :value="getStatValue('resolved')"
        icon="mdi-check-circle"
        color="success"
      />
    </v-col>
    
    <v-col cols="12" sm="6" md="3">
      <StatCard
        title="Critical Alerts"
        :value="getSeverityValue('critical')"
        icon="mdi-alert-octagon"
        color="deep-orange"
      />
    </v-col>
  </v-row>
</template>

<script>
import { mapGetters } from 'vuex'
import StatCard from './StatCard.vue'

export default {
  name: 'AlertStatsCards',
  components: {
    StatCard
  },
  computed: {
    ...mapGetters('alerts', ['alertStats'])
  },
  methods: {
    getStatValue(status) {
      if (!this.alertStats?.byStatus) return 0
      const stat = this.alertStats.byStatus.find(item => item._id === status)
      return stat ? stat.count : 0
    },
    
    getSeverityValue(severity) {
      if (!this.alertStats?.bySeverity) return 0
      const stat = this.alertStats.bySeverity.find(item => item._id === severity)
      return stat ? stat.count : 0
    }
  }
}
</script>
