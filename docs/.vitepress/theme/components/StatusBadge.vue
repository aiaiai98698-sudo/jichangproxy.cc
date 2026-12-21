<script setup lang="ts">
import { computed } from 'vue'
import { statusLabelZH } from '@/data/site-config'

const props = defineProps<{
  status: string
  customLabel?: string
}>()

const tone = computed(() => {
  const s = props.status
  if (s === 'verified' || s === 'measured' || s === 'approved' || s === 'published') return 'ok'
  if (s === 'conflict' || s === 'exhausted') return 'err'
  if (s === 'historical' || s === 'review_required' || s === 'needs_review' || s === 'watch') return 'warn'
  return 'info'
})

const label = computed(() => props.customLabel || statusLabelZH(props.status))
</script>

<template>
  <span class="jcp-badge" :class="`tone-${tone}`">
    <span class="jcp-badge-dot" aria-hidden="true" />
    <span>{{ label }}</span>
  </span>
</template>

<style scoped>
.jcp-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 9px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.5;
  white-space: nowrap;
}
.jcp-badge-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}
.tone-ok {
  background: var(--jcp-ok-bg);
  color: var(--jcp-ok-text);
}
.tone-warn {
  background: var(--jcp-warn-bg);
  color: var(--jcp-warn-text);
}
.tone-err {
  background: var(--jcp-err-bg);
  color: var(--jcp-err-text);
}
.tone-info {
  background: var(--jcp-info-bg);
  color: var(--jcp-info-text);
}
</style>
