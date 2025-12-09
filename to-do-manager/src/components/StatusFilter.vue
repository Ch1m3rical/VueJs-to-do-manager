<script setup lang="ts">
import { computed, unref } from 'vue'
import type { ComputedRef, Ref } from 'vue'
import type { Filter } from '../types'
import { Status } from '../types'

type Counts = { total: number; todo: number; inProgress: number; done: number }

const model = defineModel<Filter>({ required: true })

const props = defineProps<{
  counts: Counts | Readonly<Counts> | Ref<Counts> | ComputedRef<Counts>
}>()

const counts = computed(() => unref(props.counts))
</script>

<template>
  <div style="display:flex; gap:8px; align-items:center;">
    <label class="sr-only" for="filter">Filter</label>
    <select id="filter" v-model="model" aria-label="Filter">
      <option value="all">All ({{ counts.total }})</option>
      <option :value="Status.TODO">To‑do ({{ counts.todo }})</option>
      <option :value="Status.IN_PROGRESS">In progress ({{ counts.inProgress }})</option>
      <option :value="Status.DONE">Done ({{ counts.done }})</option>
    </select>
  </div>
</template>
