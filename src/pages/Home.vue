<template>
  <div
    class="min-h-screen bg-gradient-to-br from-[#f8e8ff] via-[#e0f7ff] to-[#fff8e1] flex flex-col items-center py-10 px-5"
  >
    <div
      class="w-full max-w-2xl bg-[#ffffffdd] backdrop-blur-md shadow-2xl rounded-3xl border border-[#ffffff44] p-8"
    >
      <h1 class="text-3xl font-bold text-center mb-6 text-[#5a2ea6]">
        🌼 My Colorful Todo App
      </h1>

      <!-- Add Todo Section -->
      <section class="mb-6">
        <AddTodo @add="addTodo" />
      </section>

      <!-- Todo List Section -->
      <section>
        <h2 class="text-xl font-semibold mb-3 text-[#2c2c4a]">Your Todos</h2>
        <TodoList
          :todos="todos"
          @toggleComplete="toggleComplete"
          @delete="deleteTodo"
          @edit="editTodo"
        />
      </section>
    </div>

    <!-- Floating Chat Button -->
    <router-link
      to="/chat"
      class="fixed bottom-6 right-6 bg-gradient-to-r from-[#9f79ff] to-[#d07bff] text-white font-medium px-5 py-3 rounded-full shadow-lg hover:scale-105 transition-all duration-300"
    >
      💬 Chat
    </router-link>
  </div>
</template>

<script setup>
import { ref } from "vue";
import AddTodo from "../components/AddTodo.vue";
import TodoList from "../components/TodoList.vue";

const todos = ref([
  { id: 1, title: "Sample todo", description: "This is a migrated item", completed: false },
]);

function addTodo(payload) {
  const id = Date.now();
  todos.value.unshift({ id, ...payload, completed: false });
}

function toggleComplete({ id, completed }) {
  const t = todos.value.find((x) => x.id === id);
  if (t) t.completed = completed;
}

function deleteTodo(id) {
  todos.value = todos.value.filter((x) => x.id !== id);
}

function editTodo(todo) {
  const t = todos.value.find((x) => x.id === todo.id);
  if (t) Object.assign(t, todo);
}
</script>
