<template>
  <v-container fluid>
    <!-- Welcome Header -->
    <v-row>
      <v-col cols="12">
        <v-card color="primary" dark class="mb-4">
          <v-card-text class="pa-6">
            <v-row align="center">
              <v-col>
                <h2 class="display-1 font-weight-light">
                  Welcome, {{ user.name }}
                </h2>
                <p class="subtitle-1 mb-0">
                  Admin Dashboard - Monitor election progress and manage fraud alerts across all polling booths
                </p>
              </v-col>
              <v-col cols="auto">
                <v-icon size="64">mdi-shield-account</v-icon>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Overview Statistics -->
    <v-row>
      <v-col cols="12" sm="6" md="3">
        <v-card color="primary" dark>
          <v-card-text class="pa-4">
            <v-row align="center">
              <v-col>
                <div class="subtitle-2 mb-1">Total Voters</div>
                <div class="display-1 font-weight-bold">45,000</div>
              </v-col>
              <v-col cols="auto">
                <v-icon size="40">mdi-account-group</v-icon>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
      
      <v-col cols="12" sm="6" md="3">
        <v-card color="success" dark>
          <v-card-text class="pa-4">
            <v-row align="center">
              <v-col>
                <div class="subtitle-2 mb-1">Votes Cast</div>
                <div class="display-1 font-weight-bold">32,150</div>
              </v-col>
              <v-col cols="auto">
                <v-icon size="40">mdi-vote</v-icon>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
      
      <v-col cols="12" sm="6" md="3">
        <v-card color="info" dark>
          <v-card-text class="pa-4">
            <v-row align="center">
              <v-col>
                <div class="subtitle-2 mb-1">Turnout</div>
                <div class="display-1 font-weight-bold">71.4%</div>
              </v-col>
              <v-col cols="auto">
                <v-icon size="40">mdi-chart-line</v-icon>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
      
      <v-col cols="12" sm="6" md="3">
        <v-card color="error" dark>
          <v-card-text class="pa-4">
            <v-row align="center">
              <v-col>
                <div class="subtitle-2 mb-1">Active Alerts</div>
                <div class="display-1 font-weight-bold">3</div>
              </v-col>
              <v-col cols="auto">
                <v-icon size="40">mdi-alert</v-icon>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Admin Information -->
    <v-row class="mt-4">
      <v-col cols="12" md="6">
        <v-card>
          <v-card-title>
            <v-icon left color="primary">mdi-account-supervisor</v-icon>
            Administrator Information
          </v-card-title>
          <v-card-text>
            <v-list>
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="primary">mdi-account-circle</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Name</v-list-item-title>
                  <v-list-item-subtitle>{{ user.name }}</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
              
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="primary">mdi-email</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Email</v-list-item-title>
                  <v-list-item-subtitle>{{ user.email }}</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
              
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="primary">mdi-shield-account</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Role</v-list-item-title>
                  <v-list-item-subtitle>System Administrator</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
              
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="primary">mdi-domain</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Access Level</v-list-item-title>
                  <v-list-item-subtitle>Full System Access</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
            </v-list>
          </v-card-text>
        </v-card>
      </v-col>
      
      <v-col cols="12" md="6">
        <v-card>
          <v-card-title>
            <v-icon left color="warning">mdi-alert-circle</v-icon>
            System Status
          </v-card-title>
          <v-card-text>
            <v-alert
              type="success"
              outlined
              class="mb-3"
            >
              <v-icon left>mdi-check-circle</v-icon>
              All systems operational
            </v-alert>
            
            <v-alert
              type="warning"
              outlined
              class="mb-3"
            >
              <v-icon left>mdi-alert</v-icon>
              3 fraud alerts require attention
            </v-alert>
            
            <v-alert
              type="info"
              outlined
              class="mb-3"
            >
              <v-icon left>mdi-information</v-icon>
              Election monitoring active across all booths
            </v-alert>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Management Tools -->
    <v-row class="mt-4">
      <v-col cols="12">
        <v-card>
          <v-card-title>
            <v-icon left color="primary">mdi-tools</v-icon>
            Management Tools
          </v-card-title>
          <v-card-text>
            <v-row>
              <v-col cols="12" sm="6" md="3">
                <v-card
                  color="error"
                  dark
                  class="text-center pa-4"
                  @click="$router.push('/fraud-detection')"
                  style="cursor: pointer;"
                >
                  <v-icon size="48" class="mb-2">mdi-shield-alert</v-icon>
                  <h3>Fraud Detection</h3>
                  <p class="mb-0">AI-powered monitoring</p>
                </v-card>
              </v-col>
              
              <v-col cols="12" sm="6" md="3">
                <v-card
                  color="warning"
                  dark
                  class="text-center pa-4"
                  @click="$router.push('/booth-monitoring')"
                  style="cursor: pointer;"
                >
                  <v-icon size="48" class="mb-2">mdi-map-marker-multiple</v-icon>
                  <h3>Booth Monitoring</h3>
                  <p class="mb-0">Real-time booth status</p>
                </v-card>
              </v-col>
              
              <v-col cols="12" sm="6" md="3">
                <v-card
                  color="info"
                  dark
                  class="text-center pa-4"
                  @click="$router.push('/reports')"
                  style="cursor: pointer;"
                >
                  <v-icon size="48" class="mb-2">mdi-file-document</v-icon>
                  <h3>View Reports</h3>
                  <p class="mb-0">All submitted reports</p>
                </v-card>
              </v-col>
              
              <v-col cols="12" sm="6" md="3">
                <v-card
                  color="success"
                  dark
                  class="text-center pa-4"
                  @click="$router.push('/settings')"
                  style="cursor: pointer;"
                >
                  <v-icon size="48" class="mb-2">mdi-cog</v-icon>
                  <h3>System Settings</h3>
                  <p class="mb-0">Configure system</p>
                </v-card>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Quick Actions -->
    <v-row class="mt-4">
      <v-col cols="12">
        <v-card>
          <v-card-title>
            <v-icon left color="secondary">mdi-lightning-bolt</v-icon>
            Quick Actions
          </v-card-title>
          <v-card-text>
            <v-row>
              <v-col cols="12" sm="6" md="4">
                <v-btn
                  color="error"
                  large
                  block
                  @click="$router.push('/alerts')"
                  class="mb-2"
                >
                  <v-icon left>mdi-alert</v-icon>
                  Manage Alerts
                </v-btn>
              </v-col>
              
              <v-col cols="12" sm="6" md="4">
                <v-btn
                  color="info"
                  large
                  block
                  @click="$router.push('/reports')"
                  class="mb-2"
                >
                  <v-icon left>mdi-file-document</v-icon>
                  View Reports
                </v-btn>
              </v-col>
              
              <v-col cols="12" sm="6" md="4">
                <v-btn
                  color="success"
                  large
                  block
                  @click="$router.push('/settings')"
                  class="mb-2"
                >
                  <v-icon left>mdi-cog</v-icon>
                  Settings
                </v-btn>
              </v-col>
              
              
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'AdminDashboard',
  data() {
    return {

    }
  },
  computed: {
    ...mapGetters('auth', ['user'])
  },
  methods: {
    
    logout() { 
      this.$store.dispatch('auth/logout')
      this.$router.push('/login')
    }
  }
}
</script>

<style scoped>
.v-card {
  transition: transform 0.2s ease-in-out;
}

.v-card:hover {
  transform: translateY(-2px);
}

.v-list-item {
  padding: 8px 0;
}
</style>
