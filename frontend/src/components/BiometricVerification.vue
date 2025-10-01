<template>
  <v-card outlined>
    <v-card-title class="accent white--text">
      <v-icon left color="white">mdi-fingerprint</v-icon>
      Biometric Verification
    </v-card-title>
    
    <v-card-text class="pa-6">
      <v-form ref="verificationForm" @submit.prevent="performVerification">
         Biometric Capture Simulation 
        <v-row>
          <v-col cols="12" md="8">
            <div class="biometric-capture-area">
              <v-card
                :color="captureStatus.color"
                :class="{ 'pulse': isCapturing }"
                height="300"
                class="d-flex align-center justify-center"
                @click="startCapture"
              >
                <div class="text-center">
                  <v-icon size="80" :color="captureStatus.iconColor">
                    {{ captureStatus.icon }}
                  </v-icon>
                  <div class="mt-4">
                    <h3>{{ captureStatus.title }}</h3>
                    <p class="mb-0">{{ captureStatus.message }}</p>
                  </div>
                </div>
              </v-card>
            </div>
          </v-col>
          
          <v-col cols="12" md="4">
            <v-card outlined>
              <v-card-title class="subtitle-1">Verification Details</v-card-title>
              <v-card-text>
                <v-text-field
                  v-model="verificationData.matchScore"
                  label="Match Score (%)"
                  type="number"
                  min="0"
                  max="100"
                  :rules="scoreRules"
                  outlined
                  readonly
                />
                
                <v-select
                  v-model="verificationData.result"
                  :items="resultOptions"
                  label="Verification Result"
                  outlined
                  readonly
                />
                
                <v-textarea
                  v-model="verificationData.notes"
                  label="Additional Notes (Optional)"
                  rows="3"
                  outlined
                />
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>

         Action Buttons 
        <v-row class="mt-4">
          <v-col cols="12">
            <v-btn
              :loading="loading"
              :disabled="!canVerify"
              color="success"
              large
              type="submit"
              class="mr-3"
            >
              <v-icon left>mdi-check-circle</v-icon>
              Complete Verification
            </v-btn>
            
            <v-btn
              outlined
              large
              @click="$emit('cancel')"
            >
              <v-icon left>mdi-cancel</v-icon>
              Cancel
            </v-btn>
          </v-col>
        </v-row>
      </v-form>

       Instructions 
      <v-alert
        type="info"
        outlined
        class="mt-4"
      >
        <strong>Instructions:</strong>
        <ol class="mt-2">
          <li>Click on the biometric capture area to simulate fingerprint scanning</li>
          <li>Wait for the capture process to complete</li>
          <li>Review the match score and verification result</li>
          <li>Add any additional notes if necessary</li>
          <li>Click "Complete Verification" to submit</li>
        </ol>
      </v-alert>
    </v-card-text>
  </v-card>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'BiometricVerification',
  props: {
    voter: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      isCapturing: false,
      captureComplete: false,
      verificationData: {
        epic: '',
        biometricData: '',
        matchScore: 0,
        result: 'rejected',
        notes: ''
      },
      scoreRules: [
        v => v >= 0 && v <= 100 || 'Score must be between 0 and 100'
      ],
      resultOptions: [
        { text: 'Verified', value: 'verified' },
        { text: 'Rejected', value: 'rejected' },
        { text: 'Suspicious', value: 'suspicious' }
      ]
    }
  },
  computed: {
    ...mapGetters('voters', ['loading']),
    
    captureStatus() {
      if (this.isCapturing) {
        return {
          color: 'warning',
          iconColor: 'white',
          icon: 'mdi-fingerprint',
          title: 'Capturing...',
          message: 'Please keep finger steady on scanner'
        }
      } else if (this.captureComplete) {
        return {
          color: 'success',
          iconColor: 'white',
          icon: 'mdi-check-circle',
          title: 'Capture Complete',
          message: 'Biometric data captured successfully'
        }
      } else {
        return {
          color: 'grey lighten-2',
          iconColor: 'grey',
          icon: 'mdi-fingerprint',
          title: 'Ready to Capture',
          message: 'Click here to start biometric capture'
        }
      }
    },
    
    canVerify() {
      return this.captureComplete && this.verificationData.matchScore > 0
    }
  },
  created() {
    this.verificationData.epic = this.voter.epic
  },
  methods: {
    async startCapture() {
      if (this.isCapturing || this.captureComplete) return
      
      this.isCapturing = true
      
      // Simulate biometric capture process
      await this.simulateBiometricCapture()
      
      this.isCapturing = false
      this.captureComplete = true
    },
    
    async simulateBiometricCapture() {
      // Simulate capture delay
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      // Generate mock biometric data and match score
      const mockScore = Math.floor(Math.random() * 100) + 1
      const mockBiometricData = this.generateMockBiometricData()
      
      this.verificationData.biometricData = mockBiometricData
      this.verificationData.matchScore = mockScore
      
      // Determine result based on score
      if (mockScore >= 80) {
        this.verificationData.result = 'verified'
      } else if (mockScore >= 60) {
        this.verificationData.result = 'suspicious'
      } else {
        this.verificationData.result = 'rejected'
      }
    },
    
    generateMockBiometricData() {
      // Generate a mock biometric hash
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
      let result = ''
      for (let i = 0; i < 64; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length))
      }
      return result
    },
    
    async performVerification() {
      if (!this.canVerify) return
      
      const result = await this.$store.dispatch('voters/verifyVoter', this.verificationData)
      
      if (result.success) {
        this.$emit('verification-complete', result.data)
      }
    }
  }
}
</script>

<style scoped>
.biometric-capture-area {
  cursor: pointer;
}

.pulse {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(255, 193, 7, 0.7);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(255, 193, 7, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(255, 193, 7, 0);
  }
}
</style>
