<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import SplashIntro from './components/SplashIntro.vue'
import authorLogo from './assets/logo.png'
import { mainLogo } from './data'

const route = useRoute()
const showSplash = ref(false)
const year = new Date().getFullYear()
onMounted(() => { if (route.path === '/') showSplash.value = true })
</script>

<template>
  <SplashIntro v-if="showSplash" @done="showSplash = false" />

  <header class="nav">
    <div class="wrap nav-in">
      <RouterLink to="/" class="brand"><img :src="mainLogo" alt="" /> Guess Series</RouterLink>
      <nav>
        <RouterLink to="/#games">Games</RouterLink>
        <RouterLink to="/#how">How it works</RouterLink>
        <RouterLink to="/#download">Download</RouterLink>
      </nav>
    </div>
  </header>

  <RouterView />

  <footer class="footer">
    <div class="wrap foot-in">
      <a class="by" href="https://linus5ery.github.io/linusliew/" target="_blank" rel="noopener">
        <span>Created by</span>
        <img :src="authorLogo" alt="Linus Liew" />
      </a>
      <nav class="legal-links" aria-label="Legal">
        <RouterLink to="/privacy-policy/">Privacy Policy</RouterLink>
        <RouterLink to="/terms-and-conditions/">Terms and Conditions</RouterLink>
      </nav>
      <p>&copy; {{ year }} Linus Liew. All rights reserved.</p>
    </div>
  </footer>
</template>

<style scoped>
.nav { position: sticky; top: 0; z-index: 10; background: rgba(251,249,255,.85); backdrop-filter: blur(12px); border-bottom: 1px solid #eee8f7; }
.nav-in { display: flex; align-items: center; justify-content: space-between; height: 64px; }
.brand { display: flex; align-items: center; gap: 10px; font-weight: 700; text-decoration: none; }
.brand img { width: 32px; height: 32px; border-radius: 9px; }
nav { display: flex; gap: 22px; }
nav a { text-decoration: none; color: var(--muted); font-size: .95rem; font-weight: 500; }
nav a:hover { color: var(--purple); }

.footer { background: #0d0b14; color: #cfc8e0; padding: 36px 0; }
.foot-in { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; }
.legal-links { flex-wrap: wrap; justify-content: center; }
.legal-links a { color: inherit; font-size: .9rem; }
.legal-links a:hover { color: #fff; text-decoration: underline; }
.by { display: flex; align-items: center; gap: 12px; text-decoration: none; font-size: .9rem; }
.by img { width: 56px; height: 56px; border-radius: 12px; }
.by:hover img { transform: scale(1.06); }
.by img { transition: transform .2s; }

@media (max-width: 820px) {
  nav { gap: 14px; }
  .foot-in { justify-content: center; text-align: center; }
}
</style>
