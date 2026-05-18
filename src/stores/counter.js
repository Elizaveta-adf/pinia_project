import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', {
    state: () => ({
        // Данные для главной страницы
        appTitle: 'Моё Vue приложение',
        appDescription: 'Добро пожаловать в приложение, созданное с использованием Vue 3, Vue Router и Pinia',
        
        // Данные с API (2 страница)
        apiData: null,
        isLoading: false,
        error: null,
        
        // Данные для формы (3 страница)
        formData: {
            name: '',
            email: '',
            message: ''
        },
        submitResult: null,
        submitLoading: false
    }),
    
    getters: {
        // Вычисляемое свойство - количество загруженных записей
        apiDataCount: (state) => {
            return state.apiData ? state.apiData.length : 0
        },
        
        // Проверка заполнена ли форма
        isFormValid: (state) => {
            return state.formData.name && state.formData.email && state.formData.message
        }
    },
    
    actions: {
        // Действие для логирования (демонстрация работы actions)
        informdata() {
            console.log('Данная функция загружена')
        },
        
        // Получение данных с API (JSONPlaceholder - список пользователей)
        async getApidata() {
            this.isLoading = true
            this.error = null
            
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/users')
                const result = await response.json()
                this.apiData = result
                console.log(this.apiData)
            } catch (err) {
                this.error = err.message
                console.error('Ошибка при загрузке данных:', err)
            } finally {
                this.isLoading = false
            }
        },
        
        // Отправка данных формы POST-запросом
        async sendmessage() {
            this.submitLoading = true
            this.submitResult = null
            
            // Создаём объект для отправки
            let ContactForm = {
                title: this.formData.name,
                body: this.formData.message,
                email: this.formData.email,
                userId: 1,
            }
            
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
                    method: 'POST',
                    body: JSON.stringify({
                        ContactForm
                    }),
                    headers: {
                        'Content-type': 'application/json; charset=UTF-8',
                    },
                })
                
                const json = await response.json()
                this.submitResult = {
                    success: true,
                    message: 'Форма успешно отправлена!'
                }
                console.log(json)
                
                // Очищаем форму после успешной отправки
                this.formData = {
                    name: '',
                    email: '',
                    message: ''
                }
                
            } catch (err) {
                this.submitResult = {
                    success: false,
                    message: 'Ошибка при отправке формы'
                }
            } finally {
                this.submitLoading = false
            }
        }
    }
})