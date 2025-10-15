<template>
  <div class="chat-page">
    <div class="chat-box">
      <h1 class="title">💬 Chat Assistant</h1>

      <div class="messages" ref="chatContainer">
        <div
          v-for="(msg, index) in messages"
          :key="index"
          :class="['message', msg.sender]"
        >
          {{ msg.text }}
        </div>
      </div>

      <div class="input-area">
        <input
          v-model="input"
          placeholder="Type a message..."
          @keydown.enter="handleSend"
        />
        <button @click="handleSend">Send</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick } from "vue";

const messages = ref([
  { sender: "bot", text: "Hi 👋 I'm your assistant! How can I help with your todos?" },
]);
const input = ref("");
const chatContainer = ref(null);

const handleSend = async () => {
  if (!input.value.trim()) return;

  const newMessage = { sender: "user", text: input.value };
  messages.value.push(newMessage);
  input.value = "";

  await nextTick();
  chatContainer.value.scrollTop = chatContainer.value.scrollHeight;

  setTimeout(async () => {
    messages.value.push({
      sender: "bot",
      text: `Got it! "${newMessage.text}" sounds important.`,
    });
    await nextTick();
    chatContainer.value.scrollTop = chatContainer.value.scrollHeight;
  }, 800);
};
</script>

<style scoped>
.chat-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #e8f0ff, #dfffe2);
  padding: 20px;
}

.chat-box {
  width: 100%;
  max-width: 600px;
  background: #fefefe;
  border-radius: 16px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  padding: 20px;
  display: flex;
  flex-direction: column;
}

.title {
  text-align: center;
  color: #1a4d7a;
  margin-bottom: 16px;
}

.messages {
  flex: 1;
  overflow-y: auto;
  margin-bottom: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 400px;
}

.message {
  padding: 10px 14px;
  border-radius: 10px;
  max-width: 75%;
  word-break: break-word;
}

.message.bot {
  background: #e0f2ff;
  align-self: flex-start;
  color: #0b3c5d;
}

.message.user {
  background: #cdeac0;
  align-self: flex-end;
  color: #1a3b22;
}

.input-area {
  display: flex;
  gap: 10px;
}

.input-area input {
  flex: 1;
  padding: 10px;
  border-radius: 10px;
  border: 1px solid #ddd;
  outline: none;
}

.input-area button {
  background: linear-gradient(to right, #4b91f1, #367cf7);
  color: white;
  border: none;
  border-radius: 10px;
  padding: 10px 18px;
  cursor: pointer;
  transition: 0.2s;
}

.input-area button:hover {
  background: linear-gradient(to right, #367cf7, #2864d8);
}
</style>
