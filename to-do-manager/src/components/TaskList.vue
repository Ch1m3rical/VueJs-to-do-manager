<script setup lang="ts">
import { computed, unref, TransitionGroup } from 'vue'
import type { ComputedRef, Ref } from 'vue'
import type { Task } from '../types'
import { Status } from '../types'
import TaskTitle from './TaskTitle.vue'

const props = defineProps<{
  tasks: Task[] | Readonly<Task[]> | Ref<Task[]> | ComputedRef<Task[]>
  statusEnum: typeof Status
}>()
const emit = defineEmits<{
  (e: 'remove', id: string): void
  (e: 'set-status', id: string, status: Status): void
  (e: 'rename', id: string, title: string): void
}>()

const tasks = computed(() => unref(props.tasks))
</script>

<template>
  <div v-if="tasks.length === 0" aria-live="polite">No tasks yet. Create your first one above 👆</div>
  <TransitionGroup
    v-else
    name="fade"
    tag="ul"
    class="list"
    aria-live="polite"
  >
    <li v-for="t in tasks" :key="t.id" class="row card task-item" :aria-label="'Task ' + t.title">
      <div class="title">
        <TaskTitle :title="t.title" :id="t.id" @rename="emit('rename', t.id, $event)" />
        <span class="badge" :class="t.status">{{ t.status }}</span>
      </div>
      <select :value="t.status" @change="emit('set-status', t.id, ($event.target as HTMLSelectElement).value as Status)">
        <option :value="Status.TODO">To‑do</option>
        <option :value="Status.IN_PROGRESS">In progress</option>
        <option :value="Status.DONE">Done</option>
      </select>
      <button class="danger" @click="emit('remove', t.id)" aria-label="Delete task">Delete</button>
    </li>
  </TransitionGroup>
</template>
