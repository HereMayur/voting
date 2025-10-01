<template>
  <v-app>
    <!-- Header with Hamburger -->
    <v-app-bar app color="primary" dark>
      <v-app-bar-nav-icon @click="drawer = !drawer" />
      <v-toolbar-title>Admin Dashboard</v-toolbar-title>
      <v-spacer></v-spacer>
      <v-btn icon @click="logout">
        <v-icon>mdi-logout</v-icon>
      </v-btn>
    </v-app-bar>

    <!-- Sidebar Drawer -->
    <v-navigation-drawer
      v-model="drawer"
      app
      temporary
      :permanent="false"
    >
      <v-list dense nav>
        <v-list-item @click="$router.push('/admin-dashboard')">
          <v-list-item-icon><v-icon>mdi-view-dashboard</v-icon></v-list-item-icon>
          <v-list-item-title>Dashboard</v-list-item-title>
        </v-list-item>

        <v-list-item @click="$router.push('/public-portal')">
          <v-list-item-icon><v-icon>mdi-earth</v-icon></v-list-item-icon>
          <v-list-item-title>Public Portal</v-list-item-title>
        </v-list-item>

        <v-list-item @click="$router.push('/fraud-detection')">
          <v-list-item-icon><v-icon color="error">mdi-shield-alert</v-icon></v-list-item-icon>
          <v-list-item-title>Fraud Alerts</v-list-item-title>
        </v-list-item>

        <v-list-item @click="$router.push('/reports')">
          <v-list-item-icon><v-icon>mdi-file-document</v-icon></v-list-item-icon>
          <v-list-item-title>Reports</v-list-item-title>
        </v-list-item>

        <v-list-item @click="$router.push('/settings')">
          <v-list-item-icon><v-icon>mdi-cog</v-icon></v-list-item-icon>
          <v-list-item-title>Settings</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <!-- Page Content -->
    <v-main>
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

        <!-- Rest of your Admin Information, Management Tools, Quick Actions -->
        <!-- (keep same as before) -->
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'AdminDashboard',
  data() {
    return {
      drawer: false // 👈 Now it will be closed by default
    }
  },
  computed: {
    ...mapGetters('auth', ['user'])
  },
  methods: {
    logout() {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      this.$store.commit('auth/SET_TOKEN', null)
      this.$store.commit('auth/SET_USER', null)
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