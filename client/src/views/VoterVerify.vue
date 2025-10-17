<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12">
        <v-card>
          <v-card-title class="primary white--text">
            <v-icon left color="white">mdi-account-check</v-icon>
            Voter Verification System
            <v-spacer />
            <v-chip :color="boothInfo ? 'success' : 'error'" dark>
              <v-icon left>mdi-map-marker</v-icon>
              {{ boothInfo ? boothInfo.name : 'No Booth Assigned' }}
            </v-chip>
          </v-card-title>

          <v-card-text class="pa-6">
             Search Section 
            <v-row v-if="!currentVoter">
              <v-col cols="12">
                <h3 class="mb-4">Search Voter</h3>
                <VoterSearch @voter-selected="selectVoter" />
              </v-col>
            </v-row>

             Verification Section 
            <v-row v-if="currentVoter && !verificationResult">
              <v-col cols="12">
                <VoterDetails :voter="currentVoter" />
                <v-divider class="my-4" />
                <BiometricVerification 
                  :voter="currentVoter" 
                  @verification-complete="handleVerification"
                  @cancel="clearVerification"
                />
              </v-col>
            </v-row>

             Result Section 
            <v-row v-if="verificationResult">
              <v-col cols="12">
                <VerificationResult 
                  :result="verificationResult" 
                  @new-verification="clearVerification"
                />
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

     Recent Verifications 
    <v-row class="mt-4">
      <v-col cols="12">
        <RecentVerifications />
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import VoterSearch from '../components/VoterSearch.vue'
import VoterDetails from '../components/VoterDetails.vue'
import BiometricVerification from '../components/BiometricVerification.vue'
import VerificationResult from '../components/VerificationResult.vue'
import RecentVerifications from '../components/RecentVerifications.vue'

export default {
  name: 'VoterVerify',
  components: {
    VoterSearch,
    VoterDetails,
    BiometricVerification,
    VerificationResult,
    RecentVerifications
  },
  computed: {
    ...mapGetters('auth', ['user']),
    ...mapGetters('voters', ['currentVoter', 'verificationResult']),
    
    boothInfo() {
      return this.user?.boothId
    }
  },
  methods: {
    ...mapActions('voters', ['clearVerification']),
    
    selectVoter(voter) {
      this.$store.commit('voters/SET_CURRENT_VOTER', voter)
    },
    
    handleVerification(result) {
      this.$store.commit('voters/SET_VERIFICATION_RESULT', result)
    }
  },
  beforeDestroy() {
    this.clearVerification()
  }
}
</script>
