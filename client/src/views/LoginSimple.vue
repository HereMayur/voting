<template>
  <div class="login-container">
    <!-- Background Image -->
    <div class="background-image"></div>
    
    <!-- Login Form Overlay -->
    <v-container fluid class="fill-height">
      <v-row justify="center" align="center">
        <v-col cols="12" sm="8" md="6" lg="4">
          <v-card elevation="12" class="login-card pa-6">
            <v-card-title class="justify-center pb-6">
              <div class="text-center">
                <v-icon size="64" color="primary" class="mb-3">mdi-vote</v-icon>
                <h1 class="primary--text text-h4 font-weight-bold">Voter Monitoring System</h1>
                <p class="grey--text text-h6 mt-2">Secure Election Management Platform</p>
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
              />

              <v-select
                v-model="credentials.role"
                
                :items="roles"
                :rules="roleRules"
                label="Role"
                prepend-icon="mdi-account-badge"
                required
                outlined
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
            <v-divider class="my-4" />
            <div class="text-center">
              <span class="grey--text">New user?</span>
              <v-btn text color="primary" small @click="$router.push('/signup')">Create an account</v-btn>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
  </div>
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
        role: ''
      },
      emailRules: [
        v => !!v || 'Email is required',
        v => /.+@.+\..+/.test(v) || 'Email must be valid'
      ],
      passwordRules: [
        v => !!v || 'Password is required',
        v => v.length >= 6 || 'Password must be at least 6 characters',
        v => /[!@#$%^&*(),.?":{}|<>]/.test(v) || 'Password must contain at least one special character'
      ],
      roles: [
        { text: 'Public', value: 'public' },
        { text: 'Officer', value: 'officer' },
        { text: 'Admin', value: 'admin' }
      ],
      roleRules: [v => !!v || 'Role is required']
    }
  },
  computed: {
    ...mapGetters('auth', ['loading', 'error'])
  },
  methods: {
    async login() {
      if (!this.$refs.form.validate()) return
      const result = await this.$store.dispatch('auth/login', this.credentials)
      if (result.success) {
        const user = this.$store.getters['auth/user']
        const role = user?.role
        const routeByRole = role === 'admin' ? '/dashboard' : role === 'officer' ? '/officer' : '/public'
        this.$router.push(routeByRole).catch(() => {})
      }
    },

    setDemoCredentials(role) {
      switch (role) {
        case 'admin':
          this.credentials.email = 'admin@election.gov.in'
          this.credentials.password = 'admin!23'
          this.credentials.role = 'admin'
          break
        case 'officer':
          this.credentials.email = 'officer1@election.gov.in'
          this.credentials.password = 'officer!23'
          this.credentials.role = 'officer'
          break
        case 'public':
          this.credentials.email = 'john@example.com'
          this.credentials.password = 'public!23'
          this.credentials.role = 'public'
          break
      }
    }
  }
}
</script>

<style scoped>
.login-container {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
}

.background-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url('https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  opacity: 0.3;
  z-index: 1;
}

.fill-height {
  position: relative;
  z-index: 2;
  min-height: 100vh;
}

.login-card {
  background: rgba(255, 255, 255, 0.95) !important;
  backdrop-filter: blur(10px);
  border-radius: 20px !important;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

/* Demo credentials styling */
.v-chip-group {
  justify-content: center;
}

.v-chip {
  margin: 4px !important;
  cursor: pointer;
  transition: all 0.3s ease;
}

.v-chip:hover {
  transform: scale(1.05);
}

/* Form styling */
.v-text-field {
  margin-bottom: 16px;
}

.v-btn {
  border-radius: 10px !important;
  text-transform: none !important;
  font-weight: 600;
}

/* Responsive adjustments */
@media (max-width: 600px) {
  .login-card {
    margin: 16px;
    padding: 24px !important;
  }
  
  .background-image {
    opacity: 0.2;
  }
}
</style>
