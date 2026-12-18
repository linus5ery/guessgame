<script setup>
import PlayBadge from '../components/PlayBadge.vue'
import { games, appLanguages, steps, mainLogo, play, SITE } from '../data'
import { usePageHead, appLd } from '../head'

usePageHead({
  title: 'Guess Series: Free Android Guessing Games – Translate Word, Food & Animal',
  description: 'Free Android guessing games: learn words in 13 languages with Guess Translate Word, or pick the better food and animal in Guess Better Food and Guess Better Animal. Download on Google Play.',
  path: '/',
  ld: {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', name: 'Guess Series', url: SITE + '/' },
      { '@type': 'Person', name: 'Linus Liew', url: 'https://linus5ery.github.io/linusliew/' },
      ...games.map((g) => appLd(g, play)),
    ],
  },
})
</script>

<template>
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
            <ul><li v-for="f in g.features" :key="f">{{ f }}</li></ul>
            <PlayBadge :href="play(g.id)" :label="'Download ' + g.name + ' from Play Store'" />
            <RouterLink class="more" :to="'/' + g.slug + '/'">About {{ g.name }} →</RouterLink>
          </div>
        </article>
      </div>
    </section>

    <section id="languages" class="langs">
      <div class="wrap">
        <div class="head">
          <span class="eyebrow">13 app languages</span>
          <h2>Play in your own language</h2>
          <p>Guess Translate Word, Guess Better Food and Guess Better Animal are all available in 13 languages. Switch the app language anytime and every game follows.</p>
        </div>
        <ul class="lang-grid">
          <li v-for="l in appLanguages" :key="l.en"><b>{{ l.native }}</b><small>{{ l.en }}</small></li>
        </ul>
        <div class="lang-apps"><img v-for="g in games" :key="g.id" :src="g.logo" :alt="g.name" :title="g.name" /></div>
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
</template>

<style scoped>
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
.game-copy ul { list-style: none; display: grid; gap: 6px; margin-bottom: 6px; }
.game-copy li::before { content: "✓"; color: var(--accent); font-weight: 700; margin-right: 8px; }

.langs { padding: 72px 0; background: linear-gradient(180deg, var(--bg), #f1e8fb); }
.langs .head p { max-width: 620px; margin: 4px auto 0; color: var(--muted); }
.lang-grid { list-style: none; display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 14px; }
.lang-grid li { background: #fff; border: 1px solid #eee8f7; border-radius: 18px; padding: 16px 12px; text-align: center; display: grid; gap: 2px; transition: transform .2s, box-shadow .2s; }
.lang-grid li:hover { transform: translateY(-4px); box-shadow: 0 10px 22px rgba(60,20,100,.12); }
.lang-grid b { font-size: 1.1rem; color: var(--purple); }
.lang-grid small { color: var(--muted); font-size: .8rem; }
.lang-apps { display: flex; justify-content: center; gap: 14px; margin-top: 36px; }
.lang-apps img { width: 56px; border-radius: 22%; box-shadow: 0 8px 18px rgba(60,20,100,.2); }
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

.more { font-weight: 600; color: var(--accent); text-decoration: none; }
.more:hover { text-decoration: underline; }

@media (max-width: 820px) {
  .game { grid-template-columns: 1fr; padding: 24px; }
  .game.flip .game-art { order: 0; }
  .steps, .dl-grid { grid-template-columns: 1fr; }
}
</style>
