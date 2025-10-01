<template>
  <v-container fluid class="pa-0">
    <v-card elevation="2" class="mt-4">
      <v-card-title>
        <v-icon left color="success">mdi-poll</v-icon>
        Public Election Statistics
        <v-spacer></v-spacer>
        <v-btn
          color="success"
          @click="fetchStats"
          :loading="loading"
          small
        >
          <v-icon left>mdi-refresh</v-icon>
          Refresh
        </v-btn>
      </v-card-title>

      <v-card-text v-if="publicStats">
        <!-- Overview Cards -->
        <v-row class="mb-6">
          <v-col cols="12" sm="6" md="3">
            <v-card color="primary" dark>
              <v-card-text class="text-center">
                <v-icon size="48" class="mb-2">mdi-account-group</v-icon>
                <div class="display-1 font-weight-bold">
                  {{ publicStats.totalVoters?.toLocaleString() || 0 }}
                </div>
                <div class="title">Registered Voters</div>
              </v-card-text>
            </v-card>
          </v-col>

          <v-col cols="12" sm="6" md="3">
            <v-card color="success" dark>
              <v-card-text class="text-center">
                <v-icon size="48" class="mb-2">mdi-check-circle</v-icon>
                <div class="display-1 font-weight-bold">
                  {{ publicStats.totalVoted?.toLocaleString() || 0 }}
                </div>
                <div class="title">Votes Cast</div>
              </v-card-text>
            </v-card>
          </v-col>

          <v-col cols="12" sm="6" md="3">
            <v-card color="info" dark>
              <v-card-text class="text-center">
                <v-icon size="48" class="mb-2">mdi-percent</v-icon>
                <div class="display-1 font-weight-bold">
                  {{ publicStats.turnoutPercentage?.toFixed(1) || 0 }}%
                </div>
                <div class="title">Turnout Rate</div>
              </v-card-text>
            </v-card>
          </v-col>

          <v-col cols="12" sm="6" md="3">
            <v-card color="warning" dark>
              <v-card-text class="text-center">
                <v-icon size="48" class="mb-2">mdi-home-group</v-icon>
                <div class="display-1 font-weight-bold">
                  {{ publicStats.totalBooths || 0 }}
                </div>
                <div class="title">Polling Booths</div>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>

        <!-- Turnout by Hour Chart -->
        <v-row class="mb-6">
          <v-col cols="12">
            <v-card outlined>
              <v-card-title>
                <v-icon left>mdi-chart-line</v-icon>
                Hourly Turnout Trend
              </v-card-title>
              <v-card-text>
                <canvas ref="turnoutChart" height="100"></canvas>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>

        <!-- Top Performing Booths -->
        <v-row class="mb-6">
          <v-col cols="12" md="6">
            <v-card outlined>
              <v-card-title>
                <v-icon left color="success">mdi-trophy</v-icon>
                Highest Turnout Booths
              </v-card-title>
              <v-card-text>
                <v-list>
                  <v-list-item
                    v-for="(booth, index) in topBooths"
                    :key="booth.id"
                    class="px-0"
                  >
                    <v-list-item-avatar>
                      <v-avatar :color="index < 3 ? 'success' : 'grey'" size="32">
                        <span class="white--text font-weight-bold">{{ index + 1 }}</span>
                      </v-avatar>
                    </v-list-item-avatar>
                    <v-list-item-content>
                      <v-list-item-title>{{ booth.name }}</v-list-item-title>
                      <v-list-item-subtitle>{{ booth.location }}</v-list-item-subtitle>
                    </v-list-item-content>
                    <v-list-item-action>
                      <v-chip color="success" dark small>
                        {{ booth.turnoutPercentage }}%
                      </v-chip>
                    </v-list-item-action>
                  </v-list-item>
                </v-list>
              </v-card-text>
            </v-card>
          </v-col>

          <v-col cols="12" md="6">
            <v-card outlined>
              <v-card-title>
                <v-icon left color="info">mdi-map-marker-multiple</v-icon>
                Regional Statistics
              </v-card-title>
              <v-card-text>
                <v-list>
                  <v-list-item
                    v-for="region in regionalStats"
                    :key="region.name"
                    class="px-0"
                  >
                    <v-list-item-content>
                      <v-list-item-title>{{ region.name }}</v-list-item-title>
                      <v-list-item-subtitle>
                        {{ region.voted.toLocaleString() }} / {{ region.total.toLocaleString() }} voters
                      </v-list-item-subtitle>
                    </v-list-item-content>
                    <v-list-item-action>
                      <div class="text-right">
                        <div class="font-weight-bold">{{ region.percentage }}%</div>
                        <v-progress-linear
                          :value="region.percentage"
                          color="primary"
                          height="4"
                          class="mt-1"
                          style="width: 80px;"
                        ></v-progress-linear>
                      </div>
                    </v-list-item-action>
                  </v-list-item>
                </v-list>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>

        <!-- Last Updated -->
        <v-row>
          <v-col cols="12">
            <v-alert
              type="info"
              text
              dense
            >
              <v-icon left>mdi-clock</v-icon>
              Last updated: {{ formatDate(publicStats.lastUpdated) }}
              <span class="ml-4">
                <v-icon small>mdi-refresh</v-icon>
                Updates every 5 minutes
              </span>
            </v-alert>
          </v-col>
        </v-row>
      </v-card-text>

      <v-card-text v-else-if="!loading">
        <v-alert type="warning" text>
          No statistics available at this time.
        </v-alert>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script>
import { mapState, mapActions } from 'vuex'
import Chart from 'chart.js/auto'

export default {
  name: 'PublicStatsView',
  data() {
    return {
      chart: null
    }
  },
  computed: {
    ...mapState('reports', ['publicStats', 'loading']),
    
    topBooths() {
      if (!this.publicStats?.boothStats) return []
      return [...this.publicStats.boothStats]
        .sort((a, b) => b.turnoutPercentage - a.turnoutPercentage)
        .slice(0, 5)
    },

    regionalStats() {
      if (!this.publicStats?.regionalStats) return []
      return this.publicStats.regionalStats.map(region => ({
        ...region,
        percentage: ((region.voted / region.total) * 100).toFixed(1)
      }))
    }
  },
  methods: {
    ...mapActions('reports', ['fetchPublicStats']),
    
    async fetchStats() {
      await this.fetchPublicStats()
      this.$nextTick(() => {
        this.createChart()
      })
    },

    createChart() {
      if (!this.publicStats?.hourlyTurnout) return

      const ctx = this.$refs.turnoutChart?.getContext('2d')
      if (!ctx) return

      if (this.chart) {
        this.chart.destroy()
      }

      const hours = Array.from({ length: 24 }, (_, i) => `${i}:00`)
      const data = this.publicStats.hourlyTurnout

      this.chart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: hours,
          datasets: [{
            label: 'Votes Cast',
            data: data,
            borderColor: '#1976d2',
            backgroundColor: 'rgba(25, 118, 210, 0.1)',
            tension: 0.4,
            fill: true
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: {
              beginAtZero: true,
              title: {
                display: true,
                text: 'Number of Votes'
              }
            },
            x: {
              title: {
                display: true,
                text: 'Hour of Day'
              }
            }
          },
          plugins: {
            legend: {
              display: false
            }
          }
        }
      })
    },

    formatDate(date) {
      return new Date(date).toLocaleString()
    }
  },
  async mounted() {
    await this.fetchStats()
  },
  beforeDestroy() {
    if (this.chart) {
      this.chart.destroy()
    }
  }
}
</script>
