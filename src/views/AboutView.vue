<script setup lang="ts">
const appVersion = __APP_VERSION__
</script>

<template>
  <section class="space-y-4">
    <h1 class="text-3xl font-bold tracking-tight">About</h1>
    <p class="max-w-2xl text-gray-600 dark:text-gray-300">
      This view is lazy-loaded as its own chunk. Add another route by appending one entry to
      <code class="rounded bg-gray-100 px-1 py-0.5 text-sm dark:bg-gray-800"
        >src/router/index.ts</code
      >.
    </p>
    <p class="text-sm text-gray-500 dark:text-gray-400">Build version: {{ appVersion }}</p>
  </section>
</template>
