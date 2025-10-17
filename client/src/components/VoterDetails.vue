<template>
  <v-card outlined>
    <v-card-title class="secondary white--text">
      <v-icon left color="white">mdi-account-details</v-icon>
      Voter Information
    </v-card-title>
    
    <v-card-text class="pa-6">
      <v-row>
        <v-col cols="12" md="6">
          <v-list dense>
            <v-list-item>
              <v-list-item-icon>
                <v-icon color="primary">mdi-card-account-details</v-icon>
              </v-list-item-icon>
              <v-list-item-content>
                <v-list-item-title class="font-weight-bold">EPIC Number</v-list-item-title>
                <v-list-item-subtitle class="text-h6">{{ voter.epic }}</v-list-item-subtitle>
              </v-list-item-content>
            </v-list-item>

            <v-list-item>
              <v-list-item-icon>
                <v-icon color="primary">mdi-account</v-icon>
              </v-list-item-icon>
              <v-list-item-content>
                <v-list-item-title class="font-weight-bold">Full Name</v-list-item-title>
                <v-list-item-subtitle class="text-h6">{{ voter.name }}</v-list-item-subtitle>
              </v-list-item-content>
            </v-list-item>

            <v-list-item>
              <v-list-item-icon>
                <v-icon color="primary">mdi-calendar</v-icon>
              </v-list-item-icon>
              <v-list-item-content>
                <v-list-item-title class="font-weight-bold">Date of Birth</v-list-item-title>
                <v-list-item-subtitle>{{ formatDate(voter.dateOfBirth) }}</v-list-item-subtitle>
              </v-list-item-content>
            </v-list-item>
          </v-list>
        </v-col>

        <v-col cols="12" md="6">
          <v-list dense>
            <v-list-item>
              <v-list-item-icon>
                <v-icon color="primary">mdi-map-marker</v-icon>
              </v-list-item-icon>
              <v-list-item-content>
                <v-list-item-title class="font-weight-bold">Polling Booth</v-list-item-title>
                <v-list-item-subtitle>{{ voter.boothId?.name || 'N/A' }}</v-list-item-subtitle>
                <v-list-item-subtitle class="caption">{{ voter.boothId?.boothNumber || '' }}</v-list-item-subtitle>
              </v-list-item-content>
            </v-list-item>

            <v-list-item>
              <v-list-item-icon>
                <v-icon :color="statusColor">{{ statusIcon }}</v-icon>
              </v-list-item-icon>
              <v-list-item-content>
                <v-list-item-title class="font-weight-bold">Voting Status</v-list-item-title>
                <v-chip :color="statusColor" dark small>
                  {{ voter.hasVoted ? 'Already Voted' : 'Not Voted' }}
                </v-chip>
              </v-list-item-content>
            </v-list-item>

            <v-list-item v-if="voter.votedAt">
              <v-list-item-icon>
                <v-icon color="primary">mdi-clock</v-icon>
              </v-list-item-icon>
              <v-list-item-content>
                <v-list-item-title class="font-weight-bold">Voted At</v-list-item-title>
                <v-list-item-subtitle>{{ formatDateTime(voter.votedAt) }}</v-list-item-subtitle>
              </v-list-item-content>
            </v-list-item>
          </v-list>
        </v-col>
      </v-row>

       Address 
      <v-row class="mt-2">
        <v-col cols="12">
          <v-list-item>
            <v-list-item-icon>
              <v-icon color="primary">mdi-home</v-icon>
            </v-list-item-icon>
            <v-list-item-content>
              <v-list-item-title class="font-weight-bold">Address</v-list-item-title>
              <v-list-item-subtitle>{{ voter.address }}</v-list-item-subtitle>
            </v-list-item-content>
          </v-list-item>
        </v-col>
      </v-row>

       Warning for already voted 
      <v-alert
        v-if="voter.hasVoted"
        type="error"
        prominent
        class="mt-4"
      >
        <v-row align="center">
          <v-col class="grow">
            <div class="title">Voter Has Already Cast Their Vote</div>
            <div>This voter cannot vote again. Any attempt to verify will be flagged as fraud.</div>
          </v-col>
          <v-col class="shrink">
            <v-icon size="48">mdi-alert-circle</v-icon>
          </v-col>
        </v-row>
      </v-alert>
    </v-card-text>
  </v-card>
</template>

<script>
import moment from 'moment'

export default {
  name: 'VoterDetails',
  props: {
    voter: {
      type: Object,
      required: true
    }
  },
  computed: {
    statusColor() {
      return this.voter.hasVoted ? 'error' : 'success'
    },
    
    statusIcon() {
      return this.voter.hasVoted ? 'mdi-check-circle' : 'mdi-circle-outline'
    }
  },
  methods: {
    formatDate(date) {
      return moment(date).format('DD/MM/YYYY')
    },
    
    formatDateTime(date) {
      return moment(date).format('DD/MM/YYYY HH:mm:ss')
    }
  }
}
</script>
