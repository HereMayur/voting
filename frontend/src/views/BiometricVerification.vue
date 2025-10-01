<template>
  <v-container fluid>
    <!-- Header -->
    <v-row>
      <v-col cols="12">
        <v-card color="info" dark class="mb-4">
          <v-card-text class="pa-6">
            <v-row align="center">
              <v-col>
                <h2 class="display-1 font-weight-light">
                  Biometric Voter Verification
                </h2>
                <p class="subtitle-1 mb-0">
                  Booth: {{ boothInfo.name }} | Officer: {{ user.name }}
                </p>
              </v-col>
              <v-col cols="auto">
                <v-icon size="64">mdi-fingerprint</v-icon>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Step 1: EPIC Number Entry -->
    <v-row v-if="currentStep === 1">
      <v-col cols="12" md="8">
        <v-card>
          <v-card-title>
            <v-icon left color="primary">mdi-card-account-details</v-icon>
            Step 1: Enter EPIC Number
          </v-card-title>
          <v-card-text>
            <v-form ref="epicForm" v-model="epicValid">
              <v-text-field
                v-model="epicNumber"
                label="EPIC Number"
                placeholder="e.g., MH1234567"
                :rules="epicRules"
                outlined
                prepend-icon="mdi-qrcode"
                @keyup.enter="searchVoter"
              />
              
              <v-btn
                color="primary"
                large
                @click="searchVoter"
                :disabled="!epicValid"
                :loading="searching"
                class="mr-3"
              >
                <v-icon left>mdi-magnify</v-icon>
                Search Voter
              </v-btn>
              
              <v-btn
                color="secondary"
                large
                @click="scanQR"
                :loading="scanning"
              >
                <v-icon left>mdi-qrcode-scan</v-icon>
                Scan QR Code
              </v-btn>
            </v-form>
          </v-card-text>
        </v-card>
      </v-col>
      
      <v-col cols="12" md="4">
        <v-card>
          <v-card-title>
            <v-icon left color="success">mdi-information</v-icon>
            Instructions
          </v-card-title>
          <v-card-text>
            <v-list dense>
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="primary">mdi-numeric-1</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Enter EPIC Number</v-list-item-title>
                  <v-list-item-subtitle>Type or scan QR code</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
              
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="primary">mdi-numeric-2</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Biometric Scan</v-list-item-title>
                  <v-list-item-subtitle>Fingerprint or face scan</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
              
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="primary">mdi-numeric-3</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Vote Event</v-list-item-title>
                  <v-list-item-subtitle>Log verification result</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
            </v-list>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Step 2: Voter Details Display -->
    <v-row v-if="currentStep === 2">
      <v-col cols="12" md="6">
        <v-card>
          <v-card-title>
            <v-icon left color="success">mdi-account-check</v-icon>
            Voter Details Found
          </v-card-title>
          <v-card-text>
            <v-list>
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="primary">mdi-card-account-details</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>EPIC Number</v-list-item-title>
                  <v-list-item-subtitle>{{ voterDetails.epic }}</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
              
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="primary">mdi-account</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Name</v-list-item-title>
                  <v-list-item-subtitle>{{ voterDetails.name }}</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
              
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="primary">mdi-calendar</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Age</v-list-item-title>
                  <v-list-item-subtitle>{{ voterDetails.age }} years</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
              
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="primary">mdi-map-marker</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Address</v-list-item-title>
                  <v-list-item-subtitle>{{ voterDetails.address }}</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
            </v-list>
          </v-card-text>
        </v-card>
      </v-col>
      
      <v-col cols="12" md="6">
        <v-card>
          <v-card-title>
            <v-icon left color="warning">mdi-camera</v-icon>
            Voter Photo
          </v-card-title>
          <v-card-text class="text-center">
            <v-avatar size="200" class="mb-4">
              <v-img
                :src="voterDetails.photo || '/placeholder-user.jpg'"
                alt="Voter Photo"
              />
            </v-avatar>
            <p class="subtitle-1">{{ voterDetails.name }}</p>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Step 3: Biometric Authentication -->
    <v-row v-if="currentStep === 3">
      <v-col cols="12">
        <v-card>
          <v-card-title>
            <v-icon left color="primary">mdi-fingerprint</v-icon>
            Step 2: Biometric Authentication
          </v-card-title>
          <v-card-text>
            <v-row>
              <v-col cols="12" md="6">
                <v-card outlined class="pa-4">
                  <h3 class="mb-4">Fingerprint Scan</h3>
                  <div class="text-center">
                    <v-icon size="120" color="primary" class="mb-4">mdi-fingerprint</v-icon>
                    <p class="mb-4">Place your finger on the scanner</p>
                    <v-btn
                      color="primary"
                      large
                      @click="startFingerprintScan"
                      :loading="fingerprintScanning"
                      :disabled="biometricResult"
                    >
                      <v-icon left>mdi-fingerprint</v-icon>
                      Scan Fingerprint
                    </v-btn>
                  </div>
                </v-card>
              </v-col>
              
              <v-col cols="12" md="6">
                <v-card outlined class="pa-4">
                  <h3 class="mb-4">Face Scan</h3>
                  <div class="text-center">
                    <v-icon size="120" color="secondary" class="mb-4">mdi-face-recognition</v-icon>
                    <p class="mb-4">Look at the camera for face recognition</p>
                    <v-btn
                      color="secondary"
                      large
                      @click="startFaceScan"
                      :loading="faceScanning"
                      :disabled="biometricResult"
                    >
                      <v-icon left>mdi-camera</v-icon>
                      Scan Face
                    </v-btn>
                  </div>
                </v-card>
              </v-col>
            </v-row>
            
            <!-- Biometric Result -->
            <v-card v-if="biometricResult" class="mt-4" :color="biometricResult.success ? 'success' : 'error'" dark>
              <v-card-text class="text-center pa-6">
                <v-icon size="64" class="mb-3">
                  {{ biometricResult.success ? 'mdi-check-circle' : 'mdi-close-circle' }}
                </v-icon>
                <h2 class="mb-2">
                  {{ biometricResult.success ? 'Authentication Successful' : 'Authentication Failed' }}
                </h2>
                <p class="mb-0">
                  Match Score: {{ biometricResult.score }}% 
                  {{ biometricResult.success ? '(Above threshold)' : '(Below threshold)' }}
                </p>
              </v-card-text>
            </v-card>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Step 4: Vote Event Logging -->
    <v-row v-if="currentStep === 4">
      <v-col cols="12">
        <v-card>
          <v-card-title>
            <v-icon left color="success">mdi-vote</v-icon>
            Step 3: Vote Event Logging
          </v-card-title>
          <v-card-text>
            <v-alert
              type="success"
              outlined
              class="mb-4"
            >
              <v-icon left>mdi-check-circle</v-icon>
              Voter verification completed successfully! Logging vote event...
            </v-alert>
            
            <v-list>
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="primary">mdi-card-account-details</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>EPIC</v-list-item-title>
                  <v-list-item-subtitle>{{ voteEvent.epic }}</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
              
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="primary">mdi-domain</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Booth ID</v-list-item-title>
                  <v-list-item-subtitle>{{ voteEvent.booth_id }}</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
              
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="primary">mdi-cellphone</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Device ID</v-list-item-title>
                  <v-list-item-subtitle>{{ voteEvent.device_id }}</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
              
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="primary">mdi-fingerprint</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Biometric Score</v-list-item-title>
                  <v-list-item-subtitle>{{ voteEvent.biometric_match_score }}</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
              
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="primary">mdi-clock</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Timestamp</v-list-item-title>
                  <v-list-item-subtitle>{{ voteEvent.timestamp }}</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
            </v-list>
            
            <v-btn
              color="success"
              large
              block
              @click="logVoteEvent"
              :loading="logging"
              class="mt-4"
            >
              <v-icon left>mdi-content-save</v-icon>
              Log Vote Event
            </v-btn>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Action Buttons -->
    <v-row class="mt-4">
      <v-col cols="12">
        <v-card>
          <v-card-actions>
            <v-btn
              color="secondary"
              @click="resetProcess"
              :disabled="currentStep === 1"
            >
              <v-icon left>mdi-refresh</v-icon>
              Start New Verification
            </v-btn>
            
            <v-spacer />
            
            <v-btn
              color="primary"
              @click="nextStep"
              :disabled="!canProceed"
              v-if="currentStep < 4"
            >
              Next Step
              <v-icon right>mdi-arrow-right</v-icon>
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'BiometricVerification',
  data() {
    return {
      currentStep: 1,
      epicValid: false,
      searching: false,
      scanning: false,
      fingerprintScanning: false,
      faceScanning: false,
      logging: false,
      epicNumber: '',
      voterDetails: null,
      biometricResult: null,
      voteEvent: null,
      epicRules: [
        v => !!v || 'EPIC number is required',
        v => /^[A-Z]{2}\d{7}$/.test(v) || 'Invalid EPIC format (e.g., MH1234567)'
      ],
      boothInfo: {
        name: 'Government Primary School',
        id: 'BOOTH45',
        location: 'Connaught Place, New Delhi'
      }
    }
  },
  computed: {
    ...mapGetters('auth', ['user']),
    
    canProceed() {
      switch (this.currentStep) {
        case 1: return this.voterDetails !== null
        case 2: return true
        case 3: return this.biometricResult !== null
        default: return false
      }
    }
  },
  methods: {
    async searchVoter() {
      if (!this.$refs.epicForm.validate()) return
      
      this.searching = true
      
      try {
        // Simulate API call to search voter
        await new Promise(resolve => setTimeout(resolve, 1500))
        
        // Mock voter data
        this.voterDetails = {
          epic: this.epicNumber,
          name: 'Rajesh Kumar',
          age: 35,
          address: '123 Main Street, Delhi',
          photo: '/placeholder-user.jpg',
          boothId: this.boothInfo.id
        }
        
        this.currentStep = 2
      } catch (error) {
        this.$store.dispatch('showError', 'Voter not found in database')
      } finally {
        this.searching = false
      }
    },
    
    scanQR() {
      this.scanning = true
      
      // Simulate QR scan
      setTimeout(() => {
        this.epicNumber = 'MH1234567'
        this.scanning = false
        this.searchVoter()
      }, 2000)
    },
    
    async startFingerprintScan() {
      this.fingerprintScanning = true
      
      try {
        // Simulate biometric scan
        await new Promise(resolve => setTimeout(resolve, 3000))
        
        const score = Math.random() * 0.3 + 0.7 // 70-100% score
        this.biometricResult = {
          success: score > 0.8,
          score: Math.round(score * 100),
          method: 'fingerprint'
        }
        
        this.currentStep = 3
      } finally {
        this.fingerprintScanning = false
      }
    },
    
    async startFaceScan() {
      this.faceScanning = true
      
      try {
        // Simulate face scan
        await new Promise(resolve => setTimeout(resolve, 2500))
        
        const score = Math.random() * 0.3 + 0.7 // 70-100% score
        this.biometricResult = {
          success: score > 0.8,
          score: Math.round(score * 100),
          method: 'face'
        }
        
        this.currentStep = 3
      } finally {
        this.faceScanning = false
      }
    },
    
    nextStep() {
      if (this.currentStep === 2) {
        this.currentStep = 3
      } else if (this.currentStep === 3) {
        this.prepareVoteEvent()
        this.currentStep = 4
      }
    },
    
    prepareVoteEvent() {
      this.voteEvent = {
        epic: this.voterDetails.epic,
        booth_id: this.boothInfo.id,
        device_id: 'DEVICE098',
        officer_id: this.user.id,
        timestamp: new Date().toISOString(),
        biometric_match_score: this.biometricResult.score / 100,
        result: this.biometricResult.success ? 'MATCH_OK' : 'MATCH_FAILED',
        geo: [21.1458, 79.0882],
        audit_hash: this.generateAuditHash()
      }
    },
    
    generateAuditHash() {
      // Simulate SHA256 hash generation
      const data = JSON.stringify(this.voteEvent)
      return 'sha256_' + btoa(data).substring(0, 16)
    },
    
    async logVoteEvent() {
      this.logging = true
      
      try {
        // Simulate API call to log vote event
        await new Promise(resolve => setTimeout(resolve, 2000))
        
        this.$store.dispatch('showSuccess', 'Vote event logged successfully!')
        
        // Reset for next verification
        setTimeout(() => {
          this.resetProcess()
        }, 2000)
        
      } catch (error) {
        this.$store.dispatch('showError', 'Failed to log vote event')
      } finally {
        this.logging = false
      }
    },
    
    resetProcess() {
      this.currentStep = 1
      this.epicNumber = ''
      this.voterDetails = null
      this.biometricResult = null
      this.voteEvent = null
    }
  }
}
</script>

<style scoped>
.v-card {
  transition: transform 0.2s ease-in-out;
}

.v-card:hover {
  transform: translateY(-2px);
}
</style>
