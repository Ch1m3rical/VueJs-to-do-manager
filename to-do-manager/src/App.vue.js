import { computed } from 'vue';
import HeaderBar from './components/HeaderBar.vue';
import FooterBar from './components/FooterBar.vue';
import TaskForm from './components/TaskForm.vue';
import TaskList from './components/TaskList.vue';
import StatusFilter from './components/StatusFilter.vue';
import { useTasks } from './composables/useTasks';
const todo = useTasks();
const filterModel = computed({
    get: () => todo.filter.value,
    set: (value) => {
        todo.filter.value = value;
    },
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "app" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.header, __VLS_intrinsicElements.header)({
    ...{ class: "header" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "container header-inner" },
});
/** @type {[typeof HeaderBar, ]} */ ;
// @ts-ignore
const __VLS_0 = __VLS_asFunctionalComponent(HeaderBar, new HeaderBar({}));
const __VLS_1 = __VLS_0({}, ...__VLS_functionalComponentArgsRest(__VLS_0));
/** @type {[typeof StatusFilter, ]} */ ;
// @ts-ignore
const __VLS_3 = __VLS_asFunctionalComponent(StatusFilter, new StatusFilter({
    modelValue: (__VLS_ctx.filterModel),
    counts: (__VLS_ctx.todo.counts.value),
    'aria-label': "Filter tasks by status",
}));
const __VLS_4 = __VLS_3({
    modelValue: (__VLS_ctx.filterModel),
    counts: (__VLS_ctx.todo.counts.value),
    'aria-label': "Filter tasks by status",
}, ...__VLS_functionalComponentArgsRest(__VLS_3));
__VLS_asFunctionalElement(__VLS_intrinsicElements.main, __VLS_intrinsicElements.main)({
    ...{ class: "container" },
    id: "main",
    tabindex: "-1",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({
    ...{ class: "card" },
    'aria-labelledby': "create",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
    id: "create",
});
/** @type {[typeof TaskForm, ]} */ ;
// @ts-ignore
const __VLS_6 = __VLS_asFunctionalComponent(TaskForm, new TaskForm({
    ...{ 'onCreate': {} },
}));
const __VLS_7 = __VLS_6({
    ...{ 'onCreate': {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_6));
let __VLS_9;
let __VLS_10;
let __VLS_11;
const __VLS_12 = {
    onCreate: (__VLS_ctx.todo.add)
};
var __VLS_8;
__VLS_asFunctionalElement(__VLS_intrinsicElements.hr)({
    ...{ class: "sep" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({
    ...{ class: "card" },
    'aria-labelledby': "list",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ style: {} },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
    id: "list",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
    ...{ class: "badge" },
});
(__VLS_ctx.todo.counts.value.total);
/** @type {[typeof TaskList, ]} */ ;
// @ts-ignore
const __VLS_13 = __VLS_asFunctionalComponent(TaskList, new TaskList({
    ...{ 'onRemove': {} },
    ...{ 'onSetStatus': {} },
    ...{ 'onRename': {} },
    tasks: (__VLS_ctx.todo.filtered.value),
    statusEnum: (__VLS_ctx.todo.Status),
}));
const __VLS_14 = __VLS_13({
    ...{ 'onRemove': {} },
    ...{ 'onSetStatus': {} },
    ...{ 'onRename': {} },
    tasks: (__VLS_ctx.todo.filtered.value),
    statusEnum: (__VLS_ctx.todo.Status),
}, ...__VLS_functionalComponentArgsRest(__VLS_13));
let __VLS_16;
let __VLS_17;
let __VLS_18;
const __VLS_19 = {
    onRemove: (__VLS_ctx.todo.remove)
};
const __VLS_20 = {
    onSetStatus: (__VLS_ctx.todo.setStatus)
};
const __VLS_21 = {
    onRename: (__VLS_ctx.todo.rename)
};
var __VLS_15;
__VLS_asFunctionalElement(__VLS_intrinsicElements.footer, __VLS_intrinsicElements.footer)({
    ...{ class: "footer" },
    role: "contentinfo",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "container footer-inner" },
});
/** @type {[typeof FooterBar, ]} */ ;
// @ts-ignore
const __VLS_22 = __VLS_asFunctionalComponent(FooterBar, new FooterBar({}));
const __VLS_23 = __VLS_22({}, ...__VLS_functionalComponentArgsRest(__VLS_22));
/** @type {__VLS_StyleScopedClasses['app']} */ ;
/** @type {__VLS_StyleScopedClasses['header']} */ ;
/** @type {__VLS_StyleScopedClasses['container']} */ ;
/** @type {__VLS_StyleScopedClasses['header-inner']} */ ;
/** @type {__VLS_StyleScopedClasses['container']} */ ;
/** @type {__VLS_StyleScopedClasses['card']} */ ;
/** @type {__VLS_StyleScopedClasses['sep']} */ ;
/** @type {__VLS_StyleScopedClasses['card']} */ ;
/** @type {__VLS_StyleScopedClasses['badge']} */ ;
/** @type {__VLS_StyleScopedClasses['footer']} */ ;
/** @type {__VLS_StyleScopedClasses['container']} */ ;
/** @type {__VLS_StyleScopedClasses['footer-inner']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            HeaderBar: HeaderBar,
            FooterBar: FooterBar,
            TaskForm: TaskForm,
            TaskList: TaskList,
            StatusFilter: StatusFilter,
            todo: todo,
            filterModel: filterModel,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
