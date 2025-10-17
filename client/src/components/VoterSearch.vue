<template>
  <v-card outlined>
    <v-card-text>
      <v-form ref="searchForm" @submit.prevent="searchVoters">
        <v-row>
          <v-col cols="12" md="6">
            <v-text-field
              v-model="searchParams.epic"
              label="EPIC Number"
              prepend-icon="mdi-card-account-details"
              :rules="epicRules"
              counter="10"
              outlined
              clearable
              @input="onEpicInput"
            />
          </v-col>
          
          <v-col cols="12" md="6">
            <v-text-field
              v-model="searchParams.name"
              label="Voter Name"
              prepend-icon="mdi-account"
              outlined
              clearable
            />
          </v-col>
        </v-row>

        <v-row>
          <v-col cols="12" md="6">
            <v-btn
              :loading="loading"
              :disabled="!canSearch"
              color="primary"
              large
              type="submit"
              block
            >
              <v-icon left>mdi-magnify</v-icon>
              Search Voters
            </v-btn>
          </v-col>
          
          <v-col cols="12" md="6">
            <v-btn
              outlined
              large
              block
              @click="clearSearch"
            >
              <v-icon left>mdi-refresh</v-icon>
              Clear Search
            </v-btn>
          </v-col>
        </v-row>
      </v-form>

       Search Results 
      <div v-if="searchResults.length > 0" class="mt-6">
        <h4 class="mb-3">Search Results ({{ searchResults.length }})</h4>
        
        <v-data-table
          :headers="headers"
          :items="searchResults"
          :loading="loading"
          class="elevation-1"
          @click:row="selectVoter"
        >
          <template v-slot:item.hasVoted="{ item }">
            <v-chip
              :color="item.hasVoted ? 'error' : 'success'"
              dark
              small
            >
              {{ item.hasVoted ? 'Already Voted' : 'Not Voted' }}
            </v-chip>
          </template>
          
          <template v-slot:item.actions="{ item }">
            <v-btn
              :disabled="item.hasVoted"
              color="primary"
              small
              @click.stop="selectVoter(item)"
            >
              Select
            </v-btn>
          </template>
        </v-data-table>
      </div>

       No Results 
      <v-alert
        v-if="searchPerformed && searchResults.length === 0 && !loading"
        type="info"
        outlined
        class="mt-4"
      >
        No voters found matching your search criteria.
      </v-alert>

       Error Message 
      <v-alert
        v-if="error"
        type="error"
        dismissible
        class="mt-4"
        @input="clearError"
      >
        {{ error }}
      </v-alert>
    </v-card-text>
  </v-card>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'

export default {
  name: 'VoterSearch',
  data() {
    return {
      searchParams: {
        epic: '',
        name: ''
      },
      searchPerformed: false,
      headers: [
        { text: 'EPIC Number', value: 'epic', sortable: true },
        { text: 'Name', value: 'name', sortable: true },
        { text: 'Status', value: 'hasVoted', sortable: false },
        { text: 'Actions', value: 'actions', sortable: false }
      ],
      epicRules: [
        v => !v || v.length <= 10 || 'EPIC number must be 10 characters or less',
        v => !v || /^[A-Z0-9]+$/.test(v) || 'EPIC number must contain only letters and numbers'
      ]
    }
  },
  computed: {
    ...mapGetters('voters', ['searchResults', 'loading', 'error']),
    
    canSearch() {
      return this.searchParams.epic.length >= 3 || this.searchParams.name.length >= 3
    }
  },
  methods: {
    ...mapActions('voters', ['searchVoters']),
    
    async searchVoters() {
      if (!this.canSearch) return
      
      const result = await this.$store.dispatch('voters/searchVoters', this.searchParams)
      this.searchPerformed = true
      
      if (result.success && result.data.length === 1) {
        // Auto-select if only one result
        this.selectVoter(result.data[0])
      }
    },
    
    selectVoter(voter) {
      this.$emit('voter-selected', voter)
    },
    
    clearSearch() {
      this.searchParams = { epic: '', name: '' }
      this.$store.commit('voters/SET_SEARCH_RESULTS', [])
      this.searchPerformed = false
      this.clearError()
    },
    
    clearError() {
      this.$store.commit('voters/SET_ERROR', null)
    },
    
    onEpicInput(value) {
      if (value) {
        this.searchParams.epic = value.toUpperCase()
      }
    }
  }
}
</script>

<style scoped>
.v-data-table tbody tr {
  cursor: pointer;
}

.v-data-table tbody tr:hover {
  background-color: rgba(0, 0, 0, 0.04);
}
</style>
