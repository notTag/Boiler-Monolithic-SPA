<script setup lang="ts">
import { useCounterStore } from '@/stores/counter'

const counter = useCounterStore()
</script>

<template>
  <div
    class="rounded-xl border border-gray-200 bg-gray-50 p-6 dark:border-gray-800 dark:bg-gray-900"
  >
    <h2 class="text-sm font-semibold tracking-wide text-gray-500 uppercase dark:text-gray-400">
      Pinia demo store
    </h2>
    <p class="mt-2 text-4xl font-bold tabular-nums" data-testid="count">{{ counter.count }}</p>
    <p class="text-sm text-gray-500 dark:text-gray-400">doubled: {{ counter.doubled }}</p>

    <div class="mt-4 flex gap-2">
      <button
        type="button"
        class="bg-brand-600 hover:bg-brand-700 rounded-md px-3 py-1.5 text-sm font-medium text-white transition-colors"
        @click="counter.increment"
      >
        Increment
      </button>
      <button
        type="button"
        class="rounded-md border border-gray-300 px-3 py-1.5 text-sm font-medium transition-colors hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
        @click="counter.decrement"
      >
        Decrement
      </button>
      <button
        type="button"
        class="rounded-md border border-gray-300 px-3 py-1.5 text-sm font-medium transition-colors hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
        @click="counter.reset"
      >
        Reset
      </button>
    </div>
  </div>
</template>
