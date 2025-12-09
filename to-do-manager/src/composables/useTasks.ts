import { computed, ref, watch } from 'vue'
import type { Task, Filter } from '../types'
import { Status } from '../types'
import { makeId } from '../utils/id'

const STORAGE_KEY = 'c2w.todo.tasks.v1'

function load(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return []
    // Basic runtime validation
    return parsed
      .map((t: any) => ({
        id: String(t.id ?? makeId()),
        title: String(t.title ?? '').trim(),
        status: Object.values(Status).includes(t.status)
          ? (t.status as Status)
          : Status.TODO,
        createdAt: Number.isFinite(t.createdAt) ? Number(t.createdAt) : Date.now(),
      }))
      .filter((t) => t.title.length > 0)
  } catch {
    return []
  }
}

function persist(tasks: Task[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

export function useTasks() {
  const items = ref<Task[]>(load())
  const filter = ref<Filter>('all')

  watch(
    items,
    (val) => persist(val),
    { deep: true }
  )

  function add(title: string) {
    const t = title.trim()
    if (!t) throw new Error('Title is required')
    items.value.unshift({ id: makeId(), title: t, status: Status.TODO, createdAt: Date.now() })
  }

  function remove(id: string) {
    items.value = items.value.filter((t) => t.id !== id)
  }

  function setStatus(id: string, status: Status) {
    const it = items.value.find((t) => t.id === id)
    if (it) it.status = status
  }

  function rename(id: string, title: string) {
    const t = title.trim()
    if (!t) throw new Error('Title is required')
    const it = items.value.find((x) => x.id === id)
    if (it) it.title = t
  }

  const filtered = computed(() => {
    if (filter.value === 'all') return items.value
    return items.value.filter((t) => t.status === filter.value)
  })

  const counts = computed(() => ({
    total: items.value.length,
    todo: items.value.filter((t) => t.status === Status.TODO).length,
    inProgress: items.value.filter((t) => t.status === Status.IN_PROGRESS).length,
    done: items.value.filter((t) => t.status === Status.DONE).length,
  }))

  return { items, add, remove, setStatus, rename, filtered, filter, counts, Status }
}
