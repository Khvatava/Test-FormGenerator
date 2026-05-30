<script setup>
defineProps({
  modelValue: { type: String, default: '' },
  type: { type: String, default: 'text' },
  id: { type: String, default: undefined },
  placeholder: { type: String, default: '' },
  invalid: { type: Boolean, default: false }
})

defineEmits(['update:modelValue', 'blur'])
</script>

<template>
  <input
    :id="id"
    :type="type"
    :value="modelValue"
    :placeholder="placeholder"
    class="fg-input"
    :class="{ 'fg-input--invalid': invalid }"
    @input="$emit('update:modelValue', $event.target.value)"
    @blur="$emit('blur')"
  />
</template>

<style scoped>
.fg-input {
  width: 100%;
  padding: 10px 12px;
  font-size: 14px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: #fff;
  transition: border-color 0.15s, box-shadow 0.15s;
  outline: none;
}

.fg-input:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
}

.fg-input--invalid {
  border-color: #dc2626;
}

.fg-input--invalid:focus {
  box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.15);
}
</style>
