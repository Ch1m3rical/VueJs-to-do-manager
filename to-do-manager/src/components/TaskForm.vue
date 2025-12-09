<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits<{ (e: 'create', title: string): void }>()

const title = ref('')
const error = ref('')

function submit() {
  error.value = ''
  const t = title.value.trim()
  if (!t) {
    error.value = 'Title is required.'
    return
  }
  try {
    emit('create', t)
    title.value = ''
  } catch (e: any) {
    error.value = e?.message ?? 'Could not create task.'
  }
}
</script>

<template>
  <form @submit.prevent="submit" aria-describedby="err" novalidate>
    <label class="sr-only" for="taskTitle">Task title</label>
    <div style="display:flex; gap:10px;">
      <input
        id="taskTitle"
        v-model="title"
        type="text"
        name="title"
        placeholder="e.g. Ship first prototype"
        :aria-invalid="!!error"
        :aria-describedby="error ? 'err' : undefined"
        autocomplete="off"
        required
      />
      <button class="primary" type="submit">Add</button>
    </div>
    <p
      v-if="error"
      id="err"
      role="alert"
      style="color: var(--danger); margin-top:8px;"
    >
      {{ error }}
    </p>
  </form>
</template>
