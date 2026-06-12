<script setup lang="ts">
import DemoCounter from '@/components/DemoCounter.vue'
import { features } from '@/config/features'
</script>

<template>
  <section class="space-y-6">
    <div>
      <h1 class="text-3xl font-bold tracking-tight">Welcome 👋</h1>
      <p class="mt-2 max-w-2xl text-gray-600 dark:text-gray-300">
        A monolithic Vue 3.5 SPA starter — Vite, Tailwind 4, Pinia, vue-router and TypeScript, wired
        and green out of the box. Edit
        <code class="rounded bg-gray-100 px-1 py-0.5 text-sm dark:bg-gray-800"
          >src/views/HomeView.vue</code
        >
        to begin.
      </p>
    </div>

    <DemoCounter v-if="features.demoCounter" />
  </section>
</template>
