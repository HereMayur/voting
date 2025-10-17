<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <h1>Login Debug Test</h1>
        
        <v-card class="mb-4">
          <v-card-title>API Test</v-card-title>
          <v-card-text>
            <v-btn @click="testAPI" :loading="testingAPI" color="primary">
              Test API Connection
            </v-btn>
            <div v-if="apiResult" class="mt-2">
              <pre>{{ apiResult }}</pre>
            </div>
          </v-card-text>
        </v-card>

        <v-card class="mb-4">
          <v-card-title>Login Test</v-card-title>
          <v-card-text>
            <v-form ref="testForm">
              <v-text-field
                v-model="testCredentials.email"
                label="Email"
                type="email"
              />
              <v-text-field
                v-model="testCredentials.password"
                label="Password"
                type="password"
              />
              <v-btn @click="testLogin" :loading="testingLogin" color="primary">
                Test Login
              </v-btn>
            </v-form>
            <div v-if="loginResult" class="mt-2">
              <pre>{{ loginResult }}</pre>
            </div>
          </v-card-text>
        </v-card>

        <v-card>
          <v-card-title>Store Test</v-card-title>
          <v-card-text>
            <v-btn @click="testStore" color="secondary">
              Test Store Action
            </v-btn>
            <div v-if="storeResult" class="mt-2">
              <pre>{{ storeResult }}</pre>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import axios from '../plugins/axios'

export default {
  name: 'LoginDebug',
  data() {
    return {
      testingAPI: false,
      testingLogin: false,
      apiResult: null,
      loginResult: null,
      storeResult: null,
      testCredentials: {
        email: 'admin@election.gov.in',
        password: 'admin123'
      }
    }
  },
  methods: {
    async testAPI() {
      this.testingAPI = true
      try {
        const response = await axios.get('/auth/me')
        this.apiResult = { success: true, data: response.data }
      } catch (error) {
        this.apiResult = { 
          success: false, 
          error: error.message,
          response: error.response?.data,
          status: error.response?.status
        }
      } finally {
        this.testingAPI = false
      }
    },

    async testLogin() {
      this.testingLogin = true
      try {
        const response = await axios.post('/auth/login', this.testCredentials)
        this.loginResult = { success: true, data: response.data }
      } catch (error) {
        this.loginResult = { 
          success: false, 
          error: error.message,
          response: error.response?.data,
          status: error.response?.status
        }
      } finally {
        this.testingLogin = false
      }
    },

    async testStore() {
      try {
        const result = await this.$store.dispatch('auth/login', this.testCredentials)
        this.storeResult = { success: true, result }
      } catch (error) {
        this.storeResult = { 
          success: false, 
          error: error.message,
          stack: error.stack
        }
      }
    }
  }
}
</script>
