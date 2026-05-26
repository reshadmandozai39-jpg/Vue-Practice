import { createApp } from 'vue'
import App from './App.vue'
import router from '@/router/index.js' // <-- Nutze das @/ und schreibe /index.js aus

const app = createApp(App)
app.use(router)
app.mount('#app')