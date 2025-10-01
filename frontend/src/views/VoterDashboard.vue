<template>
  <v-container fluid>
    <!-- Welcome Header -->
    <v-row>
      <v-col cols="12">
        <v-card color="success" dark class="mb-4">
          <v-card-text class="pa-6">
            <v-row align="center">
              <v-col>
                <h2 class="display-1 font-weight-light">
                  Welcome, {{ user.name }}
                </h2>
                <p class="subtitle-1 mb-0">
                  Voter Dashboard - Track your voting status and election information
                </p>
              </v-col>
              <v-col cols="auto">
                <v-icon size="64">mdi-account-check</v-icon>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Voter Information Card -->
    <v-row>
      <v-col cols="12" md="6">
        <v-card>
          <v-card-title>
            <v-icon left color="primary">mdi-account</v-icon>
            Your Voter Information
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
                  <v-icon color="primary">mdi-account-group</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Role</v-list-item-title>
                  <v-list-item-subtitle>Voter</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
            </v-list>
          </v-card-text>
        </v-card>
      </v-col>
      
      <v-col cols="12" md="6">
        <v-card>
          <v-card-title>
            <v-icon left color="success">mdi-vote</v-icon>
            Voting Status
          </v-card-title>
          <v-card-text>
            <v-alert
              type="info"
              outlined
              class="mb-4"
            >
              <v-icon left>mdi-information</v-icon>
              You can submit reports about any irregularities or issues you observe during the voting process.
            </v-alert>
            
            <v-btn
              color="primary"
              large
              block
              @click="$router.push('/submit-report')"
              class="mb-3"
            >
              <v-icon left>mdi-file-document-plus</v-icon>
              Submit Report
            </v-btn>
            
            <v-btn
              color="secondary"
              large
              block
              @click="$router.push('/public-portal')"
            >
              <v-icon left>mdi-eye</v-icon>
              View Public Information
            </v-btn>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Quick Actions -->
    <v-row class="mt-4">
      <v-col cols="12">
        <v-card>
          <v-card-title>
            <v-icon left color="info">mdi-lightning-bolt</v-icon>
            Quick Actions
          </v-card-title>
          <v-card-text>
            <v-row>
              <v-col cols="12" sm="6" md="3">
                <v-card
                  color="primary"
                  dark
                  class="text-center pa-4"
                  @click="$router.push('/public-complaint')"
                  style="cursor: pointer;"
                >
                  <v-icon size="48" class="mb-2">mdi-account-alert</v-icon>
                  <h3>Report Issue</h3>
                  <p class="mb-0">Submit complaint anonymously</p>
                </v-card>
              </v-col>
              
              <v-col cols="12" sm="6" md="3">
                <v-card
                  color="success"
                  dark
                  class="text-center pa-4"
                  @click="$router.push('/public-portal')"
                  style="cursor: pointer;"
                >
                  <v-icon size="48" class="mb-2">mdi-eye</v-icon>
                  <h3>View Information</h3>
                  <p class="mb-0">Public election data</p>
                </v-card>
              </v-col>
              
              <v-col cols="12" sm="6" md="3">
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
              
              <v-col cols="12" sm="6" md="3">
                <v-card
                  color="error"
                  dark
                  class="text-center pa-4"
                  @click="logout"
                  style="cursor: pointer;"
                >
                  <v-icon size="48" class="mb-2">mdi-logout</v-icon>
                  <h3>Logout</h3>
                  <p class="mb-0">Sign out</p>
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
import { mapGetters } from 'vuex'

export default {
  name: 'VoterDashboard',
  computed: {
    ...mapGetters('auth', ['user'])
  },
  methods: {
    logout() {
      // Clear stored data
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      
      // Clear store
      this.$store.commit('auth/SET_TOKEN', null)
      this.$store.commit('auth/SET_USER', null)
      
      // Redirect to login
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
