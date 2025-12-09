import { describe, it, expect, beforeEach } from 'vitest';
import { useTasks } from '../src/composables/useTasks';
import { Status } from '../src/types';
// Basic mock for localStorage
class Mem {
    constructor() {
        Object.defineProperty(this, "s", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: new Map()
        });
    }
    getItem(k) { return this.s.get(k) ?? null; }
    setItem(k, v) { this.s.set(k, v); }
    removeItem(k) { this.s.delete(k); }
}
Object.defineProperty(global, 'localStorage', { value: new Mem() });
describe('useTasks', () => {
    beforeEach(() => {
        ;
        global.localStorage = new Mem();
    });
    it('adds a task with default status', () => {
        const todo = useTasks();
        todo.add('Test');
        expect(todo.items.value[0].title).toBe('Test');
        expect(todo.items.value[0].status).toBe(Status.TODO);
    });
    it('filters by status', () => {
        const todo = useTasks();
        todo.add('A');
        todo.add('B');
        const id = todo.items.value[0].id;
        todo.setStatus(id, Status.DONE);
        todo.filter.value = Status.DONE;
        expect(todo.filtered.value.length).toBe(1);
    });
});
