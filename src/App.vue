<template>
  <div :class="theme">
    <header class="p-4 border-b">
      <h1 class="text-2xl font-bold">Alt Todo (Vue)</h1>
      <button @click="toggleTheme" class="ml-4 px-2 py-1 border rounded">Toggle Theme</button>
    </header>

    <main class="p-4">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
const theme = ref('light')

function toggleTheme() {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
  document.documentElement.classList.toggle('dark', theme.value === 'dark')
}

// keep persisted preference (simple)
onMounted(() => {
  if (localStorage.getItem('theme') === 'dark') {
    theme.value = 'dark'
    document.documentElement.classList.add('dark')
  }
})
</script>

<style>
/* small fallback */
html.dark { background: #0f172a; color: #e5e7eb; }
</style>
