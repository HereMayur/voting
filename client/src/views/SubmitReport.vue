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
                  <v-text-field
                    v-model="form.title"
                    label="Report Title"
                    :rules="[v => !!v || 'Title is required', v => (v && v.length <= 200) || 'Title must be less than 200 characters']"
                    required
                  />
                </v-col>

                <v-col cols="12">
                  <v-select
                    v-model="form.category"
                    :items="reportCategories"
                    label="Report Category"
                    :rules="[v => !!v || 'Report category is required']"
                    required
                  />
                </v-col>
                
                <v-col cols="12">
                  <v-text-field
                    v-model="form.boothId"
                    label="Booth ID"
                    :rules="[v => !!v || 'Booth ID is required']"
                    required
                    hint="e.g., a valid MongoDB ID for a booth"
                  />
                </v-col>
                
                <v-col cols="12">
                  <v-textarea
                    v-model="form.description"
                    label="Description"
                    :rules="[v => !!v || 'Description is required', v => (v && v.length <= 2000) || 'Description must be less than 2000 characters']"
                    required
                    rows="4"
                  />
                </v-col>
                
                <v-col cols="12">
                  <v-file-input
                    v-model="form.evidence"
                    label="Upload Evidence (Images, Videos, Documents)"
                    multiple
                    accept="image/*,video/*,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    counter
                    show-size
                    chips
                    prepend-icon="mdi-paperclip"
                    hint="Max 5 files, each up to 5MB. Allowed types: JPG, PNG, GIF, PDF, DOC, DOCX, MP4, AVI, MOV."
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
        title: '',
        category: '',
        description: '',
        boothId: '',
        evidence: null,
        contactInfo: ''
      },
      reportCategories: [
        'fraud_suspicion',
        'technical_issue',
        'misconduct',
        'other'
      ],
    }
  },
  methods: {
    ...mapActions('reports', ['createReport']),
    
    async submitReport() {
      if (this.$refs.form.validate()) {
        this.submitting = true
        try {
          
          const payload = { ...this.form }
          if (!payload.contactInfo) {
            delete payload.contactInfo
          }

          await this.createReport(payload)
          this.$store.dispatch('showSuccess', 'Report submitted successfully')
          this.resetForm()
          this.$router.push('/reports')
        } catch (error) {
          this.$store.dispatch('showError', error.response?.data?.message || 'Failed to submit report')
        } finally {
          this.submitting = false
        }
      }
    },
    
    resetForm() {
      this.$refs.form.reset()
      this.form = {
        title: '',
        category: '',
        description: '',
        boothId: '',
        evidence: null,
        contactInfo: ''
      }
    }
  }
}
</script>
