<template>
  <v-container fluid>
    <PublicHeader />
    <h2 class="text-h5 mb-4">Welcome, {{ user?.name || 'Citizen' }}</h2>
    
    <v-row>
      <v-col cols="12" md="6">
        <PublicStatsView />
      </v-col>
      <v-col cols="12" md="6">
        <PublicReportsView />
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import { mapGetters } from 'vuex'
import PublicHeader from '@/components/PublicHeader.vue'
import PublicReportsView from '@/components/PublicReportsView.vue'
import PublicStatsView from '@/components/PublicStatsView.vue'

export default {
  name: 'PublicDashboard',
  components: {
    PublicHeader,
    PublicReportsView,
    PublicStatsView
  },
  data() {
    return {

    }
  },
  computed: { ...mapGetters('auth', ['user']) },
  methods: {

  }
}
</script>




