<template>
  <div class="px-6 py-8">
    <h1 class="text-3xl font-bold text-blue-600">Отправить сообщение</h1>
    <p class="text-gray-600 mt-4">Заполните форму ниже</p>
    
    <!-- Форма -->
    <div class="max-w-2xl bg-white rounded-lg shadow-md p-6 mt-6">
      <div>
        <label class="block mb-2 text-sm font-medium text-gray-900">Ваше имя</label>
        <input 
          type="text"
          v-model="store.formData.name"
          class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
          placeholder="Введите ваше имя"
          required
        >
      </div>
      
      <div class="mt-4">
        <label class="block mb-2 text-sm font-medium text-gray-900">Email</label>
        <input 
          type="email"
          v-model="store.formData.email"
          class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
          placeholder="Введите ваш email"
          required
        >
      </div>
      
      <div class="mt-4">
        <label class="block mb-2 text-sm font-medium text-gray-900">Сообщение</label>
        <textarea 
          v-model="store.formData.message"
          rows="4"
          class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
          placeholder="Введите ваше сообщение"
          required
        ></textarea>
      </div>
      
      <button 
        type="submit"
        @click="handleSubmit"
        :disabled="store.submitLoading || !store.isFormValid"
        class="mt-6 text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center disabled:opacity-50"
      >
        {{ store.submitLoading ? 'Отправка...' : 'Отправить сообщение' }}
      </button>
      
      <!-- Результат отправки -->
      <div v-if="store.submitResult" 
           :class="[
             'mt-4 p-3 rounded-lg text-center',
             store.submitResult.success ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
           ]"
      >
        {{ store.submitResult.message }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCounterStore } from '../stores/counter'

const store = useCounterStore()

const handleSubmit = () => {
  store.sendmessage()
}
</script>
