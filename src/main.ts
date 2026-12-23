import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import './style.css'
import App from './App.vue'

// The mock API exists only on the development server. It is loaded on demand so that a build never carries it.
if (import.meta.env.DEV && import.meta.env.VITE_USE_MOCK === 'true') {
  const { setupMocks } = await import('./mocks')
  setupMocks()
}

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
