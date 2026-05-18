<template>
  <div>
    <Myheader>
      <template #extra>
        <p class="text-xs mt-1">Лабораторная работа №12</p>
      </template>
    </Myheader>
    
    <nav class="bg-white shadow-md">
      <div class="px-6 py-4">
        <div class="flex space-x-6">
          <RouterLink to="/" class="text-gray-700 hover:text-blue-500" active-class="text-blue-600 font-bold">
            Главная
          </RouterLink>
          <RouterLink to="/api" class="text-gray-700 hover:text-blue-500" active-class="text-blue-600 font-bold">
            Данные с API
          </RouterLink>
          <RouterLink to="/form" class="text-gray-700 hover:text-blue-500" active-class="text-blue-600 font-bold">
            Отправить форму
          </RouterLink>
        </div>
      </div>
    </nav>
    
    <main>
      <RouterView />
    </main>
    
    <Myfooter />
  </div>
</template>

<script setup>
import Myheader from './components/Myheader.vue'
import Myfooter from './components/Myfooter.vue'
</script>

<style scoped>
/* Стили компонента */
</style>
