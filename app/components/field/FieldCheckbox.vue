<template>
    <label class="check" :class="{ 'check--red': color === 'red', 'check--disabled': disabled }">
        <input type="checkbox" 
            class="check__input" 
            :name="name" 
            :value="value" 
            :checked="checked" 
            :disabled="disabled"
            @change="handleChange" 
        />
        <span class="check__mark"></span>
        <span class="check__caption">{{ label }}</span>
    </label>
</template>

<script setup>
import { useField } from "vee-validate";

const props = defineProps({
    name: {
        type: String,
        required: true,
    },
    value: {
        type: [String, Number],
        required: true,
    },
    label: {
        type: String,
        default: "",
    },
    color: {
        type: String,
        default: "",
    },
    disabled: {
        type: Boolean,
        default: false,
    },
});

const { checked, handleChange } = useField(props.name, undefined, {
    type: "checkbox",
    checkedValue: props.value,
});
</script>