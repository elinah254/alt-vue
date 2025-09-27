<template>
  <li class="p-3 border rounded flex justify-between items-start gap-4">
    <div>
      <a :href="`/todos/${todo.id}`" class="font-semibold">{{ todo.title }}</a>
      <p class="text-sm">{{ todo.description }}</p>
    </div>
    <div class="flex flex-col items-end gap-2">
      <label class="flex items-center gap-2">
        <input type="checkbox" v-model="localCompleted" @change="toggle" />
        <span>Done</span>
      </label>
      <div class="flex gap-2">
        <button @click="$emit('edit', todo)" class="px-2 py-1 border rounded">Edit</button>
        <button @click="$emit('delete', todo.id)" class="px-2 py-1 border rounded">Delete</button>
      </div>
    </div>
  </li>
</template>

<script setup>
import { ref, watch } from 'vue'
const props = defineProps({ todo: Object })
const emit = defineEmits(['toggle', 'delete', 'edit'])
const localCompleted = ref(!!props.todo.completed)

watch(localCompleted, (v) => {
  emit('toggle', { id: props.todo.id, completed: v })
})
</script>

<style scoped>
/* reuse existing TodoItem.module.css if needed */
</style>
