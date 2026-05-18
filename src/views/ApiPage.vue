<template>
  <div class="px-6 py-8">
    <h1 class="text-3xl font-bold text-blue-600">Данные с сервера</h1>
    <p class="text-gray-600 mt-4">На этой странице загружаются данные с API JSONPlaceholder</p>
    
    <!-- Кнопка загрузки данных -->
    <div class="mt-6">
      <button 
        @click="loadData"
        :disabled="store.isLoading"
        class="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-6 rounded-lg"
      >
        {{ store.isLoading ? 'Загрузка...' : 'Загрузить данные' }}
      </button>
      
      <span v-if="store.apiData" class="ml-4 text-gray-500">
        Загружено записей: {{ store.apiDataCount }}
      </span>
    </div>
    
    <!-- Сообщение об ошибке -->
    <div v-if="store.error" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mt-4">
      Ошибка: {{ store.error }}
    </div>
    
    <!-- Отображение данных -->
    <div v-if="store.apiData && store.apiData.length > 0" class="grid md:grid-cols-2 gap-4 mt-6">
      <div v-for="user in store.apiData" :key="user.id" class="bg-white rounded-lg shadow-md p-4 border">
        <div class="flex items-start">
          <div class="bg-green-100 text-green-700 rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">
            {{ user.id }}
          </div>
          <div>
            <h3 class="text-lg font-semibold">{{ user.name }}</h3>
            <p class="text-gray-500 text-sm">{{ user.email }}</p>
            <p class="text-gray-500 text-sm mt-1">Телефон: {{ user.phone }}</p>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Сообщение если данные не загружены -->
    <div v-else-if="!store.isLoading && !store.apiData" class="text-center py-12 bg-gray-50 rounded-lg mt-6">
      <p class="text-gray-500">Нажмите кнопку "Загрузить данные" для получения информации с сервера</p>
    </div>
  </div>
</template>

<script setup>
import { useCounterStore } from '../stores/counter'

const store = useCounterStore()

const loadData = async () => {
  await store.getApidata()
}
</script>
