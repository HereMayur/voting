<template>
  <v-card>
    <v-card-title class="accent white--text">
      <v-icon left color="white">mdi-poll-box</v-icon>
      Booth Status Overview
    </v-card-title>
    
    <v-card-text class="pa-4">
      <div v-if="statusData" style="height: 250px;">
        <canvas ref="statusChart"></canvas>
      </div>
      
      <div v-else class="text-center pa-4">
        <v-progress-circular
          v-if="loading"
          indeterminate
          color="accent"
        />
        <div v-else class="grey--text">
          <v-icon size="48" color="grey">mdi-chart-donut</v-icon>
          <div class="mt-2">No status data available</div>
        </div>
      </div>
    </v-card-text>
  </v-card>
</template>

<script>
import { mapGetters } from 'vuex'
import Chart from 'chart.js/auto'

export default {
  name: 'BoothStatusCard',
  data() {
    return {
      chart: null,
      statusData: null
    }
  },
  computed: {
    ...mapGetters('stats', ['boothTurnout', 'loading'])
  },
  mounted() {
    this.initChart()
  },
  beforeDestroy() {
    if (this.chart) {
      this.chart.destroy()
    }
  },
  watch: {
    boothTurnout: {
      handler() {
        this.updateChart()
      },
      deep: true
    }
  },
  methods: {
    initChart() {
      if (!this.$refs.statusChart || !this.boothTurnout.length) return
      
      const ctx = this.$refs.statusChart.getContext('2d')
      
      // Categorize booths by turnout
      const categories = {
        'High (70%+)': 0,
        'Medium (50-70%)': 0,
        'Low (<50%)': 0
      }
      
      this.boothTurnout.forEach(booth => {
        if (booth.turnoutPercentage >= 70) {
          categories['High (70%+)']++
        } else if (booth.turnoutPercentage >= 50) {
          categories['Medium (50-70%)']++
        } else {
          categories['Low (<50%)']++
        }
      })
      
      this.statusData = {
        labels: Object.keys(categories),
        datasets: [{
          data: Object.values(categories),
          backgroundColor: [
            '#4CAF50', // Green for high
            '#FF9800', // Orange for medium
            '#F44336'  // Red for low
          ],
          borderWidth: 0
        }]
      }
      
      this.chart = new Chart(ctx, {
        type: 'doughnut',
        data: this.statusData,
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom'
            }
          }
        }
      })
    },
    
    updateChart() {
      if (!this.chart || !this.boothTurnout.length) return
      
      // Recalculate categories
      const categories = {
        'High (70%+)': 0,
        'Medium (50-70%)': 0,
        'Low (<50%)': 0
      }
      
      this.boothTurnout.forEach(booth => {
        if (booth.turnoutPercentage >= 70) {
          categories['High (70%+)']++
        } else if (booth.turnoutPercentage >= 50) {
          categories['Medium (50-70%)']++
        } else {
          categories['Low (<50%)']++
        }
      })
      
      this.chart.data.datasets[0].data = Object.values(categories)
      this.chart.update()
    }
  }
}
</script>
