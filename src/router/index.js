import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/HomePage.vue'
import ApiPage from '../views/ApiPage.vue'
import FormPage from '../views/FormPage.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomePage
  },
  {
    path: '/api',
    name: 'api',
    component: ApiPage
  },
  {
    path: '/form',
    name: 'form',
    component: FormPage
  },
  // Перенаправление для несуществующих путей
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router