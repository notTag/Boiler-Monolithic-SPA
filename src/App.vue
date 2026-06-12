<script setup lang="ts">
import AppLayout from '@/layouts/AppLayout.vue'
import { useTheme } from '@/composables/useTheme'

// Initialise theme reactivity (the no-flash guard already set the initial class).
useTheme()
</script>

<template>
  <AppLayout />
</template>
