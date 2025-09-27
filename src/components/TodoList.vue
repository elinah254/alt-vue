<template>
  <ul class="flex flex-col gap-2">
    <TodoItem
      v-for="todo in todos"
      :key="todo.id"
      :todo="todo"
      @toggle="onToggleComplete"
      @delete="onDelete"
      @edit="onEdit"
    />
  </ul>
</template>

<script setup>
import TodoItem from './TodoItem.vue'
const props = defineProps({
  todos: { type: Array, default: () => [] },
})
const emit = defineEmits(['toggleComplete', 'delete', 'edit'])

function onToggleComplete(payload) {
  emit('toggleComplete', payload)
}
function onDelete(id) {
  emit('delete', id)
}
function onEdit(todo) {
  emit('edit', todo)
}
</script>
