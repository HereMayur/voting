<template>
  <v-container fluid>
    <!-- Header -->
    <v-row>
      <v-col cols="12">
        <v-card color="warning" dark class="mb-4">
          <v-card-text class="pa-6">
            <v-row align="center">
              <v-col>
                <h2 class="display-1 font-weight-light">
                  Real-Time Booth Monitoring
                </h2>
                <p class="subtitle-1 mb-0">
                  Live monitoring of all polling booths across the district
                </p>
              </v-col>
              <v-col cols="auto">
                <v-icon size="64">mdi-map-marker-multiple</v-icon>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Booth Map -->
    <v-row>
      <v-col cols="12" md="8">
        <v-card>
          <v-card-title>
            <v-icon left color="primary">mdi-map</v-icon>
            Booth Map - Live Status
          </v-card-title>
          <v-card-text>
            <div class="booth-map" style="height: 500px; background: #f5f5f5; border-radius: 8px; position: relative;">
              <!-- Mock Map with Booth Markers -->
              <div class="map-container" style="position: relative; width: 100%; height: 100%;">
                <!-- Booth Markers -->
                <div
                  v-for="booth in booths"
                  :key="booth.id"
                  :style="{
                    position: 'absolute',
                    left: booth.position.x + '%',
                    top: booth.position.y + '%',
                    transform: 'translate(-50%, -50%)'
                  }"
                  class="booth-marker"
                  :class="getBoothStatusClass(booth.status)"
                  @click="selectBooth(booth)"
                >
                  <v-icon size="24" :color="getBoothStatusColor(booth.status)">
                    {{ getBoothStatusIcon(booth.status) }}
                  </v-icon>
                  <div class="booth-label">{{ booth.name }}</div>
                </div>
                
                <!-- Map Legend -->
                <div style="position: absolute; top: 10px; right: 10px; background: white; padding: 16px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                  <h4 class="mb-2">Legend</h4>
                  <div class="legend-item">
                    <v-icon color="success" class="mr-2">mdi-check-circle</v-icon>
                    <span>Active</span>
                  </div>
                  <div class="legend-item">
                    <v-icon color="warning" class="mr-2">mdi-alert-circle</v-icon>
                    <span>Issues</span>
                  </div>
                  <div class="legend-item">
                    <v-icon color="error" class="mr-2">mdi-close-circle</v-icon>
                    <span>Offline</span>
                  </div>
                </div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
      
      <v-col cols="12" md="4">
        <v-card>
          <v-card-title>
            <v-icon left color="info">mdi-chart-line</v-icon>
            Live Statistics
          </v-card-title>
          <v-card-text>
            <v-list>
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="success">mdi-check-circle</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Active Booths</v-list-item-title>
                  <v-list-item-subtitle>{{ liveStats.activeBooths }} / {{ booths.length }}</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
              
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="warning">mdi-alert-circle</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Booths with Issues</v-list-item-title>
                  <v-list-item-subtitle>{{ liveStats.issuesBooths }}</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
              
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="error">mdi-close-circle</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Offline Booths</v-list-item-title>
                  <v-list-item-subtitle>{{ liveStats.offlineBooths }}</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
              
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="primary">mdi-vote</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Total Votes Cast</v-list-item-title>
                  <v-list-item-subtitle>{{ liveStats.totalVotes }}</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
            </v-list>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Booth Details -->
    <v-row v-if="selectedBooth" class="mt-4">
      <v-col cols="12">
        <v-card>
          <v-card-title>
            <v-icon left :color="getBoothStatusColor(selectedBooth.status)">
              {{ getBoothStatusIcon(selectedBooth.status) }}
            </v-icon>
            {{ selectedBooth.name }} - Detailed Status
          </v-card-title>
          <v-card-text>
            <v-row>
              <v-col cols="12" md="6">
                <h3>Booth Information</h3>
                <v-list dense>
                  <v-list-item>
                    <v-list-item-title>Booth ID:</v-list-item-title>
                    <v-list-item-subtitle>{{ selectedBooth.id }}</v-list-item-subtitle>
                  </v-list-item>
                  <v-list-item>
                    <v-list-item-title>Location:</v-list-item-title>
                    <v-list-item-subtitle>{{ selectedBooth.location }}</v-list-item-subtitle>
                  </v-list-item>
                  <v-list-item>
                    <v-list-item-title>Capacity:</v-list-item-title>
                    <v-list-item-subtitle>{{ selectedBooth.capacity }} voters</v-list-item-subtitle>
                  </v-list-item>
                  <v-list-item>
                    <v-list-item-title>Status:</v-list-item-title>
                    <v-list-item-subtitle>
                      <v-chip :color="getBoothStatusColor(selectedBooth.status)" small>
                        {{ selectedBooth.status }}
                      </v-chip>
                    </v-list-item-subtitle>
                  </v-list-item>
                </v-list>
              </v-col>
              
              <v-col cols="12" md="6">
                <h3>Voting Statistics</h3>
                <v-list dense>
                  <v-list-item>
                    <v-list-item-title>Votes Cast:</v-list-item-title>
                    <v-list-item-subtitle>{{ selectedBooth.votesCast }}</v-list-item-subtitle>
                  </v-list-item>
                  <v-list-item>
                    <v-list-item-title>Turnout:</v-list-item-title>
                    <v-list-item-subtitle>{{ selectedBooth.turnout }}%</v-list-item-subtitle>
                  </v-list-item>
                  <v-list-item>
                    <v-list-item-title>Last Activity:</v-list-item-title>
                    <v-list-item-subtitle>{{ selectedBooth.lastActivity }}</v-list-item-subtitle>
                  </v-list-item>
                  <v-list-item>
                    <v-list-item-title>Officer:</v-list-item-title>
                    <v-list-item-subtitle>{{ selectedBooth.officer }}</v-list-item-subtitle>
                  </v-list-item>
                </v-list>
              </v-col>
            </v-row>
            
            <!-- Turnout Progress -->
            <v-divider class="my-4"></v-divider>
            <h3>Turnout Progress</h3>
            <v-progress-linear
              :value="selectedBooth.turnout"
              :color="getTurnoutColor(selectedBooth.turnout)"
              height="25"
              rounded
              class="mb-2"
            >
              <template v-slot:default="{ value }">
                <strong>{{ Math.ceil(value) }}%</strong>
              </template>
            </v-progress-linear>
            <p class="text-caption">{{ selectedBooth.votesCast }} / {{ selectedBooth.capacity }} voters</p>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Live Booth Monitoring -->
    <v-row class="mt-4">
      <v-col cols="12">
        <v-card>
          <v-card-title class="d-flex align-center">
            <v-icon left color="primary">mdi-map-marker-multiple</v-icon>
            Live Booth Monitoring
            <v-spacer></v-spacer>
            <v-chip
              class="ma-2"
              color="green"
              text-color="white"
              small
            >
              Real-time Updates
            </v-chip>
            <v-btn
              color="primary"
              small
              text
              @click="refreshData"
            >
              <v-icon left>mdi-refresh</v-icon>
              Refresh Data
            </v-btn>
          </v-card-title>
          <v-card-text>
            <v-row>
              <v-col
                v-for="booth in booths"
                :key="booth.id"
                cols="12"
                sm="6"
                md="4"
                lg="3"
              >
                <v-card
                  class="booth-status-card"
                  :class="getBoothStatusClass(booth.status)"
                  elevation="2"
                  @click="selectBooth(booth)"
                >
                  <v-card-title class="pb-0">
                    Booth #{{ booth.id.replace('BOOTH', '') }}
                    <v-spacer></v-spacer>
                    <v-chip :color="getBoothStatusColor(booth.status)" small>{{ booth.status }}</v-chip>
                  </v-card-title>
                  <v-card-text>
                    <div class="text-subtitle-2 grey--text">Turnout Progress:</div>
                    <v-progress-linear
                      :value="(booth.votesCast / booth.capacity) * 100"
                      :color="getTurnoutColor((booth.votesCast / booth.capacity) * 100)"
                      height="10"
                      rounded
                      class="mb-2"
                    ></v-progress-linear>
                    <div class="text-caption">{{ booth.votesCast }} / {{ booth.capacity }} ({{ ((booth.votesCast / booth.capacity) * 100).toFixed(1) }}%)</div>
                    
                    <v-divider class="my-2"></v-divider>
                    
                    <div class="text-subtitle-2 grey--text">Security Status:</div>
                    <div class="d-flex align-center mt-1">
                      <v-icon :color="booth.hasAlerts ? 'error' : 'success'" small class="mr-1">
                        {{ booth.hasAlerts ? 'mdi-alert' : 'mdi-shield-check' }}
                      </v-icon>
                      <span :class="booth.hasAlerts ? 'error--text' : 'success--text'">
                        {{ booth.hasAlerts ? '2 alerts' : 'Secure' }}
                      </span>
                    </div>
                  </v-card-text>
                </v-card>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  name: 'BoothMonitoring',
  data() {
    return {
      selectedBooth: null,
      realtimeUpdates: true, // New property for real-time updates toggle
      liveStats: {
        activeBooths: 8,
        issuesBooths: 2,
        offlineBooths: 1,
        totalVotes: 15420
      },
      booths: [
        {
          id: 'BOOTH001',
          name: 'Govt Primary School',
          location: 'Bodwad, jalgaon',
          capacity: 1200,
          votesCast: 856,
          turnout: 71.3,
          status: 'active',
          officer: 'Mukund Deshmukh',
          lastActivity: '2 minutes ago',
          position: { x: 30, y: 40 },
          hasAlerts: false // Added for security status
        },
        {
          id: 'BOOTH002',
          name: 'Community Center',
          location: 'Z P School Jalchakra',
          capacity: 1000,
          votesCast: 723,
          turnout: 72.3,
          status: 'active',
          officer: 'Priya khondane',
          lastActivity: '1 minute ago',
          position: { x: 60, y: 30 },
          hasAlerts: false // Added for security status
        },
        {
          id: 'BOOTH003',
          name: 'Municipal Hall',
          location: 'S R Nemade School',
          capacity: 1500,
          votesCast: 1120,
          turnout: 74.7,
          status: 'issues',
          officer: 'Shiv Gahale',
          lastActivity: '5 minutes ago',
          position: { x: 20, y: 70 },
          hasAlerts: true // Added for security status
        },
        {
          id: 'BOOTH004',
          name: '17 Mazli Building',
          location: 'Fuley Market Jalgaon',
          capacity: 800,
          votesCast: 0,
          turnout: 0,
          status: 'offline',
          officer: 'sunita patil',
          lastActivity: '15 minutes ago',
          position: { x: 70, y: 60 },
          hasAlerts: true // Added for security status
        }
      ],
      recentActivity: [
        {
          id: 1,
          booth: 'BOOTH001',
          type: 'vote',
          description: 'Voter verification completed - EPIC: MH1234567',
          timestamp: '2 minutes ago'
        },
        {
          id: 2,
          booth: 'BOOTH003',
          type: 'issue',
          description: 'Biometric scanner malfunction reported',
          timestamp: '5 minutes ago'
        },
        {
          id: 3,
          booth: 'BOOTH002',
          type: 'vote',
          description: 'Voter verification completed - EPIC: DL9876543',
          timestamp: '6 minutes ago'
        },
        {
          id: 4,
          booth: 'BOOTH004',
          type: 'offline',
          description: 'Booth went offline - network connectivity issue',
          timestamp: '15 minutes ago'
        }
      ]
    }
  },
  methods: {
    refreshData() {
      
      console.log('Refreshing booth data...')
      
      this.booths = this.booths.map(booth => ({
        ...booth,
        votesCast: booth.votesCast + Math.floor(Math.random() * 20),
        turnout: parseFloat(((booth.votesCast + Math.floor(Math.random() * 20)) / booth.capacity * 100).toFixed(1)),
        hasAlerts: Math.random() > 0.8 
      }))
    },
    selectBooth(booth) {
      this.selectedBooth = booth
    },
    
    getBoothStatusClass(status) {
      return `booth-marker-${status}`
    },
    
    getBoothStatusColor(status) {
      const colors = {
        'active': 'success',
        'issues': 'warning',
        'offline': 'error'
      }
      return colors[status] || 'grey'
    },
    
    getBoothStatusIcon(status) {
      const icons = {
        'active': 'mdi-check-circle',
        'issues': 'mdi-alert-circle',
        'offline': 'mdi-close-circle'
      }
      return icons[status] || 'mdi-help-circle'
    },
    
    getTurnoutColor(turnout) {
      if (turnout >= 70) return 'green' 
      if (turnout >= 50) return 'orange'
      return 'red'
    },
    
    getActivityColor(type) {
      const colors = {
        'vote': 'success',
        'issue': 'warning',
        'offline': 'error'
      }
      return colors[type] || 'primary'
    },
    
    getActivityIcon(type) {
      const icons = {
        'vote': 'mdi-vote',
        'issue': 'mdi-alert',
        'offline': 'mdi-wifi-off'
      }
      return icons[type] || 'mdi-information'
    }
  }
}
</script>

<style scoped>
.booth-marker {
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  background: white;
  box-shadow: 0 2px 8px rgba(0,0,0,0.2);
  transition: transform 0.2s ease;
}

.booth-marker:hover {
  transform: translate(-50%, -50%) scale(1.2);
}

.booth-label {
  font-size: 10px;
  text-align: center;
  margin-top: 4px;
  font-weight: bold;
}

.legend-item {
  display: flex;
  align-items: center;
  margin-bottom: 4px;
}

.v-card {
  transition: transform 0.2s ease-in-out;
}

.v-card:hover {
  transform: translateY(-2px);
}
.booth-status-card {
  cursor: pointer;
  transition: all 0.2s ease-in-out;
}
.booth-status-card:hover {
  transform: translateY(-5px) scale(1.02);
  box-shadow: 0 4px 20px rgba(0,0,0,0.1);
}
</style>
