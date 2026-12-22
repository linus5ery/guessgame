<script setup>
import { games, play } from '../data'
import { usePageHead } from '../head'

usePageHead({
  title: 'Privacy Policy – Guess Series',
  description: 'How Guess Translate Word, Guess Better Food and Guess Better Animal collect, use and protect your data.',
  path: '/privacy-policy/',
})
</script>

<template>
  <main class="legal">
    <div class="wrap">
      <h1>Privacy Policy</h1>
      <p class="updated">Last updated: 22 December 2026</p>

      <p>This Privacy Policy explains how Linus Liew ("we", "us") handles information in these Android apps (the "Apps"):</p>
      <ul>
        <li v-for="g in games" :key="g.id"><a :href="play(g.id)" target="_blank" rel="noopener">{{ g.name }}</a></li>
      </ul>

      <h2>Information we collect</h2>
      <ul>
        <li><b>User ID and user name</b>, collected by all three Apps to identify your player profile.</li>
        <li><b>Game progress</b>, such as your levels, scores and streaks.</li>
        <li><b>Precise and approximate location</b>, collected for advertising through Google AdMob.</li>
      </ul>
      <p>We do <b>not</b> collect your email address or password.</p>

      <h2>How we use your information</h2>
      <ul>
        <li>To save and restore your game progress.</li>
        <li>To show your user name and score on leaderboards, where other players can see them.</li>
        <li>To display ads that support the free Apps.</li>
      </ul>

      <h2>Where your data is stored</h2>
      <p>Your game progress is stored using Firebase, a service provided by Google. Firebase processes this data on our behalf. See <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener">Privacy and Security in Firebase</a>.</p>

      <h2>Advertising</h2>
      <p>The Apps show ads using Google AdMob. To deliver and measure ads, the AdMob software in the Apps collects information from your device, including your precise and approximate location, IP address, device identifiers such as the advertising ID, and ad interaction and diagnostic data. Google handles this information under its own policies. See <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">How Google uses information from sites or apps that use its services</a> and the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google Privacy Policy</a>.</p>

      <h2>Sharing of information</h2>
      <p>We do not sell your data, and we do not share your user ID, user name or game progress with third-party advertisers. Information is handled by Google (Firebase and AdMob) as described above, and may be disclosed if the law requires it.</p>

      <h2>Your choices</h2>
      <ul>
        <li>You can turn off location access for the Apps in your device settings.</li>
        <li>You can reset or delete your advertising ID, or manage ad personalisation, in your device's Google settings.</li>
        <li>You can stop further collection by uninstalling the Apps.</li>
      </ul>

      <h2>Data retention and deletion</h2>
      <p>We keep your user ID, user name and game progress for as long as needed to provide the Apps. To ask us to access or delete your data, contact us with the name of the App and your user name or user ID.</p>

      <h2>Security</h2>
      <p>We take reasonable steps to protect your information. However, no method of transmission or storage is completely secure.</p>

      <h2>Children's privacy</h2>
      <p>If you are a parent or guardian and believe your child has provided information through the Apps that you want removed, contact us and we will delete it.</p>

      <h2>Changes to this policy</h2>
      <p>We may update this Privacy Policy from time to time. The latest version is always on this page, with the date it was last updated.</p>

      <h2>Contact us</h2>
      <p>Contact us using the developer contact details on the App's Google Play listing, or through <a href="https://linus5ery.github.io/linusliew/" target="_blank" rel="noopener">our website</a>.</p>
    </div>
  </main>
</template>
