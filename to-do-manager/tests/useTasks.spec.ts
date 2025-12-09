import { describe, it, expect, beforeEach } from 'vitest'
import { useTasks } from '../src/composables/useTasks'
import { Status } from '../src/types'

// Basic mock for localStorage
class Mem {
  private s = new Map<string, string>()
  getItem(k: string) { return this.s.get(k) ?? null }
  setItem(k: string, v: string) { this.s.set(k, v) }
  removeItem(k: string) { this.s.delete(k) }
}

Object.defineProperty(global, 'localStorage', { value: new Mem() })

describe('useTasks', () => {
  beforeEach(() => {
    ;(global as any).localStorage = new Mem()
  })

  it('adds a task with default status', () => {
    const todo = useTasks()
    todo.add('Test')
    expect(todo.items.value[0].title).toBe('Test')
    expect(todo.items.value[0].status).toBe(Status.TODO)
  })

  it('filters by status', () => {
    const todo = useTasks()
    todo.add('A')
    todo.add('B')
    const id = todo.items.value[0].id
    todo.setStatus(id, Status.DONE)
    todo.filter.value = Status.DONE
    expect(todo.filtered.value.length).toBe(1)
  })
})
