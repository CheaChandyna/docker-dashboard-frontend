import { createApp } from 'vue'
import './assets/stylesheets/styles.scss'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
import Vue3Toastify from 'vue3-toastify'
import 'vue3-toastify/dist/index.css'
import { toastConfig } from './utils/toastConfig.ts'

const app = createApp(App)
const pinia = createPinia()

app.use(Vue3Toastify, toastConfig)
app.use(pinia)
app.use(router)
app.mount('#app')
