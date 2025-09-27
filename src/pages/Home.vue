<template>
  <div class="max-w-2xl mx-auto">
    <section class="mb-4">
      <AddTodo @add="addTodo" />
    </section>

    <section>
      <h2 class="text-xl font-semibold mb-2">Todos</h2>
      <TodoList :todos="todos" @toggleComplete="toggleComplete" @delete="deleteTodo" @edit="editTodo" />
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import AddTodo from '../components/AddTodo.vue'
import TodoList from '../components/TodoList.vue'

const todos = ref([
  { id: 1, title: 'Sample todo', description: 'This is a migrated item', completed: false },
])

function addTodo(payload) {
  const id = Date.now()
  todos.value.unshift({ id, ...payload, completed: false })
}

function toggleComplete({ id, completed }) {
  const t = todos.value.find(x => x.id === id)
  if (t) t.completed = completed
}

function deleteTodo(id) {
  todos.value = todos.value.filter(x => x.id !== id)
}

function editTodo(todo) {
  const t = todos.value.find(x => x.id === todo.id)
  if (t) Object.assign(t, todo)
}
</script>
