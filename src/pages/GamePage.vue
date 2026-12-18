<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import PlayBadge from '../components/PlayBadge.vue'
import { games, play, SITE } from '../data'
import { usePageHead, appLd } from '../head'

const route = useRoute()
const g = computed(() => games.find((x) => x.slug === route.params.slug))
const others = computed(() => games.filter((x) => x.slug !== route.params.slug))

const game = g.value
usePageHead({
  title: game.metaTitle,
  description: game.metaDesc,
  path: `/${game.slug}/`,
  ld: {
    '@context': 'https://schema.org',
    '@graph': [
      appLd(game, play),
      {
        '@type': 'FAQPage',
        mainEntity: game.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Guess Series', item: SITE + '/' },
          { '@type': 'ListItem', position: 2, name: game.name, item: `${SITE}/${game.slug}/` },
        ],
      },
    ],
  },
})
</script>

<template>
  <main v-if="g" class="gp" :class="g.theme">
    <section class="gp-hero">
      <div class="wrap gp-in">
        <img class="icon" :src="g.logo" :alt="g.name + ' app icon'" />
        <span class="eyebrow">Free on Android</span>
        <h1>{{ g.name }}</h1>
        <p class="lead">{{ g.heading }}</p>
        <PlayBadge :href="play(g.id)" :label="'Download ' + g.name + ' from Play Store'" />
      </div>
    </section>

    <section class="gp-sec">
      <div class="wrap narrow">
        <h2>About {{ g.name }}</h2>
        <p v-for="p in g.long" :key="p">{{ p }}</p>
        <div v-if="g.preview.length" class="mini">
          <figure v-for="p in g.preview" :key="p.n"><img :src="p.i" :alt="p.n" /><figcaption>{{ p.n }}</figcaption></figure>
        </div>
        <div class="chip-label">{{ g.chipsLabel }}</div>
        <div class="chips"><span v-for="c in g.chips" :key="c">{{ c }}</span></div>
        <ul class="feat"><li v-for="f in g.features" :key="f">{{ f }}</li></ul>
      </div>
    </section>

    <section class="gp-sec alt">
      <div class="wrap narrow">
        <h2>How to play {{ g.name }}</h2>
        <ol class="howto"><li v-for="s in g.steps" :key="s">{{ s }}</li></ol>
      </div>
    </section>

    <section class="gp-sec">
      <div class="wrap narrow">
        <h2>Frequently asked questions</h2>
        <div v-for="[q, a] in g.faq" :key="q" class="qa"><h3>{{ q }}</h3><p>{{ a }}</p></div>
      </div>
    </section>

    <section class="gp-sec alt">
      <div class="wrap narrow">
        <h2>More games in the series</h2>
        <div class="others">
          <RouterLink v-for="o in others" :key="o.id" :to="'/' + o.slug + '/'" class="other">
            <img :src="o.logo" :alt="o.name" />
            <span><b>{{ o.name }}</b><small>{{ o.tagline }}</small></span>
          </RouterLink>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.gtw { --soft: #f3e4fc; --accent: #a73cdc; }
.gbf { --soft: #ffeadb; --accent: #e57a2b; }
.gba { --soft: #dff1fe; --accent: #2a8fd8; }
.gp-hero { text-align: center; padding: 72px 0 56px; background: linear-gradient(180deg, var(--soft), transparent); }
.gp-in { display: grid; justify-items: center; gap: 18px; }
.icon { width: 132px; border-radius: 24%; box-shadow: 0 16px 34px rgba(0,0,0,.18); }
.lead { max-width: 560px; color: var(--muted); font-size: 1.2rem; }
.gp-sec { padding: 56px 0; }
.gp-sec.alt { background: #fff; }
.narrow { max-width: 760px; display: grid; gap: 16px; }
.narrow p { color: #4a4360; }
.mini { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
.mini figure { background: var(--soft); border-radius: 16px; padding: 8px; text-align: center; font-size: .8rem; font-weight: 600; }
.mini img { aspect-ratio: 1; object-fit: contain; }
.chip-label { font-size: .75rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); margin-bottom: -8px; }
.chips { display: flex; flex-wrap: wrap; gap: 8px; }
.chips span { background: var(--soft); color: var(--accent); font-size: .85rem; font-weight: 600; padding: 4px 12px; border-radius: 99px; }
.feat { list-style: none; display: grid; gap: 6px; }
.feat li::before { content: "✓"; color: var(--accent); font-weight: 700; margin-right: 8px; }
.howto { padding-left: 1.3rem; display: grid; gap: 10px; color: #4a4360; }
.qa h3 { font-size: 1.05rem; }
.qa p { margin-top: 4px; }
.others { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
.other { display: flex; align-items: center; gap: 14px; padding: 16px; border-radius: 20px; background: var(--bg); border: 1px solid #eee8f7; text-decoration: none; transition: transform .2s; }
.other:hover { transform: translateY(-3px); }
.other img { width: 64px; border-radius: 22%; }
.other span { display: grid; }
.other small { color: var(--muted); }
@media (max-width: 820px) { .others { grid-template-columns: 1fr; } .mini { grid-template-columns: repeat(2, 1fr); } }
</style>
