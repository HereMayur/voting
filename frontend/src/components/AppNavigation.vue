<template>
  <div>
     App Bar 
    <v-app-bar
      app
      color="primary"
      dark
      elevation="2"
    >
      <v-app-bar-nav-icon
        @click="drawer = !drawer"
        class="d-lg-none"
      />
      
      <v-toolbar-title class="font-weight-bold">
        <v-icon left>mdi-vote</v-icon>
        Voter Monitoring System
      </v-toolbar-title>

      <v-spacer />

       Connection Status 
      <v-chip
        :color="socketConnected ? 'success' : 'error'"
        small
        class="mr-3"
      >
        <v-icon left small>
          {{ socketConnected ? 'mdi-wifi' : 'mdi-wifi-off' }}
        </v-icon>
        {{ socketConnected ? 'Connected' : 'Disconnected' }}
      </v-chip>

       User Menu 
      <v-menu offset-y>
        <template v-slot:activator="{ on, attrs }">
          <v-btn
            icon
            v-bind="attrs"
            v-on="on"
          >
            <v-avatar size="32" color="secondary">
              <span class="white--text">{{ userInitials }}</span>
            </v-avatar>
          </v-btn>
        </template>
        
        <v-list>
          <v-list-item>
            <v-list-item-content>
              <v-list-item-title>{{ user.name }}</v-list-item-title>
              <v-list-item-subtitle>{{ user.role | capitalize }}</v-list-item-subtitle>
            </v-list-item-content>
          </v-list-item>
          
          <v-divider />
          
          <v-list-item @click="$router.push('/settings')">
            <v-list-item-icon>
              <v-icon>mdi-cog</v-icon>
            </v-list-item-icon>
            <v-list-item-title>Settings</v-list-item-title>
          </v-list-item>
          
          <v-list-item @click="logout">
            <v-list-item-icon>
              <v-icon>mdi-logout</v-icon>
            </v-list-item-icon>
            <v-list-item-title>Logout</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>
    </v-app-bar>

     Navigation Drawer 
    <v-navigation-drawer
      v-model="drawer"
      app
      :permanent="$vuetify.breakpoint.lgAndUp"
      :temporary="$vuetify.breakpoint.mdAndDown"
    >
      <v-list nav dense>
        <v-list-item
          v-for="item in navigationItems"
          :key="item.title"
          :to="item.to"
          router
          exact
        >
          <v-list-item-icon>
            <v-icon>{{ item.icon }}</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title>{{ item.title }}</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'AppNavigation',
  data() {
    return {
      drawer: null
    }
  },
  computed: {
    ...mapGetters('auth', ['user']),
    ...mapGetters('socket', ['connected']),
    
    socketConnected() {
      return this.connected
    },
    
    userInitials() {
      return this.user?.name
        ?.split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase() || 'U'
    },
    
    navigationItems() {
      const items = [
        {
          title: 'Dashboard',
          icon: 'mdi-view-dashboard',
          to: '/dashboard'
        }
      ]

      items.push({
        title: 'Public Portal',
        icon: 'mdi-earth',
        to: '/public-portal'
      })

      if (this.user?.role === 'officer') {
        items.push({
          title: 'Voter Verification',
          icon: 'mdi-account-check',
          to: '/voter-verify'
        })
      }

      if (this.user?.role === 'admin') {
        items.push(
          {
            title: 'Fraud Alerts',
            icon: 'mdi-alert',
            to: '/alerts'
          },
          {
            title: 'Reports',
            icon: 'mdi-file-document',
            to: '/reports'
          }
        )
      }

      if (this.user?.role === 'public') {
        items.push({
          title: 'Submit Report',
          icon: 'mdi-plus-circle',
          to: '/submit-report'
        })
      }

      items.push({
        title: 'Settings',
        icon: 'mdi-cog',
        to: '/settings'
      })

      return items
    }
  },
  filters: {
    capitalize(value) {
      if (!value) return ''
      return value.charAt(0).toUpperCase() + value.slice(1)
    }
  },
  methods: {
    async logout() {
      await this.$store.dispatch('auth/logout')
      this.$store.dispatch('socket/disconnect')
      this.$router.push('/login')
    }
  }
}
</script>
