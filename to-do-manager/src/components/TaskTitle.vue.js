import { ref, watch } from 'vue';
const props = defineProps();
const emit = defineEmits();
const editing = ref(false);
const value = ref(props.title);
watch(() => props.title, (next) => {
    if (!editing.value)
        value.value = next;
});
function start() {
    editing.value = true;
    value.value = props.title;
}
function save() {
    const t = value.value.trim();
    if (t && t !== props.title)
        emit('rename', t);
    editing.value = false;
}
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ style: {} },
});
if (!__VLS_ctx.editing) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
    (props.title);
}
else {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.input)({
        ...{ onKeyup: (__VLS_ctx.save) },
        ...{ onBlur: (__VLS_ctx.save) },
        value: (__VLS_ctx.value),
        type: "text",
        required: true,
        'aria-label': "Edit title",
    });
}
if (!__VLS_ctx.editing) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
        ...{ onClick: (__VLS_ctx.start) },
        ...{ class: "ghost" },
        'aria-label': "Edit title",
    });
}
/** @type {__VLS_StyleScopedClasses['ghost']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            editing: editing,
            value: value,
            start: start,
            save: save,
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
