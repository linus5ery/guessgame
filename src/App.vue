<script setup>
import { ref } from 'vue'
import SplashIntro from './components/SplashIntro.vue'
import PlayBadge from './components/PlayBadge.vue'
import mainLogo from './assets/guess-series-logo.svg'
import gtwLogo from './assets/guess-logo.png'
import gbfLogo from './assets/gbf-logo.png'
import gbaLogo from './assets/gba-logo.png'
import authorLogo from './assets/logo.png'
import broccoli from './assets/showcase/broccoli.webp'
import donut from './assets/showcase/donut.webp'
import banana from './assets/showcase/banana.webp'
import pasta from './assets/showcase/pasta.webp'
import lion from './assets/showcase/lion.webp'
import whale from './assets/showcase/whale.webp'
import elephant from './assets/showcase/elephant.webp'
import tortoise from './assets/showcase/tortoise.webp'

const showSplash = ref(true)
const year = new Date().getFullYear()
const play = (id) => `https://play.google.com/store/apps/details?id=com.linusliew.${id}`

const games = [
  {
    id: 'gtw', name: 'Guess Translate Word', logo: gtwLogo, theme: 'gtw',
    tagline: 'Hello, 你好, apa khabar.',
    blurb: 'See a word in another language and guess what it means. Play game modes in English, 中文, Bahasa Melayu, हिन्दी, اردو, 한국어 and 日本語. The app itself is available in 13 languages including English, Chinese, Bahasa Malaysia, Hindi, Urdu, Korean, Japanese, Indonesian, Thai, German, French, Spanish and Bengali.',
    features: ['Short rounds that fit a coffee break', 'Hints show the language and how to say it', 'Track your streak as you learn'],
    chipsLabel: 'Game modes',
    chips: ['English', '中文', 'Bahasa Melayu', 'हिन्दी', 'اردو', '한국어', '日本語'],
    langsLabel: 'App language (13)',
    langs: ['English', 'Chinese', 'Bahasa Malaysia', 'Hindi', 'Urdu', 'Korean', 'Japanese', 'Indonesian', 'Thai', 'German', 'French', 'Spanish', 'Bengali'],
    preview: [],
  },
  {
    id: 'gbf', name: 'Guess Better Food', logo: gbfLogo, theme: 'gbf',
    tagline: 'Broccoli or donut?',
    blurb: 'Two foods appear and you pick the better one: healthier, more delicious or more energy. Learn what is on your plate.',
    features: ['Three modes with hundreds of levels', 'Green is correct, red is wrong', 'Climb the leaderboard and play offline'],
    chips: ['Healthy', 'Delicious', 'Energy'],
    preview: [{ n: 'Broccoli', i: broccoli }, { n: 'Donut', i: donut }, { n: 'Banana', i: banana }, { n: 'Pasta', i: pasta }],
  },
  {
    id: 'gba', name: 'Guess Better Animal', logo: gbaLogo, theme: 'gba',
    tagline: 'Lion or cat?',
    blurb: 'Two animals appear and you pick the better one: stronger, bigger or longer-lived. Learn fun animal facts as you play.',
    features: ['Three modes with hundreds of levels', 'Green is correct, red is wrong', 'Climb the leaderboard and play offline'],
    chips: ['Strong', 'Size', 'Age'],
    preview: [{ n: 'Lion', i: lion }, { n: 'Whale', i: whale }, { n: 'Elephant', i: elephant }, { n: 'Tortoise', i: tortoise }],
  },
]
const steps = [
  { t: 'See the pair', d: 'Four words, two foods or two animals appear on screen.' },
  { t: 'Make your guess', d: 'Tap the one you think is right before the round ends.' },
  { t: 'Learn and climb', d: 'Get instant feedback, build streaks and top the leaderboard.' },
]
</script>

<template>
  <SplashIntro v-if="showSplash" @done="showSplash = false" />

  <header class="nav">
    <div class="wrap nav-in">
      <a href="#top" class="brand"><img :src="mainLogo" alt="" /> Guess Series</a>
      <nav>
        <a href="#games">Games</a>
        <a href="#how">How it works</a>
        <a href="#download">Download</a>
      </nav>
    </div>
  </header>

  <main id="top">
    <section class="hero">
      <div class="wrap hero-in">
        <img class="main-logo" :src="mainLogo" alt="Guess Series logo" />
        <span class="eyebrow">Free on Android</span>
        <h1>Three little games.<br /><em>One big guess.</em></h1>
        <p>Learn words, food facts and animal trivia by making quick choices. Short rounds, instant feedback, zero pressure.</p>
        <div class="hero-logos">
          <img v-for="g in games" :key="g.id" :src="g.logo" :alt="g.name" />
        </div>
        <a class="cta" href="#download">Get the games</a>
      </div>
    </section>

    <section id="games" class="games">
      <div class="wrap">
        <div class="head">
          <span class="eyebrow">The series</span>
          <h2>Pick your guessing game</h2>
        </div>
        <article v-for="(g, i) in games" :key="g.id" class="game" :class="[g.theme, { flip: i % 2 }]">
          <div class="game-art">
            <img class="icon" :src="g.logo" :alt="g.name + ' app icon'" />
            <div v-if="g.preview.length" class="mini">
              <figure v-for="p in g.preview" :key="p.n"><img :src="p.i" :alt="p.n" /><figcaption>{{ p.n }}</figcaption></figure>
            </div>
            <div v-else class="words"><span>Hello</span><span>你好</span><span>Bonjour</span><span>Apa khabar</span></div>
          </div>
          <div class="game-copy">
            <span class="tag">{{ g.tagline }}</span>
            <h3>{{ g.name }}</h3>
            <p>{{ g.blurb }}</p>
            <div v-if="g.chipsLabel" class="chip-label">{{ g.chipsLabel }}</div>
            <div class="chips"><span v-for="c in g.chips" :key="c">{{ c }}</span></div>
            <template v-if="g.langs">
              <div class="chip-label">{{ g.langsLabel }}</div>
              <div class="chips alt"><span v-for="c in g.langs" :key="c">{{ c }}</span></div>
            </template>
            <ul><li v-for="f in g.features" :key="f">{{ f }}</li></ul>
            <PlayBadge :href="play(g.id)" :label="'Download ' + g.name + ' from Play Store'" />
          </div>
        </article>
      </div>
    </section>

    <section id="how" class="how">
      <div class="wrap">
        <div class="head">
          <span class="eyebrow">How it works</span>
          <h2>Easy to learn, hard to put down</h2>
        </div>
        <ol class="steps">
          <li v-for="(s, i) in steps" :key="s.t"><b>{{ i + 1 }}</b><h3>{{ s.t }}</h3><p>{{ s.d }}</p></li>
        </ol>
      </div>
    </section>

    <section id="download" class="download">
      <div class="wrap">
        <h2>Ready to play?</h2>
        <p>Download the whole Guess series free from the Play Store.</p>
        <div class="dl-grid">
          <div v-for="g in games" :key="g.id" class="dl">
            <img :src="g.logo" :alt="g.name" />
            <span>{{ g.name }}</span>
            <PlayBadge :href="play(g.id)" :label="'Download ' + g.name + ' from Play Store'" />
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="wrap foot-in">
      <a class="by" href="https://linus5ery.github.io/linusliew/" target="_blank" rel="noopener">
        <span>Created by</span>
        <img :src="authorLogo" alt="Linus Liew" />
      </a>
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

.hero { text-align: center; padding: 88px 0 72px; background: radial-gradient(ellipse at 50% 0, #efdcff, transparent 65%); }
.hero-in { display: grid; justify-items: center; gap: 22px; }
h1 { font-size: clamp(2.4rem, 7vw, 4.4rem); }
h1 em { font-style: normal; background: linear-gradient(90deg, var(--purple), var(--food), var(--animal)); -webkit-background-clip: text; background-clip: text; color: transparent; }
.hero p { max-width: 560px; color: var(--muted); font-size: 1.15rem; }
.main-logo { width: 96px; height: 96px; filter: drop-shadow(0 12px 22px rgba(60,20,100,.3)); }
.hero-logos { display: flex; gap: 18px; margin: 10px 0; }
.hero-logos img { width: clamp(72px, 16vw, 108px); border-radius: 22%; box-shadow: 0 14px 30px rgba(60,20,100,.2); animation: float 4s ease-in-out infinite; }
.hero-logos img:nth-child(2) { animation-delay: .5s; }
.hero-logos img:nth-child(3) { animation-delay: 1s; }
@keyframes float { 50% { transform: translateY(-10px) rotate(2deg); } }
.cta { background: var(--purple); color: #fff; text-decoration: none; padding: 14px 32px; border-radius: 99px; font-weight: 600; transition: transform .2s, box-shadow .2s; }
.cta:hover { transform: translateY(-3px); box-shadow: 0 12px 24px rgba(167,60,220,.35); }

.head { text-align: center; display: grid; gap: 8px; margin-bottom: 48px; }
h2 { font-size: clamp(1.8rem, 4vw, 2.6rem); }
.games { padding: 40px 0 80px; }
.game { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: center; padding: 36px; border-radius: 32px; margin-bottom: 32px; background: var(--soft); }
.game.flip .game-art { order: 2; }
.gtw { --soft: #f3e4fc; --accent: #a73cdc; }
.gbf { --soft: #ffeadb; --accent: #e57a2b; }
.gba { --soft: #dff1fe; --accent: #2a8fd8; }
.game-art { display: grid; justify-items: center; gap: 22px; }
.icon { width: 140px; border-radius: 24%; box-shadow: 0 16px 34px rgba(0,0,0,.18); }
.mini { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; width: 100%; max-width: 380px; }
.mini figure { background: #fff; border-radius: 16px; padding: 8px; text-align: center; font-size: .75rem; font-weight: 600; transition: transform .25s; }
.mini figure:hover { transform: translateY(-6px) rotate(-2deg); }
.mini img { aspect-ratio: 1; object-fit: contain; }
.words { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; }
.words span { background: #fff; padding: 8px 16px; border-radius: 99px; font-weight: 600; color: var(--accent); }
.tag { color: var(--accent); font-weight: 700; font-size: .9rem; }
.game-copy { display: grid; gap: 14px; justify-items: start; }
.game-copy h3 { font-size: 2rem; }
.game-copy p { color: #4a4360; }
.chips { display: flex; flex-wrap: wrap; gap: 8px; }
.chips span { background: #fff; color: var(--accent); font-size: .8rem; font-weight: 600; padding: 4px 12px; border-radius: 99px; }
.chip-label { font-size: .75rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); margin-bottom: -6px; }
.chips.alt span { background: transparent; border: 1px solid var(--accent); }
.game-copy ul { list-style: none; display: grid; gap: 6px; margin-bottom: 6px; }
.game-copy li::before { content: "✓"; color: var(--accent); font-weight: 700; margin-right: 8px; }

.how { padding: 72px 0; background: #fff; }
.steps { list-style: none; display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.steps li { padding: 28px; border-radius: var(--radius); background: var(--bg); border: 1px solid #eee8f7; display: grid; gap: 8px; }
.steps b { width: 40px; height: 40px; border-radius: 50%; background: var(--purple); color: #fff; display: grid; place-items: center; }
.steps p { color: var(--muted); }

.download { text-align: center; padding: 88px 0; background: linear-gradient(160deg, #2b1448, #150d24); color: #fff; }
.download p { opacity: .8; margin: 8px 0 40px; }
.dl-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.dl { display: grid; justify-items: center; gap: 14px; padding: 28px 16px; background: rgba(255,255,255,.07); border-radius: var(--radius); }
.dl img { width: 88px; border-radius: 22%; }
.dl span { font-weight: 600; }

.footer { background: #0d0b14; color: #cfc8e0; padding: 36px 0; }
.foot-in { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; }
.by { display: flex; align-items: center; gap: 12px; text-decoration: none; font-size: .9rem; }
.by img { width: 56px; height: 56px; border-radius: 12px; }
.by:hover img { transform: scale(1.06); }
.by img { transition: transform .2s; }

@media (max-width: 820px) {
  .game { grid-template-columns: 1fr; padding: 24px; }
  .game.flip .game-art { order: 0; }
  .steps, .dl-grid { grid-template-columns: 1fr; }
  nav { gap: 14px; }
  .foot-in { justify-content: center; text-align: center; }
}
</style>
