<script setup>
import { games, play } from '../data'
import { usePageHead } from '../head'

usePageHead({
  title: 'Terms and Conditions – Guess Series',
  description: 'Terms and conditions for using Guess Translate Word, Guess Better Food and Guess Better Animal.',
  path: '/terms-and-conditions/',
})
</script>

<template>
  <main class="legal">
    <div class="wrap">
      <h1>Terms and Conditions</h1>
      <p class="updated">Last updated: 22 December 2026</p>

      <p>These Terms apply to your use of this website and these Android apps (the "Apps"), provided by Linus Liew ("we", "us"):</p>
      <ul>
        <li v-for="g in games" :key="g.id"><a :href="play(g.id)" target="_blank" rel="noopener">{{ g.name }}</a></li>
      </ul>
      <p>By downloading or using the Apps, you agree to these Terms. If you do not agree, please do not use them.</p>

      <h2>Use of the Apps</h2>
      <p>We give you a personal, non-exclusive, non-transferable licence to use the Apps for non-commercial entertainment and learning. You must not:</p>
      <ul>
        <li>copy, modify, reverse engineer or redistribute the Apps, except where the law allows it;</li>
        <li>cheat, use bots or manipulate scores or leaderboards;</li>
        <li>use an offensive, unlawful or misleading user name, or impersonate others;</li>
        <li>interfere with or disrupt the Apps or the services they rely on.</li>
      </ul>

      <h2>Player profile and game progress</h2>
      <p>The Apps use a user ID and user name, and store your game progress with Firebase. We may change or remove user names, scores or progress that break these Terms. We cannot guarantee that progress will never be lost.</p>

      <h2>Advertising</h2>
      <p>The Apps are free and supported by ads from Google AdMob. We are not responsible for the products, services or content that advertisers promote.</p>

      <h2>Privacy</h2>
      <p>Our <RouterLink to="/privacy-policy/">Privacy Policy</RouterLink> explains what information we collect and how we use it.</p>

      <h2>Educational content</h2>
      <p>Translations, food comparisons and animal facts are for entertainment and general learning only. They may contain mistakes and are not professional, dietary or health advice.</p>

      <h2>Intellectual property</h2>
      <p>The Apps, this website, and their names, logos, artwork and content belong to us or our licensors.</p>

      <h2>Disclaimer and limitation of liability</h2>
      <p>The Apps are provided "as is" and "as available", without warranties of any kind. To the extent permitted by law, we are not liable for any indirect, incidental or consequential loss arising from your use of the Apps.</p>

      <h2>Changes and termination</h2>
      <p>We may update, suspend or discontinue the Apps, or update these Terms. The latest version is always on this page. Continuing to use the Apps after a change means you accept it. You can end this agreement at any time by uninstalling the Apps.</p>

      <h2>Contact us</h2>
      <p>Contact us using the developer contact details on the App's Google Play listing, or through <a href="https://linus5ery.github.io/linusliew/" target="_blank" rel="noopener">our website</a>.</p>
    </div>
  </main>
</template>
