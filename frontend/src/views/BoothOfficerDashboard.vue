<template>
  <div>
    <Navbar :title="'Officer Dashboard'" @toggle-drawer="drawer = !drawer" :show-logout="true" @logout="logout" />
    <Sidebar v-model="drawer" :items="menuItems" />
    <v-container fluid class="mt-6">
    <!-- Welcome Header -->
    <v-row>
      <v-col cols="12">
        <v-card color="info" dark class="mb-4">
          <v-card-text class="pa-6">
            <v-row align="center">
              <v-col>
                <h2 class="display-1 font-weight-light">
                  Welcome, {{ user.name }}
                </h2>
                <p class="subtitle-1 mb-0">
                  Booth Officer Dashboard - Manage voting operations at your assigned booth
                </p>
              </v-col>
              <v-col cols="auto">
                <v-icon size="64">mdi-account-hard-hat</v-icon>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Booth Information -->
    <v-row>
      <v-col cols="12" md="6">
        <v-card>
          <v-card-title>
            <v-icon left color="info">mdi-domain</v-icon>
            Booth Information
          </v-card-title>
          <v-card-text>
            <v-list>
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="info">mdi-account-circle</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Officer Name</v-list-item-title>
                  <v-list-item-subtitle>{{ user.name }}</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
              
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="info">mdi-email</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Email</v-list-item-title>
                  <v-list-item-subtitle>{{ user.email }}</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
              
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="info">mdi-domain</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Assigned Booth</v-list-item-title>
                  <v-list-item-subtitle>Booth #001 - Government Primary School</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
              
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="info">mdi-map-marker</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Location</v-list-item-title>
                  <v-list-item-subtitle>Connaught Place, New Delhi</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
            </v-list>
          </v-card-text>
        </v-card>
      </v-col>
      
      <v-col cols="12" md="6">
        <v-card>
          <v-card-title>
            <v-icon left color="success">mdi-chart-line</v-icon>
            Booth Statistics
          </v-card-title>
          <v-card-text>
            <v-row>
              <v-col cols="6">
                <div class="text-center">
                  <h2 class="display-2 primary--text">1,200</h2>
                  <p class="subtitle-1">Total Voters</p>
                </div>
              </v-col>
              <v-col cols="6">
                <div class="text-center">
                  <h2 class="display-2 success--text">856</h2>
                  <p class="subtitle-1">Votes Cast</p>
                </div>
              </v-col>
            </v-row>
            <v-divider class="my-4"></v-divider>
            <div class="text-center">
              <h3 class="info--text">71.3%</h3>
              <p class="subtitle-1">Turnout Rate</p>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Main Actions -->
    <v-row class="mt-4">
      <v-col cols="12">
        <v-card>
          <v-card-title>
            <v-icon left color="primary">mdi-tools</v-icon>
            Voting Operations
          </v-card-title>
          <v-card-text>
            <v-row>
              <v-col cols="12" sm="6" md="4">
                <v-card
                  color="primary"
                  dark
                  class="text-center pa-4"
                  @click="$router.push('/voter-verify')"
                  style="cursor: pointer;"
                >
                  <v-icon size="48" class="mb-2">mdi-fingerprint</v-icon>
                  <h3>Biometric Verification</h3>
                  <p class="mb-0">Verify voters with biometrics</p>
                </v-card>
              </v-col>
              
              <v-col cols="12" sm="6" md="4">
                <v-card
                  color="success"
                  dark
                  class="text-center pa-4"
                  @click="$router.push('/reports')"
                  style="cursor: pointer;"
                >
                  <v-icon size="48" class="mb-2">mdi-file-document</v-icon>
                  <h3>View Reports</h3>
                  <p class="mb-0">Check submitted reports</p>
                </v-card>
              </v-col>
              
              <v-col cols="12" sm="6" md="4">
                <v-card
                  color="warning"
                  dark
                  class="text-center pa-4"
                  @click="$router.push('/settings')"
                  style="cursor: pointer;"
                >
                  <v-icon size="48" class="mb-2">mdi-cog</v-icon>
                  <h3>Settings</h3>
                  <p class="mb-0">Manage your account</p>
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
              <v-col cols="12" sm="6" md="3">
                <v-btn
                  color="primary"
                  large
                  block
                  @click="$router.push('/voter-verify')"
                  class="mb-2"
                >
                  <v-icon left>mdi-account-check</v-icon>
                  Verify Voter
                </v-btn>
              </v-col>
              
              <v-col cols="12" sm="6" md="3">
                <v-btn
                  color="success"
                  large
                  block
                  @click="$router.push('/reports')"
                  class="mb-2"
                >
                  <v-icon left>mdi-file-document</v-icon>
                  View Reports
                </v-btn>
              </v-col>
              
              <v-col cols="12" sm="6" md="3">
                <v-btn
                  color="warning"
                  large
                  block
                  @click="$router.push('/settings')"
                  class="mb-2"
                >
                  <v-icon left>mdi-cog</v-icon>
                  Settings
                </v-btn>
              </v-col>
              
              <v-col cols="12" sm="6" md="3">
                <v-btn
                  color="error"
                  large
                  block
                  @click="logout"
                  class="mb-2"
                >
                  <v-icon left>mdi-logout</v-icon>
                  Logout
                </v-btn>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
    </v-container>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import Navbar from '@/components/Navbar.vue'
import Sidebar from '@/components/Sidebar.vue'

export default {
  name: 'BoothOfficerDashboard',
  components: { Navbar, Sidebar },
  data() {
    return {
      drawer: false,
      menuItems: [
        { title: 'Dashboard', icon: 'mdi-view-dashboard', to: '/dashboard' },
        { title: 'Public Portal', icon: 'mdi-account-group-outline', to: '/public-portal' },
        { title: 'Fraud Alerts', icon: 'mdi-shield-alert', to: '/fraud-detection' },
        { title: 'Reports', icon: 'mdi-file-document', to: '/reports' },
        { title: 'Settings', icon: 'mdi-cog', to: '/settings' },
      ]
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
