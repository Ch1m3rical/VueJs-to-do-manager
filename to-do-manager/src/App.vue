<script setup lang="ts">
import { computed } from 'vue'
import HeaderBar from './components/HeaderBar.vue'
import FooterBar from './components/FooterBar.vue'
import TaskForm from './components/TaskForm.vue'
import TaskList from './components/TaskList.vue'
import StatusFilter from './components/StatusFilter.vue'
import { useTasks } from './composables/useTasks'
import type { Filter } from './types'

const todo = useTasks()
const filterModel = computed({
  get: () => todo.filter.value,
  set: (value: Filter) => {
    todo.filter.value = value
  },
})
</script>

<template>
  <div class="app">
    <header class="header">
      <div class="container header-inner">
        <HeaderBar />
        <StatusFilter
          v-model="filterModel"
          :counts="todo.counts.value"
          aria-label="Filter tasks by status"
        />
      </div>
    </header>

    <main class="container" id="main" tabindex="-1">
      <section class="card" aria-labelledby="create">
        <h2 id="create">Create a task</h2>
        <TaskForm @create="todo.add" />
      </section>

      <hr class="sep" />

      <section class="card" aria-labelledby="list">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:12px;">
          <h2 id="list">Tasks <span class="badge">{{ todo.counts.value.total }}</span></h2>
        </div>
        <TaskList
          :tasks="todo.filtered.value"
          :status-enum="todo.Status"
          @remove="todo.remove"
          @set-status="todo.setStatus"
          @rename="todo.rename"
        />
      </section>
    </main>

    <footer class="footer" role="contentinfo">
      <div class="container footer-inner">
        <FooterBar />
      </div>
    </footer>
  </div>
</template>
