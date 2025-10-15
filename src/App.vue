<template>
  <div class="min-h-screen bg-gradient-to-br from-[#1e2a47] via-[#2a3a60] to-[#1c253b] flex justify-center items-center p-8">
    <div class="backdrop-blur-md bg-[#fefefecc] text-[#2c2c4a] rounded-3xl shadow-2xl p-10 w-full max-w-4xl border border-[#ffffff33]">
      <h1 class="text-4xl font-semibold mb-6 text-center text-[#6a3cb0] drop-shadow-sm">
        My To-Do List 💫
      </h1>

      <form @submit.prevent="addTodo" class="flex gap-2 mb-6">
        <input
          v-model="text"
          placeholder="Add a new task..."
          class="flex-1 px-4 py-2 border border-[#d5c6ff] rounded-md focus:outline-none focus:ring-2 focus:ring-[#c1a3ff] bg-[#f9f5ff]"
        />
        <button
          type="submit"
          class="px-6 py-2 bg-gradient-to-r from-[#9f79ff] to-[#d07bff] hover:from-[#a87fff] hover:to-[#d78aff] text-white font-medium rounded-md shadow-md hover:shadow-lg transition"
        >
          Add
        </button>
      </form>

      <div class="flex items-center justify-between mb-4 text-sm flex-wrap">
        <div class="flex gap-2">
          <button
            v-for="f in filters"
            :key="f"
            @click="setFilter(f)"
            :class="[
              'px-3 py-1 rounded-md transition',
              filter === f
                ? 'bg-gradient-to-r from-[#8f5fff] to-[#c075ff] text-white'
                : 'bg-[#ede3ff] hover:bg-[#e0d3ff] text-[#5d3da0]'
            ]"
          >
            {{ f[0].toUpperCase() + f.slice(1) }}
          </button>
        </div>
        <span class="text-[#6b579c]">{{ activeCount }} left</span>
      </div>

      <ul class="divide-y divide-[#e6d8ff]">
        <li
          v-for="todo in paginatedTodos"
          :key="todo.id"
          class="flex items-center justify-between py-3 px-2 hover:bg-[#f1e8ff] rounded-md transition"
        >
          <div class="flex items-center gap-3">
            <input
              type="checkbox"
              v-model="todo.completed"
              class="w-4 h-4 accent-[#a77bff]"
            />
            <span
              :class="todo.completed ? 'line-through text-[#a48ad8]' : 'text-[#3f306d]'"
            >
              {{ todo.text }}
            </span>
          </div>
          <button
            @click="deleteTodo(todo.id)"
            class="text-[#e77291] hover:text-[#ff4d78] text-sm transition"
          >
            Delete
          </button>
        </li>
      </ul>

      <div class="flex flex-wrap justify-between items-center mt-6 gap-3 text-sm">
        <button @click="clearCompleted" class="px-3 py-1 bg-[#ede3ff] hover:bg-[#e0d3ff] text-[#5d3da0] rounded-md transition">
          Clear Completed
        </button>
        <button @click="markAllDone" class="px-3 py-1 bg-gradient-to-r from-[#7bd68b] to-[#57c774] hover:from-[#6ed07e] hover:to-[#47b869] text-white rounded-md transition">
          Mark All Done
        </button>
        <button @click="deleteAll" class="px-3 py-1 bg-gradient-to-r from-[#ff7f8a] to-[#ff4b63] hover:from-[#ff6a78] hover:to-[#f93354] text-white rounded-md transition">
          Delete All
        </button>
      </div>

      <div class="flex justify-center gap-4 mt-8 text-sm">
        <button
          @click="previousPage"
          :disabled="page === 1"
          :class="page === 1
            ? 'bg-[#f5ebff] text-[#b6a7d7] cursor-not-allowed px-4 py-2 rounded-md'
            : 'bg-[#ede3ff] hover:bg-[#e0d3ff] text-[#5d3da0] px-4 py-2 rounded-md transition'"
        >
          Previous
        </button>
        <span class="text-[#6a3cb0] font-medium">
          Page {{ page }} of {{ totalPages }}
        </span>
        <button
          @click="nextPage"
          :disabled="page === totalPages"
          :class="page === totalPages
            ? 'bg-[#f5ebff] text-[#b6a7d7] cursor-not-allowed px-4 py-2 rounded-md'
            : 'bg-[#ede3ff] hover:bg-[#e0d3ff] text-[#5d3da0] px-4 py-2 rounded-md transition'"
        >
          Next
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import axios from "axios";

type Todo = { id: string; text: string; completed: boolean };

const todos = ref<Todo[]>([]);
const text = ref("");
const filter = ref<"all" | "active" | "completed">("all");
const page = ref(1);
const todosPerPage = 20;
const filters = ["all", "active", "completed"];

onMounted(async () => {
  const res = await axios.get("https://jsonplaceholder.typicode.com/posts");
  todos.value = res.data.slice(0, 100).map((p: any) => ({
    id: p.id.toString(),
    text: p.title,
    completed: Math.random() > 0.7,
  }));
});

function addTodo() {
  if (!text.value.trim()) return;
  todos.value.unshift({ id: Date.now().toString(), text: text.value, completed: false });
  text.value = "";
}

function deleteTodo(id: string) {
  todos.value = todos.value.filter((t) => t.id !== id);
}

function clearCompleted() {
  todos.value = todos.value.filter((t) => !t.completed);
}

function markAllDone() {
  todos.value.forEach((t) => (t.completed = true));
}

function deleteAll() {
  todos.value = [];
}

function setFilter(f: "all" | "active" | "completed") {
  filter.value = f;
  page.value = 1;
}

const filtered = computed(() =>
  todos.value.filter((t) =>
    filter.value === "all" ? true : filter.value === "active" ? !t.completed : t.completed
  )
);

const totalPages = computed(() => Math.ceil(filtered.value.length / todosPerPage));
const startIndex = computed(() => (page.value - 1) * todosPerPage);
const paginatedTodos = computed(() => filtered.value.slice(startIndex.value, startIndex.value + todosPerPage));
const activeCount = computed(() => todos.value.filter((t) => !t.completed).length);

function previousPage() {
  if (page.value > 1) page.value--;
}

function nextPage() {
  if (page.value < totalPages.value) page.value++;
}
</script>
