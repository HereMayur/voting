<template>
  <div>
    <Navbar :title="'Public Dashboard'" @toggle-drawer="drawer = !drawer" :show-logout="true" @logout="logout" />
    <Sidebar v-model="drawer" :items="menuItems" />
    <v-container class="mt-6" fluid>
      <h2 class="text-h5 mb-4">Welcome, {{ user?.name || 'Citizen' }}</h2>
      <v-alert type="info" outlined>Public information and reports will appear here.</v-alert>
    </v-container>
  </div>
</template>

<script>
import Navbar from '@/components/Navbar.vue'
import Sidebar from '@/components/Sidebar.vue'
import { mapGetters } from 'vuex'

export default {
  name: 'PublicDashboard',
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
  computed: { ...mapGetters('auth', ['user']) },
  methods: {
    logout() {
      this.$store.dispatch('auth/logout')
      this.$router.push('/login')
    }
  }
}
</script>

<style scoped>
</style>


