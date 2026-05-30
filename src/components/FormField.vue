<script setup>
import { computed } from 'vue'
import TextInput from './inputs/TextInput.vue'
import SelectInput from './inputs/SelectInput.vue'
import CheckboxInput from './inputs/CheckboxInput.vue'

const props = defineProps({
  field: { type: Object, required: true },
  modelValue: { type: [String, Number, Boolean], default: '' },
  error: { type: String, default: '' }
})

defineEmits(['update:modelValue', 'blur'])

const fieldId = computed(() => `fg-${props.field.model}`)

const textType = computed(() => {
  if (props.field.type === 'email') return 'email'
  if (props.field.type === 'password') return 'password'
  return 'text'
})

const isTextLike = computed(() =>
  ['text', 'email', 'password'].includes(props.field.type)
)
</script>

<template>
  <div class="fg-field" :class="{ 'fg-field--invalid': error }">
    <label
      v-if="field.type !== 'checkbox'"
      :for="fieldId"
      class="fg-label"
    >
      {{ field.label }}
      <span v-if="field.required" class="fg-required">*</span>
    </label>

    <TextInput
      v-if="isTextLike"
      :id="fieldId"
      :type="textType"
      :placeholder="field.placeholder"
      :model-value="modelValue"
      :invalid="!!error"
      @update:model-value="$emit('update:modelValue', $event)"
      @blur="$emit('blur')"
    />

    <SelectInput
      v-else-if="field.type === 'select'"
      :id="fieldId"
      :options="field.options"
      :model-value="modelValue"
      :invalid="!!error"
      @update:model-value="$emit('update:modelValue', $event)"
      @blur="$emit('blur')"
    />

    <CheckboxInput
      v-else-if="field.type === 'checkbox'"
      :id="fieldId"
      :label="field.label"
      :required="field.required"
      :model-value="modelValue"
      @update:model-value="$emit('update:modelValue', $event)"
      @blur="$emit('blur')"
    />

    <p v-if="error" class="fg-error">{{ error }}</p>
  </div>
</template>

<style scoped>
.fg-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.fg-label {
  font-size: 14px;
  font-weight: 500;
  color: #374151;
}

.fg-required {
  color: #dc2626;
  margin-left: 2px;
}

.fg-error {
  margin: 0;
  font-size: 12px;
  color: #dc2626;
}
</style>
