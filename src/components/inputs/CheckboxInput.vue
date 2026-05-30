<script setup>
defineProps({
  modelValue: { type: Boolean, default: false },
  id: { type: String, default: undefined },
  label: { type: String, default: '' },
  required: { type: Boolean, default: false }
})

defineEmits(['update:modelValue', 'blur'])
</script>

<template>
  <label class="fg-checkbox" :for="id">
    <input
      :id="id"
      type="checkbox"
      :checked="modelValue"
      @change="$emit('update:modelValue', $event.target.checked); $emit('blur')"
    />
    <span>
      {{ label }}
      <span v-if="required" class="fg-required">*</span>
    </span>
  </label>
</template>

<style scoped>
.fg-checkbox {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #374151;
  cursor: pointer;
}

.fg-checkbox input {
  width: 16px;
  height: 16px;
  accent-color: #2563eb;
}

.fg-required {
  color: #dc2626;
  margin-left: 2px;
}
</style>
