<template>
  <v-card>
    <v-card-title class="primary white--text">
      <v-icon left color="white">mdi-chart-line</v-icon>
      Hourly Turnout Trend
      <v-spacer />
      <v-btn
        icon
        color="white"
        @click="refreshChart"
        :loading="loading"
      >
        <v-icon>mdi-refresh</v-icon>
      </v-btn>
    </v-card-title>
    
    <v-card-text class="pa-4">
      <div v-if="chartData" style="height: 300px;">
        <canvas ref="chartCanvas"></canvas>
      </div>
      
      <div v-else class="text-center pa-8">
        <v-progress-circular
          v-if="loading"
          indeterminate
          color="primary"
        />
        <div v-else class="grey--text">
          <v-icon size="48" color="grey">mdi-chart-line-variant</v-icon>
          <div class="mt-2">No turnout data available</div>
        </div>
      </div>
    </v-card-text>
  </v-card>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import Chart from 'chart.js/auto'

export default {
  name: 'TurnoutChart',
  data() {
    return {
      chart: null,
      chartData: null
    }
  },
  computed: {
    ...mapGetters('stats', ['hourlyTurnout', 'loading'])
  },
  async mounted() {
    await this.fetchHourlyTurnout()
    this.initChart()
  },
  beforeDestroy() {
    if (this.chart) {
      this.chart.destroy()
    }
  },
  watch: {
    hourlyTurnout: {
      handler() {
        this.updateChart()
      },
      deep: true
    }
  },
  methods: {
    ...mapActions('stats', ['fetchHourlyTurnout']),
    
    async refreshChart() {
      await this.fetchHourlyTurnout()
    },
    
    initChart() {
      if (!this.$refs.chartCanvas || !this.hourlyTurnout.length) return
      
      const ctx = this.$refs.chartCanvas.getContext('2d')
      
      this.chartData = {
        labels: this.hourlyTurnout.map(item => `${item.hour}:00`),
        datasets: [{
          label: 'Votes per Hour',
          data: this.hourlyTurnout.map(item => item.count),
          borderColor: '#1976D2',
          backgroundColor: 'rgba(25, 118, 210, 0.1)',
          borderWidth: 2,
          fill: true,
          tension: 0.4
        }]
      }
      
      this.chart = new Chart(ctx, {
        type: 'line',
        data: this.chartData,
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                precision: 0
              }
            },
            x: {
              grid: {
                display: false
              }
            }
          }
        }
      })
    },
    
    updateChart() {
      if (!this.chart || !this.hourlyTurnout.length) return
      
      this.chart.data.labels = this.hourlyTurnout.map(item => `${item.hour}:00`)
      this.chart.data.datasets[0].data = this.hourlyTurnout.map(item => item.count)
      this.chart.update()
    }
  }
}
</script>
