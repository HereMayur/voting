<template>
  <div class="signup-container">
    <div class="background-image"></div>
    <v-container fluid class="fill-height">
      <v-row justify="center" align="center">
        <v-col cols="12" sm="8" md="6" lg="4">
          <v-card elevation="12" class="signup-card pa-6">
            <v-card-title class="justify-center pb-6">
              <div class="text-center">
                <v-icon size="64" color="primary" class="mb-3">mdi-account-plus</v-icon>
                <h1 class="primary--text text-h4 font-weight-bold">Create Account</h1>
                <p class="grey--text text-h6 mt-2">Voter Monitoring System</p>
              </div>
            </v-card-title>

            <v-card-text>
              <v-form ref="form" v-model="valid" @submit.prevent="signup">
                <v-text-field
                  v-model="form.name"
                  :rules="nameRules"
                  label="Full Name"
                  prepend-icon="mdi-account"
                  required
                  outlined
                  autocomplete="name"
                />

                <v-text-field
                  v-model="form.email"
                  :rules="emailRules"
                  label="Email"
                  type="email"
                  prepend-icon="mdi-email"
                  required
                  outlined
                  autocomplete="email"
                />

                <v-text-field
                  v-model="form.password"
                  :rules="passwordRules"
                  :type="showPassword ? 'text' : 'password'"
                  label="Password"
                  prepend-icon="mdi-lock"
                  :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                  @click:append="showPassword = !showPassword"
                  required
                  outlined
                  autocomplete="new-password"
                />

                <v-text-field
                  v-model="form.confirmPassword"
                  :rules="confirmPasswordRules"
                  :type="showConfirm ? 'text' : 'password'"
                  label="Confirm Password"
                  prepend-icon="mdi-lock-check"
                  :append-icon="showConfirm ? 'mdi-eye' : 'mdi-eye-off'"
                  @click:append="showConfirm = !showConfirm"
                  required
                  outlined
                  autocomplete="new-password"
                />

                <v-select
                  v-model="form.role"
                  :items="roles"
                  :rules="roleRules"
                  label="Role"
                  prepend-icon="mdi-account-badge"
                  required
                  outlined
                  autocomplete="off"
                />

                <v-text-field
                  v-if="form.role === 'officer'"
                  v-model="form.boothId"
                  :rules="boothIdRules"
                  label="Booth ID"
                  prepend-icon="mdi-map-marker"
                  required
                  outlined
                  hint="Required for officers to be assigned to a polling booth"
                />

                <v-alert v-if="error" type="error" dense class="mb-4">{{ error }}</v-alert>
                <v-alert v-if="success" type="success" dense class="mb-4">{{ success }}</v-alert>

                <v-btn
                  :loading="loading"
                  :disabled="!valid"
                  color="primary"
                  large
                  block
                  type="submit"
                  class="mb-3"
                >
                  Sign Up
                </v-btn>

                <div class="text-center mt-2">
                  <span class="grey--text">Already an existing user?</span>
                  <v-btn text color="primary" small @click="$router.push('/login')">Login</v-btn>
                </div>
              </v-form>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
  
</template>

<script>
export default {
  name: 'Signup',
  data() {
    return {
      valid: false,
      loading: false,
      showPassword: false,
      showConfirm: false,
      error: null,
      success: null,
      form: {
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'public', 
        boothId: '' 
      },
      nameRules: [
        v => !!v || 'Name is required',
        v => (v && v.length >= 2) || 'Name must be at least 2 characters'
      ],
      emailRules: [
        v => !!v || 'Email is required',
        v => /.+@.+\..+/.test(v) || 'Email must be valid'
      ],
      passwordRules: [
        v => !!v || 'Password is required',
        v => v.length >= 6 || 'Password must be at least 6 characters'
      ],
      confirmPasswordRules: [
        v => !!v || 'Please confirm your password',
        v => v === this.form.password || 'Passwords do not match'
      ],
      roles: [
        { text: 'Public', value: 'public' },
        { text: 'Officer', value: 'officer' },
        
      ],
      roleRules: [v => !!v || 'Role is required'],
      boothIdRules: [
        v => (this.form.role === 'officer' ? !!v || 'Booth ID is required for officers' : true),
        v => (this.form.role === 'officer' ? (v && /^\d+$/.test(v)) || 'Booth ID must be a valid number' : true)
      ]
    }
  },
  methods: {
    async signup() {
      if (!this.$refs.form.validate()) return
      this.loading = true
      this.error = null
      this.success = null

      try {
        const payload = {
          name: this.form.name,
          email: this.form.email,
          password: this.form.password,
          role: this.form.role,
        }
        if (this.form.role === 'officer') {
          payload.boothId = this.form.boothId
        }

        const response = await fetch((process.env.VUE_APP_API_URL || 'http://localhost:5000/api') + '/auth/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        })
        const data = await response.json()
        if (response.ok) {
          this.success = 'Signup successful. You can now login.'
          setTimeout(() => this.$router.push('/login'), 800)
        } else {
          this.error = data.message || 'Signup failed'
        }
      } catch (e) {
        this.error = 'Network error. Please check if the server is running.'
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped>
.signup-container {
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

.signup-card {
  background: rgba(255, 255, 255, 0.95) !important;
  backdrop-filter: blur(10px);
  border-radius: 20px !important;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

@media (max-width: 600px) {
  .signup-card {
    margin: 16px;
    padding: 24px !important;
  }
  .background-image { opacity: 0.2; }
}
</style>


