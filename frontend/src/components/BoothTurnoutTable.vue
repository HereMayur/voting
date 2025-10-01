<template>
  <v-card>
    <v-card-title class="secondary white--text">
      <v-icon left color="white">mdi-table</v-icon>
      Booth-wise Turnout
      <v-spacer />
      <v-text-field
        v-model="search"
        append-icon="mdi-magnify"
        label="Search booths..."
        single-line
        hide-details
        dark
        class="mt-0 pt-0"
        style="max-width: 300px;"
      />
    </v-card-title>
    
    <v-data-table
      :headers="headers"
      :items="boothTurnout"
      :search="search"
      :loading="loading"
      class="elevation-0"
      :items-per-page="10"
    >
      <template v-slot:item.turnoutPercentage="{ item }">
        <div class="d-flex align-center">
          <v-progress-linear
            :value="item.turnoutPercentage"
            :color="getTurnoutColor(item.turnoutPercentage)"
            height="8"
            class="mr-2"
            style="min-width: 80px;"
          />
          <span class="caption">{{ item.turnoutPercentage.toFixed(1) }}%</span>
        </div>
      </template>
      
      <template v-slot:item.status="{ item }">
        <v-chip
          :color="getStatusColor(item.turnoutPercentage)"
          dark
          small
        >
          {{ getStatusText(item.turnoutPercentage) }}
        </v-chip>
      </template>
      
      <template v-slot:no-data>
        <div class="text-center pa-4">
          <v-icon size="48" color="grey">mdi-table-off</v-icon>
          <div class="mt-2 grey--text">No booth data available</div>
        </div>
      </template>
    </v-data-table>
  </v-card>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'BoothTurnoutTable',
  data() {
    return {
      search: '',
      headers: [
        { text: 'Booth Name', value: 'boothName', sortable: true },
        { text: 'Booth #', value: 'boothNumber', sortable: true },
        { text: 'Total Voters', value: 'totalVoters', sortable: true },
        { text: 'Voted', value: 'votedCount', sortable: true },
        { text: 'Turnout', value: 'turnoutPercentage', sortable: true },
        { text: 'Status', value: 'status', sortable: false }
      ]
    }
  },
  computed: {
    ...mapGetters('stats', ['boothTurnout', 'loading'])
  },
  methods: {
    getTurnoutColor(percentage) {
      if (percentage >= 70) return 'success'
      if (percentage >= 50) return 'warning'
      return 'error'
    },
    
    getStatusColor(percentage) {
      if (percentage >= 70) return 'success'
      if (percentage >= 50) return 'warning'
      return 'error'
    },
    
    getStatusText(percentage) {
      if (percentage >= 70) return 'Good'
      if (percentage >= 50) return 'Average'
      return 'Low'
    }
  }
}
</script>
