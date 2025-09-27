<template>
  <div class="max-w-2xl mx-auto">
    <h2 class="text-xl font-semibold mb-2">Todo detail</h2>
    <div v-if="todo">
      <h3 class="font-bold">{{ todo.title }}</h3>
      <p>{{ todo.description }}</p>
      <p>Status: {{ todo.completed ? 'Done' : 'Open' }}</p>
    </div>
    <div v-else>
      <p>Loading...</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const id = route.params.id
const todo = ref(null)

onMounted(() => {
  // naive local lookup — replace with API call if desired
  const stored = [{ id: 1, title: 'Sample todo', description: 'This is a migrated item', completed: false }]
  todo.value = stored.find(t => String(t.id) === String(id)) || null
})
</script>
