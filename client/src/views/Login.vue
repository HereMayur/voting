<template>
  <v-container fluid class="fill-height">
    <v-row justify="center" align="center">
      <v-col cols="12" sm="8" md="6" lg="4">
        <v-card elevation="8" class="pa-4">
          <v-card-title class="justify-center pb-6">
            <div class="text-center">
              <v-icon size="48" color="primary" class="mb-2">mdi-vote</v-icon>
              <h2 class="primary--text">Voter Monitoring System</h2>
              <p class="grey--text">Secure Election Management</p>
            </div>
          </v-card-title>

          <v-card-text>
            <v-form ref="form" v-model="valid" @submit.prevent="login">
              <v-text-field
                v-model="credentials.email"
                :rules="emailRules"
                label="Email"
                type="email"
                prepend-icon="mdi-email"
                required
                outlined
                autocomplete="email"
              />

              <v-text-field
                v-model="credentials.password"
                :rules="passwordRules"
                :type="showPassword ? 'text' : 'password'"
                label="Password"
                prepend-icon="mdi-lock"
                :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                @click:append="showPassword = !showPassword"
                required
                outlined
                autocomplete="current-password"
              />

              <v-text-field
                v-if="showDeviceId"
                v-model="credentials.deviceId"
                label="Device ID (Officers only)"
                prepend-icon="mdi-cellphone"
                outlined
                hint="Required for polling officers"
              />

              <v-alert
                v-if="error"
                type="error"
                dense
                class="mb-4"
              >
                {{ error }}
              </v-alert>

              <v-btn
                :loading="loading"
                :disabled="!valid"
                color="primary"
                large
                block
                type="submit"
                class="mb-3"
              >
                Login
              </v-btn>
            </v-form>

            
            <v-divider class="my-4" />

            <div class="text-center">
              <h4 class="mb-2">Demo Credentials</h4>
              <v-chip-group column>
                <v-chip
                  small
                  color="primary"
                  text-color="white"
                  @click="setDemoCredentials('admin')"
                >
                  Admin Demo
                </v-chip>
                <v-chip
                  small
                  color="secondary"
                  text-color="white"
                  @click="setDemoCredentials('officer')"
                >
                  Officer Demo
                </v-chip>
                <v-chip
                  small
                  color="accent"
                  text-color="white"
                  @click="setDemoCredentials('public')"
                >
                  Public Demo
                </v-chip>
              </v-chip-group>
            </div>
            
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'Login',
  data() {
    return {
      valid: false,
      showPassword: false,
      credentials: {
        email: '',
        password: '',
        deviceId: ''
      },
      emailRules: [
        v => !!v || 'Email is required',
        v => /.+@.+\..+/.test(v) || 'Email must be valid'
      ],
      passwordRules: [
        v => !!v || 'Password is required',
        v => v.length >= 6 || 'Password must be at least 6 characters'
      ]
    }
  },
  computed: {
    ...mapGetters('auth', ['loading', 'error']),
    
    showDeviceId() {
      return this.credentials.email.includes('officer')
    }
  },
  methods: {
    async login() {
      console.log('Login method called with credentials:', this.credentials)
      
      if (!this.$refs.form.validate()) {
        console.log('Form validation failed')
        return
      }

      console.log('Form is valid, attempting login...')
      const result = await this.$store.dispatch('auth/login', this.credentials)
      
      console.log('Login result:', result)
      
      if (result.success) {
        console.log('Login successful, redirecting to dashboard')
        this.$store.dispatch('socket/connect')
        this.$router.push('/dashboard').catch(err => {
          console.error('Navigation error:', err)
        })
      } else {
        console.log('Login failed:', result.message)
      }
    },

    setDemoCredentials(role) {
      switch (role) {
        case 'admin':
          this.credentials.email = 'admin@election.gov.in'
          this.credentials.password = 'admin123'
          this.credentials.deviceId = ''
          break
        case 'officer':
          this.credentials.email = 'officer1@election.gov.in'
          this.credentials.password = 'officer123'
          this.credentials.deviceId = 'DEVICE001'
          break
        case 'public':
          this.credentials.email = 'john@example.com'
          this.credentials.password = 'public123'
          this.credentials.deviceId = ''
          break
      }
    }
    
  }
}
</script>

<style scoped>
.fill-height {
  min-height: 100vh;
  background: url('https://right2vote.in/wp-content/plugins/r2v-api/images/ElectionInIndia.webp?x61321') no-repeat center center fixed;
  background-size: cover;
}

.v-card {
  border-radius: 16px;
}
</style>