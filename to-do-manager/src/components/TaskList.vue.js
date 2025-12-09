import { computed, unref } from 'vue';
import { Status } from '../types';
import TaskTitle from './TaskTitle.vue';
const props = defineProps();
const emit = defineEmits();
const tasks = computed(() => unref(props.tasks));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
if (__VLS_ctx.tasks.length === 0) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        'aria-live': "polite",
    });
}
else {
    const __VLS_0 = {}.TransitionGroup;
    /** @type {[typeof __VLS_components.TransitionGroup, typeof __VLS_components.TransitionGroup, ]} */ ;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
        name: "fade",
        tag: "ul",
        ...{ class: "list" },
        'aria-live': "polite",
    }));
    const __VLS_2 = __VLS_1({
        name: "fade",
        tag: "ul",
        ...{ class: "list" },
        'aria-live': "polite",
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    var __VLS_4 = {};
    __VLS_3.slots.default;
    for (const [t] of __VLS_getVForSourceType((__VLS_ctx.tasks))) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.li, __VLS_intrinsicElements.li)({
            key: (t.id),
            ...{ class: "row card task-item" },
            'aria-label': ('Task ' + t.title),
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
            ...{ class: "title" },
        });
        /** @type {[typeof TaskTitle, ]} */ ;
        // @ts-ignore
        const __VLS_5 = __VLS_asFunctionalComponent(TaskTitle, new TaskTitle({
            ...{ 'onRename': {} },
            title: (t.title),
            id: (t.id),
        }));
        const __VLS_6 = __VLS_5({
            ...{ 'onRename': {} },
            title: (t.title),
            id: (t.id),
        }, ...__VLS_functionalComponentArgsRest(__VLS_5));
        let __VLS_8;
        let __VLS_9;
        let __VLS_10;
        const __VLS_11 = {
            onRename: (...[$event]) => {
                if (!!(__VLS_ctx.tasks.length === 0))
                    return;
                __VLS_ctx.emit('rename', t.id, $event);
            }
        };
        var __VLS_7;
        __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
            ...{ class: "badge" },
            ...{ class: (t.status) },
        });
        (t.status);
        __VLS_asFunctionalElement(__VLS_intrinsicElements.select, __VLS_intrinsicElements.select)({
            ...{ onChange: (...[$event]) => {
                    if (!!(__VLS_ctx.tasks.length === 0))
                        return;
                    __VLS_ctx.emit('set-status', t.id, $event.target.value);
                } },
            value: (t.status),
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.option, __VLS_intrinsicElements.option)({
            value: (__VLS_ctx.Status.TODO),
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.option, __VLS_intrinsicElements.option)({
            value: (__VLS_ctx.Status.IN_PROGRESS),
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.option, __VLS_intrinsicElements.option)({
            value: (__VLS_ctx.Status.DONE),
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
            ...{ onClick: (...[$event]) => {
                    if (!!(__VLS_ctx.tasks.length === 0))
                        return;
                    __VLS_ctx.emit('remove', t.id);
                } },
            ...{ class: "danger" },
            'aria-label': "Delete task",
        });
    }
    var __VLS_3;
}
/** @type {__VLS_StyleScopedClasses['list']} */ ;
/** @type {__VLS_StyleScopedClasses['row']} */ ;
/** @type {__VLS_StyleScopedClasses['card']} */ ;
/** @type {__VLS_StyleScopedClasses['task-item']} */ ;
/** @type {__VLS_StyleScopedClasses['title']} */ ;
/** @type {__VLS_StyleScopedClasses['badge']} */ ;
/** @type {__VLS_StyleScopedClasses['danger']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            Status: Status,
            TaskTitle: TaskTitle,
            emit: emit,
            tasks: tasks,
        };
    },
    __typeEmits: {},
    __typeProps: {},
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeEmits: {},
    __typeProps: {},
});
; /* PartiallyEnd: #4569/main.vue */
