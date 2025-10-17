<template>
  <v-app-bar
    app
    color="primary"
    dark
    elevation="2"
  >
    <v-toolbar-title class="font-weight-bold">
      <v-icon left>mdi-vote</v-icon>
      Election Transparency Portal
    </v-toolbar-title>

    <v-spacer />

    <v-btn
      text
      @click="$router.push('/login')"
      class="text-none"
    >
      <v-icon left>mdi-login</v-icon>
      Official Login
    </v-btn>
  </v-app-bar>
</template>

<script>
export default {
  name: 'PublicHeader'
}
</script>
