import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import VueMarkdown from 'vue-markdown-render'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.component('VueMarkdown', VueMarkdown)

app.mount('#app')
