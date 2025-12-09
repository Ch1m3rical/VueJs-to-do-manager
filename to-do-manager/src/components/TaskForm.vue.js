import { ref } from 'vue';
const emit = defineEmits();
const title = ref('');
const error = ref('');
function submit() {
    error.value = '';
    const t = title.value.trim();
    if (!t) {
        error.value = 'Title is required.';
        return;
    }
    try {
        emit('create', t);
        title.value = '';
    }
    catch (e) {
        error.value = e?.message ?? 'Could not create task.';
    }
}
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.form, __VLS_intrinsicElements.form)({
    ...{ onSubmit: (__VLS_ctx.submit) },
    'aria-describedby': "err",
    novalidate: true,
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.label, __VLS_intrinsicElements.label)({
    ...{ class: "sr-only" },
    for: "taskTitle",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ style: {} },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.input)({
    id: "taskTitle",
    value: (__VLS_ctx.title),
    type: "text",
    name: "title",
    placeholder: "e.g. Ship first prototype",
    'aria-invalid': (!!__VLS_ctx.error),
    'aria-describedby': (__VLS_ctx.error ? 'err' : undefined),
    autocomplete: "off",
    required: true,
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
    ...{ class: "primary" },
    type: "submit",
});
if (__VLS_ctx.error) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        id: "err",
        role: "alert",
        ...{ style: {} },
    });
    (__VLS_ctx.error);
}
/** @type {__VLS_StyleScopedClasses['sr-only']} */ ;
/** @type {__VLS_StyleScopedClasses['primary']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            title: title,
            error: error,
            submit: submit,
        };
    },
    __typeEmits: {},
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeEmits: {},
});
; /* PartiallyEnd: #4569/main.vue */
