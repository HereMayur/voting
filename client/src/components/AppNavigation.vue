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
        
      />
      
      <v-toolbar-title class="font-weight-bold">
        <v-icon left>mdi-vote</v-icon>
        Voter Monitoring System
      </v-toolbar-title>

      <v-spacer />

      <v-btn icon @click="toggleTheme">
        <v-icon>{{ themeIcon }}</v-icon>
      </v-btn>

      <!-- User Avatar and Menu -->
      <v-menu offset-y :close-on-content-click="false">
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
      dark
      gradient="to bottom, #bbdefb, #e3f2fd"
      :temporary="$vuetify.breakpoint.mdAndDown"
    >
      <!-- User Profile Section -->
      <v-list-item class="px-2 py-4">
        <v-list-item-avatar size="48">
          <v-avatar color="accent" size="48">
            <span class="white--text text-h6">{{ userInitials }}</span>
          </v-avatar>
        </v-list-item-avatar>

        <v-list-item-content>
          <v-list-item-title class="text-h6 white--text">{{ user.name }}</v-list-item-title>
          <v-list-item-subtitle class="white--text text-caption">{{ user.role | capitalize }}</v-list-item-subtitle>
        </v-list-item-content>
      </v-list-item>

      <v-divider class="my-2" />

      <v-list nav dense>
        <v-list-item
          v-for="item in navigationItems"
          :key="item.title"
          :to="item.to"
          router
          exact
          active-class="primary white--text"
          class="rounded-lg my-1 mx-2"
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
    },
    themeIcon() {
      return this.$vuetify.theme.dark ? 'mdi-weather-night' : 'mdi-white-balance-sunny';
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
    },
    toggleTheme() {
      this.$vuetify.theme.dark = !this.$vuetify.theme.dark;
      localStorage.setItem('darkTheme', this.$vuetify.theme.dark);
    }
  },
  created() {
    const darkTheme = localStorage.getItem('darkTheme');
    if (darkTheme) {
      this.$vuetify.theme.dark = JSON.parse(darkTheme);
    }
  }
}
</script>
