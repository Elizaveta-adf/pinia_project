<template>
  <nav class="bg-gray-800 text-white shadow-md">
    <div class="container mx-auto px-6 py-3">
      <div class="flex space-x-6">
        <RouterLink 
          to="/" 
          class="hover:text-blue-300 transition duration-200"
          active-class="text-blue-300 font-semibold"
        >
          Главная
        </RouterLink>
        <RouterLink 
          to="/api" 
          class="hover:text-blue-300 transition duration-200"
          active-class="text-blue-300 font-semibold"
        >
          Данные с API
        </RouterLink>
        <RouterLink 
          to="/form" 
          class="hover:text-blue-300 transition duration-200"
          active-class="text-blue-300 font-semibold"
        >
          Отправить форму
        </RouterLink>
      </div>
    </div>
  </nav>
</template>

<script setup>
// Компонент навигации
</script>