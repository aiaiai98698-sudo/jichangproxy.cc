<script setup lang="ts">
withDefaults(defineProps<{ compact?: boolean }>(), { compact: false })
</script>

<template>
  <span class="jcp-logo" :class="{ compact }">
    <svg
      class="jcp-logo-mark"
      viewBox="0 0 40 40"
      width="36"
      height="36"
      fill="none"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="36" height="36" rx="9" fill="#125742" />
      <path d="M10.5 9.5h13a4 4 0 0 1 4 4V30.5h-13a4 4 0 0 1-4-4v-17Z" fill="#FFFFFF" />
      <path d="M14.5 9.5v21" stroke="#125742" stroke-width="1.6" />
      <path d="M19.5 9.5h4.8v9l-2.4-1.9-2.4 1.9v-9Z" fill="#F47A24" />
      <path d="M17.5 23h6.5M17.5 26h4.2" stroke="#064B38" stroke-width="1.6" stroke-linecap="round" />
    </svg>
    <span v-if="!compact" class="jcp-logo-text">
      <strong class="jcp-logo-zh">机场代理</strong>
      <span class="jcp-logo-en">JICHANG PROXY</span>
    </span>
  </span>
</template>

<style scoped>
.jcp-logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  line-height: 1;
}
.jcp-logo-mark {
  display: block;
  flex-shrink: 0;
}
.jcp-logo-text {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.jcp-logo-zh {
  font-size: 18px;
  font-weight: 800;
  color: var(--jcp-ink);
  letter-spacing: -0.01em;
}
.jcp-logo-en {
  font-family: var(--jcp-font-mono);
  font-size: 9.5px;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: var(--jcp-muted);
}
</style>
