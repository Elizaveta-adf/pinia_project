<template>
  <div class="px-6 py-8">
    <div>{{ store.name }}</div>
    
    <h1 class="text-3xl font-bold text-blue-600">{{ store.appTitle }}</h1>
    <p class="text-gray-600 text-lg mt-4">{{ store.appDescription }}</p>
    
    <div class="grid md:grid-cols-2 gap-8 mt-8">
      <div class="bg-white rounded-lg shadow-md p-6">
        <h2 class="text-xl font-semibold">Используемые технологии</h2>
        <ul class="mt-4 space-y-2">
          <li>✓ Vue 3 - фреймворк для создания интерфейсов</li>
          <li>✓ Vue Router - маршрутизация для SPA</li>
          <li>✓ Pinia - менеджер состояния приложения</li>
          <li>✓ Composition API - современный подход</li>
        </ul>
      </div>
      
      <div class="bg-white rounded-lg shadow-md p-6">
        <h2 class="text-xl font-semibold">О приложении</h2>
        <ul class="mt-4 space-y-2">
          <li>✓ Получение данных с удалённого API</li>
          <li>✓ Отправка данных формы POST-запросом</li>
          <li>✓ Глобальное состояние приложения</li>
          <li>✓ Маршрутизация между страницами</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCounterStore } from '../stores/counter'
import { onMounted } from 'vue'

const store = useCounterStore()

onMounted(() => {
  store.informdata()
})
</script>