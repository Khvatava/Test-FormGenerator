import { computed, reactive } from 'vue'

const validateField = (field, value) => {
  if (field.required) {
    if (field.type === 'checkbox') {
      if (!value) return 'Это поле обязательно'
    } else if (value === '' || value === null || value === undefined) {
      return 'Это поле обязательно'
    }
  }

  if (typeof value === 'string' && value.length > 0) {
    if (field.type === 'email') {
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRe.test(value)) return 'Некорректный email'
    }

    if (field.minLength && value.length < field.minLength) {
      return `Минимум ${field.minLength} символов`
    }

    if (field.pattern) {
      const re = field.pattern instanceof RegExp ? field.pattern : new RegExp(field.pattern)
      if (!re.test(value)) return field.patternMessage || 'Некорректный формат'
    }
  }

  return ''
}

export function useFormValidation(getFields, formData) {
  const touched = reactive({})

  const errors = computed(() => {
    const result = {}
    for (const field of getFields()) {
      result[field.model] = validateField(field, formData[field.model])
    }
    return result
  })

  const isValid = computed(() => Object.values(errors.value).every((e) => !e))

  const touch = (model) => {
    touched[model] = true
  }

  const touchAll = () => {
    for (const field of getFields()) {
      touched[field.model] = true
    }
  }

  const showError = (model) => Boolean(touched[model] && errors.value[model])

  return { errors, isValid, touch, touchAll, showError }
}
