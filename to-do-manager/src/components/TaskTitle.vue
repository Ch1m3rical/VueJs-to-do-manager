<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{ title: string; id: string }>()
const emit = defineEmits<{ (e: 'rename', title: string): void }>()

const editing = ref(false)
const value = ref(props.title)

watch(
  () => props.title,
  (next) => {
    if (!editing.value) value.value = next
  }
)

function start() {
  editing.value = true
  value.value = props.title
}

function save() {
  const t = value.value.trim()
  if (t && t !== props.title) emit('rename', t)
  editing.value = false
}
</script>

<template>
  <div style="display:flex; align-items:center; gap:8px;">
    <span v-if="!editing">{{ props.title }}</span>
    <input
      v-else
      v-model="value"
      type="text"
      required
      @keyup.enter="save"
      @blur="save"
      aria-label="Edit title"
    />
    <button class="ghost" v-if="!editing" @click="start" aria-label="Edit title">
      Edit
    </button>
  </div>
</template>
