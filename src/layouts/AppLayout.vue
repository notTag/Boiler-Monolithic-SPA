<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'

import { useTheme } from '@/composables/useTheme'
import { features } from '@/config/features'
import type { NavLink } from '@/types'

const { theme, toggleTheme } = useTheme()

const navLinks: NavLink[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
]

const appVersion = __APP_VERSION__
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <header
      class="sticky top-0 z-10 border-b border-gray-200 bg-white/80 backdrop-blur dark:border-gray-800 dark:bg-gray-950/80"
    >
      <div class="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <RouterLink to="/" class="text-brand-600 dark:text-brand-400 text-lg font-semibold">
          WebStackBoiler
        </RouterLink>
        <nav class="flex items-center gap-1">
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="rounded-md px-3 py-1.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white"
            active-class="bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-white"
          >
            {{ link.label }}
          </RouterLink>
          <button
            v-if="features.themeToggle"
            type="button"
            class="ml-2 rounded-md border border-gray-200 px-3 py-1.5 text-sm font-medium transition-colors hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
            :aria-label="`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`"
            @click="toggleTheme"
          >
            {{ theme === 'dark' ? '☀️ Light' : '🌙 Dark' }}
          </button>
        </nav>
      </div>
    </header>

    <main class="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
      <RouterView />
    </main>

    <footer
      class="border-t border-gray-200 py-4 text-center text-sm text-gray-500 dark:border-gray-800 dark:text-gray-400"
    >
      WebStackBoiler · v{{ appVersion }}
    </footer>
  </div>
</template>
