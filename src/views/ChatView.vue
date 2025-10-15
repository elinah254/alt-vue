<template>
  <div class="w-full max-w-3xl backdrop-blur-md bg-[#fefefecc] rounded-3xl shadow-2xl p-10 border border-[#ffffff33] mx-auto mt-10">
    <h2 class="text-3xl font-semibold text-center mb-6 text-[#6a3cb0]">AI Assistant 💬</h2>

    <div class="h-[400px] overflow-y-auto p-4 bg-[#f9f5ff] rounded-md border border-[#e2d8ff]">
      <div v-for="(msg, i) in messages" :key="i" class="mb-3">
        <div
          :class="msg.from === 'user'
            ? 'text-right text-[#2c2c4a]'
            : 'text-left text-[#5d3da0]'"
        >
          <div
            :class="msg.from === 'user'
              ? 'inline-block bg-[#d6b6ff] text-[#2c2c4a] rounded-xl px-4 py-2'
              : 'inline-block bg-[#ede3ff] text-[#3f306d] rounded-xl px-4 py-2'"
          >
            {{ msg.text }}
          </div>
        </div>
      </div>
    </div>

    <form @submit.prevent="sendMessage" class="mt-6 flex gap-3">
      <input
        v-model="input"
        placeholder="Type your message..."
        class="flex-1 px-4 py-2 border border-[#d5c6ff] rounded-md bg-[#f9f5ff] focus:outline-none focus:ring-2 focus:ring-[#c1a3ff]"
      />
      <button
        type="submit"
        class="px-6 py-2 bg-gradient-to-r from-[#9f79ff] to-[#d07bff] hover:from-[#a87fff] hover:to-[#d78aff] text-white font-medium rounded-md shadow-md transition"
      >
        Send
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

const input = ref("");
const messages = ref<{ text: string; from: "user" | "assistant" }[]>([
  { text: "Hello! How can I help you today? 🌸", from: "assistant" },
]);

function sendMessage() {
  if (!input.value.trim()) return;
  const userMsg = input.value;
  messages.value.push({ text: userMsg, from: "user" });
  input.value = "";

  // Mock response
  setTimeout(() => {
    messages.value.push({
      text: "That's interesting! (🤖 This is a demo response)",
      from: "assistant",
    });
  }, 700);
}
</script>
