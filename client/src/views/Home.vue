<template>
  <div class="home">
    <div class="bg"></div>
    <v-container class="fill-height" fluid>
      <v-row align="center" justify="center">
        <v-col cols="12" sm="8" md="6" class="text-center">
          <v-card elevation="12" class="pa-8 hero">
            <v-icon color="primary" size="64" class="mb-3">mdi-vote</v-icon>
            <h1 class="text-h4 font-weight-bold mb-2">Welcome to Voter Monitoring System</h1>
            <p class="text-subtitle-1 mb-6">Secure, real-time election management and monitoring.</p>
            <v-btn color="primary" class="mr-2" large @click="$router.push('/login')">Login</v-btn>
            <v-btn color="secondary" outlined large @click="$router.push('/signup')">Signup</v-btn>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
export default { name: 'Home' }
</script>

<style scoped>
.home { position: relative; min-height: 100vh; }
.bg {
  position: absolute; inset: 0;
  background-image: url('https://as2.ftcdn.net/v2/jpg/07/39/39/31/1000_F_739393131_DWgSAc0EvLdqasgKMGafX0nWMCTGQxdK.jpg');
  background-size: cover; background-position: center; opacity: .25;
}
.fill-height { position: relative; z-index: 2; }
.hero { background: rgba(255,255,255,.95) !important; border-radius: 16px; }
</style>


