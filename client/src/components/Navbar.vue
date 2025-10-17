<template>
  <v-app-bar color="primary" dark app>
    <v-app-bar-nav-icon @click="$emit('toggle-drawer')" />
    <v-toolbar-title class="ml-2">{{ title }}</v-toolbar-title>
    <v-spacer />
    <v-btn icon v-if="showLogout" @click="$emit('logout')">
      <v-icon>mdi-logout</v-icon>
    </v-btn>
  </v-app-bar>
</template>

<script>
export default {
  name: 'Navbar',
  props: {
    title: { type: String, default: 'Voter Monitoring System' },
    showLogout: { type: Boolean, default: true }
  }
}
</script>

<style scoped>
</style>


