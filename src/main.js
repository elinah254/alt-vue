import { createApp, h } from 'vue'
import { createPinia } from 'pinia'
import { VueQueryPlugin, QueryClient } from '@tanstack/vue-query'
import App from './App.vue'
import router from './router'
import './styles/index.css'
import Toast, { POSITION } from 'vue-toastification'
import 'vue-toastification/dist/index.css'

const app = createApp(App)
app.use(createPinia())
app.use(router)

const queryClient = new QueryClient()
app.use(VueQueryPlugin, { queryClient })

app.use(Toast, { position: POSITION.TOP_RIGHT })
app.mount('#app')
