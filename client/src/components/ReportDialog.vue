<template>
  <v-dialog v-model="dialog" max-width="600px" persistent>
    <v-card>
      <v-card-title class="headline primary white--text">
        <v-icon left color="white">mdi-alert-circle</v-icon>
        Report Election Irregularity
      </v-card-title>

      <v-form ref="form" v-model="valid" lazy-validation>
        <v-card-text class="pt-6">
          <v-row>
            <v-col cols="12">
              <v-select
                v-model="form.type"
                :items="reportTypes"
                label="Type of Issue"
                required
                :rules="[v => !!v || 'Please select issue type']"
                prepend-icon="mdi-format-list-bulleted-type"
              ></v-select>
            </v-col>

            <v-col cols="12" md="6">
              <v-text-field
                v-model="form.location"
                label="Polling Location"
                required
                :rules="[v => !!v || 'Location is required']"
                prepend-icon="mdi-map-marker"
              ></v-text-field>
            </v-col>

            <v-col cols="12" md="6">
              <v-text-field
                v-model="form.boothNumber"
                label="Booth Number (Optional)"
                prepend-icon="mdi-home"
              ></v-text-field>
            </v-col>

            <v-col cols="12">
              <v-textarea
                v-model="form.description"
                label="Detailed Description"
                required
                :rules="[v => !!v || 'Description is required', v => (v && v.length >= 20) || 'Please provide more details (min 20 characters)']"
                prepend-icon="mdi-text"
                rows="4"
                counter="500"
                maxlength="500"
              ></v-textarea>
            </v-col>

            <!-- Removed Evidence (Photos/Videos) section -->
            <!--
            <v-col cols="12">
              <v-file-input
                v-model="form.evidence"
                label="Evidence (Photos/Videos)"
                multiple
                accept="image/*,video/*"
                prepend-icon="mdi-camera"
                show-size
                chips
                :rules="fileRules"
              ></v-file-input>
              <v-alert
                type="info"
                dense
                text
                class="mt-2"
              >
                <small>Optional: Upload photos or videos as evidence. Max 5MB per file.</small>
              </v-alert>
            </v-col>
            -->

            <v-col cols="12">
              <v-text-field
                v-model="form.contactInfo"
                label="Contact Information (Optional)"
                hint="Phone or email for follow-up (kept confidential)"
                persistent-hint
                prepend-icon="mdi-phone"
              ></v-text-field>
            </v-col>

            <v-col cols="12">
              <v-checkbox
                v-model="form.anonymous"
                label="Submit anonymously"
                color="primary"
              ></v-checkbox>
            </v-col>
          </v-row>
        </v-card-text>

        <v-card-actions class="px-6 pb-6">
          <v-spacer></v-spacer>
          <v-btn
            text
            @click="closeDialog"
            :disabled="loading"
          >
            Cancel
          </v-btn>
          <v-btn
            color="primary"
            @click="submitReport"
            :loading="loading"
            :disabled="!valid"
          >
            <v-icon left>mdi-send</v-icon>
            Submit Report
          </v-btn>
        </v-card-actions>
      </v-form>
    </v-card>
  </v-dialog>
</template>

<script>
import { mapState, mapActions } from 'vuex'

export default {
  name: 'ReportDialog',
  props: {
    value: Boolean
  },
  data() {
    return {
      valid: false,
      form: {
        type: '',
        location: '',
        boothNumber: '',
        description: '',
        // evidence: [], // Removed evidence field
        contactInfo: '',
        anonymous: false
      },
      reportTypes: [
        { text: 'Voter Intimidation', value: 'intimidation' },
        { text: 'Equipment Malfunction', value: 'equipment' },
        { text: 'Long Wait Times', value: 'delays' },
        { text: 'Improper Procedures', value: 'procedures' },
        { text: 'Accessibility Issues', value: 'accessibility' },
        { text: 'Ballot Issues', value: 'ballot' },
        { text: 'Staff Misconduct', value: 'misconduct' },
        { text: 'Other', value: 'other' }
      ],
      // Removed fileRules
      /*
      fileRules: [
        files => !files || files.length <= 5 || 'Maximum 5 files allowed',
        files => !files || files.every(file => file.size <= 5000000) || 'File size must be less than 5MB'
      ]
      */
    }
  },
  computed: {
    ...mapState('reports', ['submitLoading']),
    dialog: {
      get() {
        return this.value
      },
      set(value) {
        this.$emit('input', value)
      }
    },
    loading() {
      return this.submitLoading
    }
  },
  methods: {
    ...mapActions('reports', ['submitReport']),
    
    async submitReport() {
      if (this.$refs.form.validate()) {
        try {
          const payload = { ...this.form }
          // Ensure evidence is not sent if removed from form
          delete payload.evidence
          
          await this.submitReport(payload)
          this.$emit('submitted')
          this.resetForm()
        } catch (error) {
          // Error handled by store
        }
      }
    },

    closeDialog() {
      this.dialog = false
      this.resetForm()
    },

    resetForm() {
      this.$refs.form?.reset()
      this.form = {
        type: '',
        location: '',
        boothNumber: '',
        description: '',
        // evidence: [], // Removed evidence field
        contactInfo: '',
        anonymous: false
      }
    }
  }
}
</script>
