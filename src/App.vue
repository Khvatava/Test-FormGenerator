<script setup>
import { reactive } from 'vue'
import FormGenerator from './components/FormGenerator.vue'

const formSchema = {
  fields: [
    { type: 'text', label: 'Имя', model: 'name', required: true },
    { type: 'email', label: 'Email', model: 'email', required: true },
    {
      type: 'password',
      label: 'Пароль',
      model: 'password',
      required: true,
      minLength: 6
    },
    {
      type: 'select',
      label: 'Роль',
      model: 'role',
      options: ['Админ', 'Пользователь'],
      required: true
    },
    {
      type: 'checkbox',
      label: 'Согласен с условиями',
      model: 'terms',
      required: true
    }
  ]
}

const formData = reactive({})
</script>

<template>
  <h1>FormGenerator demo</h1>
  <div class="layout">
    <div class="card">
      <h2>Форма</h2>
      <FormGenerator :schema="formSchema" v-model="formData" />
    </div>
    <div class="card">
      <h2>Реактивная модель (v-model)</h2>
      <pre>{{ JSON.stringify(formData, null, 2) }}</pre>
    </div>
  </div>
</template>
