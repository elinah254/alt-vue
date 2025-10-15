<template>
  <div class="min-h-screen bg-gradient-to-br from-[#1e2a47] via-[#2a3a60] to-[#1c253b] flex justify-center items-center p-8">
    <div class="backdrop-blur-md bg-[#fefefecc] text-[#2c2c4a] rounded-3xl shadow-2xl p-10 w-full max-w-4xl border border-[#ffffff33]">
      <h1 class="text-4xl font-semibold mb-6 text-center text-[#6a3cb0] drop-shadow-sm">
        My To-Do List 💫
      </h1>

      <!-- Todo Form -->
      <form @submit.prevent="addTodo" class="flex flex-col gap-3 mb-6">
        <input
          v-model="title"
          placeholder="Title"
          class="p-3 border border-[#d5c6ff] rounded-md focus:outline-none focus:ring-2 focus:ring-[#c1a3ff] bg-[#f9f5ff]"
        />
        <textarea
          v-model="description"
          placeholder="Description"
          class="p-3 border border-[#d5c6ff] rounded-md focus:outline-none focus:ring-2 focus:ring-[#c1a3ff] bg-[#f9f5ff]"
        ></textarea>
        <button
          type="submit"
          class="px-6 py-2 bg-gradient-to-r from-[#9f79ff] to-[#d07bff] hover:from-[#a87fff] hover:to-[#d78aff] text-white font-medium rounded-md shadow-md hover:shadow-lg transition"
        >
          Add Task
        </button>
      </form>

      <!-- Todo List -->
      <ul class="flex flex-col gap-3">
        <li
          v-for="todo in todos"
          :key="todo.id"
          class="p-4 border border-[#e6d8ff] rounded-md flex justify-between items-start bg-[#f9f5ff] hover:bg-[#f1e8ff] transition"
        >
          <div>
            <a
              :href="`/todos/${todo.id}`"
              class="font-semibold text-[#3f306d]"
            >
              {{ todo.title }}
            </a>
            <p class="text-sm text-[#6b579c] mt-1">{{ todo.description }}</p>
          </div>

          <div class="flex flex-col items-end gap-2">
            <label class="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                v-model="todo.completed"
                class="w-4 h-4 accent-[#a77bff]"
              />
              <span :class="todo.completed ? 'text-[#a48ad8] line-through' : ''">Done</span>
            </label>

            <div class="flex gap-2">
              <button
                @click="editTodo(todo)"
                class="px-3 py-1 bg-[#ede3ff] hover:bg-[#e0d3ff] text-[#5d3da0] rounded-md text-sm transition"
              >
                Edit
              </button>
              <button
                @click="deleteTodo(todo.id)"
                class="px-3 py-1 bg-gradient-to-r from-[#ff7f8a] to-[#ff4b63] hover:from-[#ff6a78] hover:to-[#f93354] text-white rounded-md text-sm transition"
              >
                Delete
              </button>
            </div>
          </div>
        </li>
      </ul>

      <div class="flex justify-between items-center mt-6 text-sm text-[#6b579c]">
        <span>{{ activeCount }} active</span>
        <div class="flex gap-2">
          <button
            @click="markAllDone"
            class="px-3 py-1 bg-gradient-to-r from-[#7bd68b] to-[#57c774] hover:from-[#6ed07e] hover:to-[#47b869] text-white rounded-md transition"
          >
            Mark All Done
          </button>
          <button
            @click="clearCompleted"
            class="px-3 py-1 bg-[#ede3ff] hover:bg-[#e0d3ff] text-[#5d3da0] rounded-md transition"
          >
            Clear Completed
          </button>
          <button
            @click="deleteAll"
            class="px-3 py-1 bg-gradient-to-r from-[#ff7f8a] to-[#ff4b63] hover:from-[#ff6a78] hover:to-[#f93354] text-white rounded-md transition"
          >
            Delete All
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

type Todo = {
  id: string
  title: string
  description: string
  completed: boolean
}

const todos = ref<Todo[]>([])
const title = ref('')
const description = ref('')

function addTodo() {
  if (!title.value.trim()) return
  todos.value.unshift({
    id: Date.now().toString(),
    title: title.value.trim(),
    description: description.value.trim(),
    completed: false,
  })
  title.value = ''
  description.value = ''
}

function deleteTodo(id: string) {
  todos.value = todos.value.filter((t) => t.id !== id)
}

function clearCompleted() {
  todos.value = todos.value.filter((t) => !t.completed)
}

function deleteAll() {
  todos.value = []
}

function markAllDone() {
  todos.value.forEach((t) => (t.completed = true))
}

function editTodo(todo: Todo) {
  title.value = todo.title
  description.value = todo.description
  deleteTodo(todo.id)
}

const activeCount = computed(() => todos.value.filter((t) => !t.completed).length)
</script>
