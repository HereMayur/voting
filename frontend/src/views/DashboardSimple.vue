<template>
  <div>
    <!-- Dynamic Dashboard Loading -->
    <VoterDashboard v-if="user.role === 'public'" />
    <BoothOfficerDashboard v-else-if="user.role === 'officer'" />
    <AdminDashboard v-else-if="user.role === 'admin'" />
    
    <!-- Fallback for unknown roles -->
    <v-container v-else fluid>
      <v-row justify="center" align="center" class="fill-height">
        <v-col cols="12" md="6">
          <v-card>
            <v-card-text class="text-center pa-8">
              <v-icon size="64" color="warning" class="mb-4">mdi-alert-circle</v-icon>
              <h2 class="mb-4">Unknown User Role</h2>
              <p class="mb-4">Your account role ({{ user.role }}) is not recognized.</p>
              <v-btn color="primary" @click="logout">
                <v-icon left>mdi-logout</v-icon>
                Logout
              </v-btn>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import VoterDashboard from './VoterDashboard.vue'
import BoothOfficerDashboard from './BoothOfficerDashboard.vue'
import AdminDashboard from './AdminDashboard.vue'

export default {
  name: 'Dashboard',
  components: {
    VoterDashboard,
    BoothOfficerDashboard,
    AdminDashboard
  },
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
.fill-height {
  min-height: 60vh;
}
</style>
