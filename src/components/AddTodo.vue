<template>
  <form @submit.prevent="handleSubmit" class="flex flex-col gap-2">
    <input v-model="title" placeholder="Title" class="p-2 border rounded" />
    <textarea v-model="description" placeholder="Description" class="p-2 border rounded"></textarea>
    <div class="flex gap-2">
      <button class="px-3 py-1 bg-blue-600 text-white rounded">Add</button>
    </div>
  </form>
</template>

<script setup>
import { ref } from 'vue'
const props = defineProps({ onAdd: Function })
const emit = defineEmits(['add'])

const title = ref('')
const description = ref('')

function handleSubmit() {
  if (!title.value.trim()) return
  const payload = { title: title.value.trim(), description: description.value.trim() }
  // emit for parent
  emit('add', payload)
  if (props.onAdd) props.onAdd(payload)
  title.value = ''
  description.value = ''
}
</script>
