<script setup>
defineProps({ href: { type: String, required: true }, label: { type: String, default: 'Download on Play Store' } })
</script>
<template>
  <a class="play-badge" :href="href" target="_blank" rel="noopener" :aria-label="label">
    <svg viewBox="0 0 24 25" aria-hidden="true">
      <path fill="#00a0ff" d="M1.2.6 13.1 12.5 1.2 24.4c-.3-.3-.4-.7-.4-1.2V1.8c0-.5.1-.9.4-1.2Z" />
      <path fill="#00f076" d="M1.2.6c.5-.5 1.2-.5 2-.1l14 7.9-4.1 4.1Z" />
      <path fill="#ff3a44" d="m1.2 24.4 11.9-11.9 4.1 4.1-14 7.9c-.8.4-1.5.4-2-.1Z" />
      <path fill="#ffd500" d="m17.2 8.4 4.7 2.7c1.3.7 1.3 2.1 0 2.8l-4.7 2.7-4.1-4.1Z" />
    </svg>
    <span><small>Download from</small><b>Play Store</b></span>
  </a>
</template>
<style scoped>
.play-badge {
  display: inline-flex; align-items: center; gap: 12px;
  background: #0d0b14; color: #fff; text-decoration: none;
  padding: 10px 20px 10px 16px; border-radius: 14px;
  border: 1px solid rgba(255,255,255,.18);
  transition: transform .2s, box-shadow .2s;
}
.play-badge:hover { transform: translateY(-3px); box-shadow: 0 12px 28px rgba(13,11,20,.3); }
.play-badge:focus-visible { outline: 3px solid var(--purple); outline-offset: 3px; }
svg { width: 28px; height: 30px; }
span { display: flex; flex-direction: column; line-height: 1.15; text-align: left; }
small { font-size: .68rem; letter-spacing: .04em; opacity: .85; }
b { font-size: 1.15rem; font-weight: 600; }
</style>
