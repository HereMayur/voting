<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" md="8">
        <v-card>
          <v-card-title>
            <h2 class="text-h5">Submit Report</h2>
          </v-card-title>
          
          <v-card-text>
            <v-form ref="form" v-model="valid" lazy-validation>
              <v-row>
                <v-col cols="12">
                  <v-select
                    v-model="form.type"
                    :items="reportTypes"
                    label="Report Type"
                    :rules="[v => !!v || 'Report type is required']"
                    required
                  />
                </v-col>
                
                <v-col cols="12">
                  <v-select
                    v-model="form.severity"
                    :items="severityLevels"
                    label="Severity Level"
                    :rules="[v => !!v || 'Severity level is required']"
                    required
                  />
                </v-col>
                
                <v-col cols="12">
                  <v-textarea
                    v-model="form.description"
                    label="Description"
                    :rules="[v => !!v || 'Description is required']"
                    required
                    rows="4"
                  />
                </v-col>
                
                <v-col cols="12">
                  <v-text-field
                    v-model="form.location"
                    label="Location"
                    :rules="[v => !!v || 'Location is required']"
                    required
                  />
                </v-col>
                
                <v-col cols="12">
                  <v-text-field
                    v-model="form.contactInfo"
                    label="Contact Information (Optional)"
                    hint="Phone number or email for follow-up"
                  />
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
          
          <v-card-actions>
            <v-spacer />
            <v-btn
              color="grey"
              text
              @click="resetForm"
            >
              Reset
            </v-btn>
            <v-btn
              color="primary"
              :disabled="!valid"
              :loading="submitting"
              @click="submitReport"
            >
              Submit Report
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import { mapActions } from 'vuex'

export default {
  name: 'SubmitReport',
  data() {
    return {
      valid: false,
      submitting: false,
      form: {
        type: '',
        severity: '',
        description: '',
        location: '',
        contactInfo: ''
      },
      reportTypes: [
        'Voter Fraud',
        'Intimidation',
        'Technical Issues',
        'Unauthorized Access',
        'Other'
      ],
      severityLevels: [
        { text: 'Low', value: 'low' },
        { text: 'Medium', value: 'medium' },
        { text: 'High', value: 'high' }
      ]
    }
  },
  methods: {
    ...mapActions('reports', ['createReport']),
    
    async submitReport() {
      if (this.$refs.form.validate()) {
        this.submitting = true
        try {
          await this.createReport(this.form)
          this.$store.dispatch('showSuccess', 'Report submitted successfully')
          this.resetForm()
          this.$router.push('/reports')
        } catch (error) {
          this.$store.dispatch('showError', 'Failed to submit report')
        } finally {
          this.submitting = false
        }
      }
    },
    
    resetForm() {
      this.$refs.form.reset()
      this.form = {
        type: '',
        severity: '',
        description: '',
        location: '',
        contactInfo: ''
      }
    }
  }
}
</script>
