import { computed, unref } from 'vue';
import { Status } from '../types';
const model = defineModel({ required: true });
const props = defineProps();
const counts = computed(() => unref(props.counts));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_defaults = {};
const __VLS_modelEmit = defineEmits();
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ style: {} },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.label, __VLS_intrinsicElements.label)({
    ...{ class: "sr-only" },
    for: "filter",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.select, __VLS_intrinsicElements.select)({
    id: "filter",
    value: (__VLS_ctx.model),
    'aria-label': "Filter",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.option, __VLS_intrinsicElements.option)({
    value: "all",
});
(__VLS_ctx.counts.total);
__VLS_asFunctionalElement(__VLS_intrinsicElements.option, __VLS_intrinsicElements.option)({
    value: (__VLS_ctx.Status.TODO),
});
(__VLS_ctx.counts.todo);
__VLS_asFunctionalElement(__VLS_intrinsicElements.option, __VLS_intrinsicElements.option)({
    value: (__VLS_ctx.Status.IN_PROGRESS),
});
(__VLS_ctx.counts.inProgress);
__VLS_asFunctionalElement(__VLS_intrinsicElements.option, __VLS_intrinsicElements.option)({
    value: (__VLS_ctx.Status.DONE),
});
(__VLS_ctx.counts.done);
/** @type {__VLS_StyleScopedClasses['sr-only']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            Status: Status,
            model: model,
            counts: counts,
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
