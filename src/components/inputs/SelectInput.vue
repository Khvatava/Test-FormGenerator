<script setup>
defineProps({
  modelValue: { type: [String, Number], default: '' },
  options: { type: Array, default: () => [] },
  id: { type: String, default: undefined },
  invalid: { type: Boolean, default: false },
  placeholder: { type: String, default: '— выберите —' }
})

defineEmits(['update:modelValue', 'blur'])

const getValue = (opt) => (typeof opt === 'object' && opt !== null ? opt.value : opt)
const getLabel = (opt) => (typeof opt === 'object' && opt !== null ? opt.label : opt)
</script>

<template>
  <select
    :id="id"
    :value="modelValue"
    class="fg-select"
    :class="{ 'fg-select--invalid': invalid }"
    @change="$emit('update:modelValue', $event.target.value); $emit('blur')"
    @blur="$emit('blur')"
  >
    <option value="" disabled>{{ placeholder }}</option>
    <option v-for="opt in options" :key="getValue(opt)" :value="getValue(opt)">
      {{ getLabel(opt) }}
    </option>
  </select>
</template>

<style scoped>
.fg-select {
  width: 100%;
  padding: 10px 12px;
  font-size: 14px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: #fff;
  transition: border-color 0.15s, box-shadow 0.15s;
  outline: none;
}

.fg-select:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
}

.fg-select--invalid {
  border-color: #dc2626;
}

.fg-select--invalid:focus {
  box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.15);
}
</style>
