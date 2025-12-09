import { computed, ref, watch } from 'vue';
import { Status } from '../types';
import { makeId } from '../utils/id';
const STORAGE_KEY = 'c2w.todo.tasks.v1';
function load() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw)
            return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed))
            return [];
        // Basic runtime validation
        return parsed
            .map((t) => ({
            id: String(t.id ?? makeId()),
            title: String(t.title ?? '').trim(),
            status: Object.values(Status).includes(t.status)
                ? t.status
                : Status.TODO,
            createdAt: Number.isFinite(t.createdAt) ? Number(t.createdAt) : Date.now(),
        }))
            .filter((t) => t.title.length > 0);
    }
    catch {
        return [];
    }
}
function persist(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
export function useTasks() {
    const items = ref(load());
    const filter = ref('all');
    watch(items, (val) => persist(val), { deep: true });
    function add(title) {
        const t = title.trim();
        if (!t)
            throw new Error('Title is required');
        items.value.unshift({ id: makeId(), title: t, status: Status.TODO, createdAt: Date.now() });
    }
    function remove(id) {
        items.value = items.value.filter((t) => t.id !== id);
    }
    function setStatus(id, status) {
        const it = items.value.find((t) => t.id === id);
        if (it)
            it.status = status;
    }
    function rename(id, title) {
        const t = title.trim();
        if (!t)
            throw new Error('Title is required');
        const it = items.value.find((x) => x.id === id);
        if (it)
            it.title = t;
    }
    const filtered = computed(() => {
        if (filter.value === 'all')
            return items.value;
        return items.value.filter((t) => t.status === filter.value);
    });
    const counts = computed(() => ({
        total: items.value.length,
        todo: items.value.filter((t) => t.status === Status.TODO).length,
        inProgress: items.value.filter((t) => t.status === Status.IN_PROGRESS).length,
        done: items.value.filter((t) => t.status === Status.DONE).length,
    }));
    return { items, add, remove, setStatus, rename, filtered, filter, counts, Status };
}
