import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import Home from './pages/Home.vue'
import GamePage from './pages/GamePage.vue'
import PrivacyPolicy from './pages/PrivacyPolicy.vue'
import Terms from './pages/Terms.vue'
import { games } from './data'
import './style.css'

export const routes = [
  { path: '/', component: Home },
  { path: '/privacy-policy/', component: PrivacyPolicy },
  { path: '/terms-and-conditions/', component: Terms },
  { path: '/:slug/', component: GamePage, beforeEnter: (to) => games.some((g) => g.slug === to.params.slug) || '/' },
]

export const createApp = ViteSSG(App, {
  routes,
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, top: 70, behavior: 'smooth' }
    return { top: 0 }
  },
}, () => {})
