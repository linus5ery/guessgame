<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import gtw from '../assets/guess-logo.png'
import gbf from '../assets/gbf-logo.png'
import gba from '../assets/gba-logo.png'

const emit = defineEmits(['done'])
const leaving = ref(false)
const logos = [
  { src: gtw, alt: 'Guess Translate Word', delay: 0.2 },
  { src: gbf, alt: 'Guess Better Food', delay: 0.9 },
  { src: gba, alt: 'Guess Better Animal', delay: 1.6 },
]
let t1, t2
const close = () => {
  if (leaving.value) return
  leaving.value = true
  t2 = setTimeout(() => emit('done'), 600)
}
onMounted(() => {
  document.body.style.overflow = 'hidden'
  t1 = setTimeout(close, 3600)
})
onBeforeUnmount(() => {
  document.body.style.overflow = ''
  clearTimeout(t1); clearTimeout(t2)
})
</script>

<template>
  <div class="splash" :class="{ leaving }" role="dialog" aria-label="Welcome" @click="close">
    <div class="logos">
      <div v-for="(l, i) in logos" :key="i" class="pop" :style="{ animationDelay: l.delay + 's' }">
        <img :src="l.src" :alt="l.alt" />
        <span class="ring" :style="{ animationDelay: l.delay + 's' }"></span>
      </div>
    </div>
    <p class="title">Guess Series</p>
    <button class="skip" @click.stop="close">Skip</button>
  </div>
</template>

<style scoped>
.splash {
  position: fixed; inset: 0; z-index: 100;
  display: grid; place-content: center; justify-items: center; gap: 28px;
  background: radial-gradient(circle at 50% 40%, #3a1a5c, #150d24 70%);
  color: #fff; cursor: pointer;
  transition: opacity .6s ease, transform .6s ease;
}
.splash.leaving { opacity: 0; transform: scale(1.06); pointer-events: none; }
.logos { display: flex; gap: clamp(14px, 4vw, 36px); }
.pop { position: relative; width: clamp(80px, 22vw, 160px); aspect-ratio: 1; transform: scale(0); opacity: 0; animation: pop .7s cubic-bezier(.34, 1.56, .64, 1) forwards; }
.pop img { width: 100%; height: 100%; border-radius: 22%; box-shadow: 0 14px 40px rgba(0,0,0,.45); animation: bob 2.4s ease-in-out infinite; }
.pop:nth-child(2) img { animation-delay: .3s; }
.pop:nth-child(3) img { animation-delay: .6s; }
.ring { position: absolute; inset: 0; border-radius: 22%; border: 3px solid rgba(255,255,255,.7); opacity: 0; animation: ring .8s ease-out forwards; }
.title { font-size: 1.1rem; letter-spacing: .3em; text-transform: uppercase; opacity: 0; animation: fade .8s 2.3s forwards; }
.skip { position: absolute; top: 20px; right: 20px; background: rgba(255,255,255,.12); color: #fff; border: 0; padding: 8px 16px; border-radius: 99px; cursor: pointer; font: inherit; font-size: .85rem; }
.skip:hover { background: rgba(255,255,255,.25); }
@keyframes pop { 0% { transform: scale(0) rotate(-12deg); opacity: 0; } 100% { transform: scale(1) rotate(0); opacity: 1; } }
@keyframes ring { 0% { transform: scale(1); opacity: .9; } 100% { transform: scale(1.7); opacity: 0; } }
@keyframes bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
@keyframes fade { to { opacity: .85; } }
</style>
