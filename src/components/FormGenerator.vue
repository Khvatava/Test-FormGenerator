<script setup>
import FormField from './FormField.vue'
import { useFormValidation } from '../composables/useFormValidation.js'

const props = defineProps({
  schema: { type: Object, required: true },
  modelValue: { type: Object, default: () => ({}) },
  submitLabel: { type: String, default: 'Отправить' }
})

const emit = defineEmits(['submit'])

const defaultFor = (field) => (field.type === 'checkbox' ? false : '')

const formData = props.modelValue

for (const field of props.schema.fields ?? []) {
  if (formData[field.model] === undefined) {
    formData[field.model] = defaultFor(field)
  }
}

const { errors, isValid, touch, touchAll, showError } = useFormValidation(
  () => props.schema.fields ?? [],
  formData
)

const onSubmit = () => {
  touchAll()
  if (isValid.value) {
    emit('submit', { ...formData })
  }
}
</script>

<template>
  <form class="fg-form" novalidate @submit.prevent="onSubmit">
    <FormField
      v-for="field in schema.fields"
      :key="field.model"
      :field="field"
      :model-value="formData[field.model]"
      :error="showError(field.model) ? errors[field.model] : ''"
      @update:model-value="formData[field.model] = $event"
      @blur="touch(field.model)"
    />

    <button type="submit" class="fg-submit" :disabled="!isValid">
      {{ submitLabel }}
    </button>
  </form>
</template>

<style scoped>
.fg-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.fg-submit {
  margin-top: 4px;
  padding: 10px 16px;
  font-size: 14px;
  font-weight: 500;
  color: #fff;
  background: #2563eb;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.15s;
}

.fg-submit:hover:not(:disabled) {
  background: #1d4ed8;
}

.fg-submit:disabled {
  background: #9ca3af;
  cursor: not-allowed;
}
</style>
