<template>
  <v-navigation-drawer :value="value" app temporary @input="$emit('input', $event)">
    <v-list dense nav>
      <v-list-item
        v-for="item in items"
        :key="item.to"
        :to="item.to"
        link
        @click="$emit('input', false)"
      >
        <v-list-item-icon>
          <v-icon>{{ item.icon }}</v-icon>
        </v-list-item-icon>
        <v-list-item-content>
          <v-list-item-title>{{ item.title }}</v-list-item-title>
        </v-list-item-content>
      </v-list-item>
    </v-list>
  </v-navigation-drawer>
</template>

<script>
export default {
  name: 'Sidebar',
  props: {
    value: { type: Boolean, default: false },
    items: { type: Array, default: () => [] }
  }
}
</script>

<style scoped>
</style>


