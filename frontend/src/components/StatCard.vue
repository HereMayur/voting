<template>
  <v-card :color="color" dark>
    <v-card-text class="pa-4">
      <v-row align="center">
        <v-col>
          <div class="subtitle-2 mb-1">{{ title }}</div>
          <div class="display-1 font-weight-bold">{{ value }}</div>
        </v-col>
        <v-col cols="auto">
          <v-icon size="40">{{ icon }}</v-icon>
        </v-col>
      </v-row>
    </v-card-text>
  </v-card>
</template>

<script>
export default {
  name: 'StatCard',
  props: {
    title: {
      type: String,
      required: true
    },
    value: {
      type: [String, Number],
      required: true
    },
    icon: {
      type: String,
      required: true
    },
    color: {
      type: String,
      default: 'primary'
    }
  }
}
</script>
