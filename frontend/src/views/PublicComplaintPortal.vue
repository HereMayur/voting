<template>
  <v-container fluid>
    <!-- Header -->
    <v-row>
      <v-col cols="12">
        <v-card color="success" dark class="mb-4">
          <v-card-text class="pa-6">
            <v-row align="center">
              <v-col>
                <h2 class="display-1 font-weight-light">
                  Public Complaint Portal
                </h2>
                <p class="subtitle-1 mb-0">
                  Report voting irregularities and fraud anonymously
                </p>
              </v-col>
              <v-col cols="auto">
                <v-icon size="64">mdi-account-alert</v-icon>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Complaint Form -->
    <v-row>
      <v-col cols="12" md="8">
        <v-card>
          <v-card-title>
            <v-icon left color="primary">mdi-file-document-edit</v-icon>
            Submit Complaint
          </v-card-title>
          <v-card-text>
            <v-form ref="complaintForm" v-model="formValid">
              <v-row>
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="complaint.boothId"
                    label="Booth ID (Optional)"
                    placeholder="e.g., BOOTH001"
                    outlined
                    prepend-icon="mdi-domain"
                  />
                </v-col>
                
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="complaint.location"
                    label="Location"
                    placeholder="e.g., Connaught Place, New Delhi"
                    :rules="locationRules"
                    outlined
                    prepend-icon="mdi-map-marker"
                    required
                  />
                </v-col>
              </v-row>
              
              <v-row>
                <v-col cols="12" md="6">
                  <v-select
                    v-model="complaint.type"
                    :items="complaintTypes"
                    label="Complaint Type"
                    :rules="typeRules"
                    outlined
                    prepend-icon="mdi-alert-circle"
                    required
                  />
                </v-col>
                
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="complaint.timestamp"
                    label="Incident Time"
                    type="datetime-local"
                    :rules="timestampRules"
                    outlined
                    prepend-icon="mdi-clock"
                    required
                  />
                </v-col>
              </v-row>
              
              <v-textarea
                v-model="complaint.description"
                label="Description"
                placeholder="Please describe the incident in detail..."
                :rules="descriptionRules"
                outlined
                rows="4"
                prepend-icon="mdi-text"
                required
              />
              
              <!-- File Upload -->
              <v-card outlined class="pa-4 mb-4">
                <v-card-title class="pa-0 mb-3">
                  <v-icon left color="primary">mdi-camera</v-icon>
                  Evidence (Photos/Videos)
                </v-card-title>
                <v-file-input
                  v-model="complaint.files"
                  multiple
                  accept="image/*,video/*"
                  label="Upload photos or videos"
                  prepend-icon="mdi-camera"
                  show-size
                  counter
                />
                <p class="text-caption text--secondary">
                  Upload photos or videos as evidence. Files are encrypted and stored securely.
                </p>
              </v-card>
              
              <!-- Anonymous Option -->
              <v-checkbox
                v-model="complaint.anonymous"
                label="Submit anonymously"
                color="primary"
              />
              
              <v-text-field
                v-if="!complaint.anonymous"
                v-model="complaint.contact"
                label="Contact Information (Optional)"
                placeholder="Email or phone number"
                outlined
                prepend-icon="mdi-contact-mail"
              />
              
              <v-btn
                color="primary"
                large
                @click="submitComplaint"
                :disabled="!formValid"
                :loading="submitting"
                block
              >
                <v-icon left>mdi-send</v-icon>
                Submit Complaint
              </v-btn>
            </v-form>
          </v-card-text>
        </v-card>
      </v-col>
      
      <v-col cols="12" md="4">
        <v-card>
          <v-card-title>
            <v-icon left color="info">mdi-information</v-icon>
            Guidelines
          </v-card-title>
          <v-card-text>
            <v-list dense>
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="primary">mdi-check-circle</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Be Specific</v-list-item-title>
                  <v-list-item-subtitle>Provide detailed information</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
              
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="primary">mdi-check-circle</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Include Evidence</v-list-item-title>
                  <v-list-item-subtitle>Photos/videos help investigation</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
              
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="primary">mdi-check-circle</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Stay Anonymous</v-list-item-title>
                  <v-list-item-subtitle>Your identity is protected</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
              
              <v-list-item>
                <v-list-item-icon>
                  <v-icon color="primary">mdi-check-circle</v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title>Report Immediately</v-list-item-title>
                  <v-list-item-subtitle>Submit as soon as possible</v-list-item-subtitle>
                </v-list-item-content>
              </v-list-item>
            </v-list>
          </v-card-text>
        </v-card>
        
        <!-- Recent Complaints -->
        <v-card class="mt-4">
          <v-card-title>
            <v-icon left color="warning">mdi-history</v-icon>
            Recent Complaints
          </v-card-title>
          <v-card-text>
            <v-list dense>
              <v-list-item
                v-for="recent in recentComplaints"
                :key="recent.id"
              >
                <v-list-item-content>
                  <v-list-item-title>{{ recent.type }}</v-list-item-title>
                  <v-list-item-subtitle>{{ recent.location }}</v-list-item-subtitle>
                </v-list-item-content>
                <v-list-item-action>
                  <v-chip small :color="getStatusColor(recent.status)">
                    {{ recent.status }}
                  </v-chip>
                </v-list-item-action>
              </v-list-item>
            </v-list>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Success Dialog -->
    <v-dialog v-model="successDialog" max-width="500">
      <v-card>
        <v-card-title class="text-center">
          <v-icon size="64" color="success" class="mb-3">mdi-check-circle</v-icon>
          <h2>Complaint Submitted Successfully!</h2>
        </v-card-title>
        
        <v-card-text class="text-center">
          <p class="mb-4">
            Your complaint has been submitted and assigned tracking ID:
          </p>
          <v-chip large color="primary" outlined>
            {{ complaintId }}
          </v-chip>
          <p class="mt-4 text-caption">
            You can use this ID to track the status of your complaint.
          </p>
        </v-card-text>
        
        <v-card-actions>
          <v-spacer />
          <v-btn color="primary" @click="successDialog = false">
            Close
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script>
export default {
  name: 'PublicComplaintPortal',
  data() {
    return {
      formValid: false,
      submitting: false,
      successDialog: false,
      complaintId: '',
      complaint: {
        boothId: '',
        location: '',
        type: '',
        timestamp: '',
        description: '',
        files: [],
        anonymous: true,
        contact: ''
      },
      complaintTypes: [
        'Voter Intimidation',
        'Booth Capturing',
        'Fake Voting',
        'Technical Issues',
        'Officer Misconduct',
        'Equipment Malfunction',
        'Other'
      ],
      locationRules: [
        v => !!v || 'Location is required'
      ],
      typeRules: [
        v => !!v || 'Complaint type is required'
      ],
      timestampRules: [
        v => !!v || 'Incident time is required'
      ],
      descriptionRules: [
        v => !!v || 'Description is required',
        v => v.length >= 20 || 'Description must be at least 20 characters'
      ],
      recentComplaints: [
        {
          id: 1,
          type: 'Booth Capturing',
          location: 'Connaught Place',
          status: 'Under Investigation'
        },
        {
          id: 2,
          type: 'Technical Issues',
          location: 'Lajpat Nagar',
          status: 'Resolved'
        },
        {
          id: 3,
          type: 'Voter Intimidation',
          location: 'Rohini',
          status: 'Pending'
        }
      ]
    }
  },
  methods: {
    async submitComplaint() {
      if (!this.$refs.complaintForm.validate()) return
      
      this.submitting = true
      
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000))
        
        // Generate complaint ID
        this.complaintId = 'COMP-' + Math.random().toString(36).substr(2, 9).toUpperCase()
        
        // Show success dialog
        this.successDialog = true
        
        // Reset form
        this.$refs.complaintForm.reset()
        this.complaint = {
          boothId: '',
          location: '',
          type: '',
          timestamp: '',
          description: '',
          files: [],
          anonymous: true,
          contact: ''
        }
        
      } catch (error) {
        this.$store.dispatch('showError', 'Failed to submit complaint')
      } finally {
        this.submitting = false
      }
    },
    
    getStatusColor(status) {
      const colors = {
        'Under Investigation': 'warning',
        'Resolved': 'success',
        'Pending': 'info'
      }
      return colors[status] || 'grey'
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

