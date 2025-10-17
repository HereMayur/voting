<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <h1 class="text-h4 mb-6">Settings</h1>
        
        <v-card>
          <v-card-title>
            <span class="text-h6">User Settings</span>
          </v-card-title>
          
          <v-card-text>
            <v-form ref="form" v-model="valid">
              <v-row>
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="userProfile.name"
                    label="Full Name"
                    :rules="[v => !!v || 'Name is required']"
                    required
                  />
                </v-col>
                
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="userProfile.email"
                    label="Email"
                    :rules="emailRules"
                    required
                  />
                </v-col>
                
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="userProfile.phone"
                    label="Phone Number"
                    :rules="phoneRules"
                  />
                </v-col>
                
                <v-col cols="12" md="6">
                  <v-select
                    v-model="userProfile.role"
                    :items="roles"
                    label="Role"
                    disabled
                  />
                </v-col>
                
                <v-col cols="12">
                  <v-textarea
                    v-model="userProfile.bio"
                    label="Bio"
                    rows="3"
                    hint="Tell us about yourself"
                  />
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
          
          <v-card-actions>
            <v-spacer />
            <v-btn
              color="primary"
              :disabled="!valid"
              :loading="saving"
              @click="saveSettings"
            >
              Save Changes
            </v-btn>
          </v-card-actions>
        </v-card>
        
        <!-- Password Change Section -->
        <v-card class="mt-6">
          <v-card-title>
            <span class="text-h6">Change Password</span>
          </v-card-title>
          
          <v-card-text>
            <v-form ref="passwordForm" v-model="passwordValid">
              <v-row>
                <v-col cols="12">
                  <v-text-field
                    v-model="passwordForm.currentPassword"
                    label="Current Password"
                    type="password"
                    :rules="[v => !!v || 'Current password is required']"
                    required
                  />
                </v-col>
                
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="passwordForm.newPassword"
                    label="New Password"
                    type="password"
                    :rules="passwordRules"
                    required
                  />
                </v-col>
                
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="passwordForm.confirmPassword"
                    label="Confirm New Password"
                    type="password"
                    :rules="confirmPasswordRules"
                    required
                  />
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
          
          <v-card-actions>
            <v-spacer />
            <v-btn
              color="primary"
              :disabled="!passwordValid"
              :loading="changingPassword"
              @click="changePassword"
            >
              Change Password
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'

export default {
  name: 'Settings',
  data() {
    return {
      valid: false,
      passwordValid: false,
      saving: false,
      changingPassword: false,
      userProfile: {
        name: '',
        email: '',
        phone: '',
        role: '',
        bio: ''
      },
      passwordForm: {
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      },
      roles: [
        { text: 'Admin', value: 'admin' },
        { text: 'Officer', value: 'officer' },
        { text: 'Public', value: 'public' }
      ],
      emailRules: [
        v => !!v || 'Email is required',
        v => /.+@.+\..+/.test(v) || 'Email must be valid'
      ],
      phoneRules: [
        v => !v || /^[\+]?[1-9][\d]{0,15}$/.test(v) || 'Phone number must be valid'
      ],
      passwordRules: [
        v => !!v || 'Password is required',
        v => (v && v.length >= 6) || 'Password must be at least 6 characters'
      ]
    }
  },
  computed: {
    ...mapGetters('auth', ['user']),
    
    confirmPasswordRules() {
      return [
        v => !!v || 'Please confirm password',
        v => v === this.passwordForm.newPassword || 'Passwords do not match'
      ]
    }
  },
  created() {
    this.loadUserProfile()
  },
  methods: {
    ...mapActions('auth', ['updateProfile', 'changePassword']),
    
    loadUserProfile() {
      if (this.user) {
        this.userProfile = { ...this.user }
      }
    },
    
    async saveSettings() {
      if (this.$refs.form.validate()) {
        this.saving = true
        try {
          await this.updateProfile(this.userProfile)
          this.$store.dispatch('showSuccess', 'Profile updated successfully')
        } catch (error) {
          this.$store.dispatch('showError', 'Failed to update profile')
        } finally {
          this.saving = false
        }
      }
    },
    
    async changePassword() {
      if (this.$refs.passwordForm.validate()) {
        this.changingPassword = true
        try {
          await this.changePassword(this.passwordForm)
          this.$store.dispatch('showSuccess', 'Password changed successfully')
          this.passwordForm = {
            currentPassword: '',
            newPassword: '',
            confirmPassword: ''
          }
          this.$refs.passwordForm.reset()
        } catch (error) {
          this.$store.dispatch('showError', 'Failed to change password')
        } finally {
          this.changingPassword = false
        }
      }
    }
  }
}
</script>
