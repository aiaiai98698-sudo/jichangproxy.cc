<script setup lang="ts">
import { computed } from 'vue'
import StatusBadge from './StatusBadge.vue'

const props = defineProps<{
  src: string
  previewSrc?: string
  alt: string
  title: string
  caption: string
  width?: number | null
  height?: number | null
  status?: string
  testedAt?: string
  limitations?: string
}>()

const displaySrc = computed(() => {
  if (props.previewSrc) return props.previewSrc
  const m = props.src.match(/^(\/evidence\/speedtest-2026-08-11)\/([^/]+)\.png$/)
  if (m) return `${m[1]}/preview/${m[2]}.jpg`
  return props.src
})

const hasPreview = computed(() => displaySrc.value !== props.src)
</script>

<template>
  <figure class="jcp-ev-frame">
    <div class="jcp-ev-head">
      <strong>{{ title }}</strong>
      <StatusBadge :status="status || 'measured'" />
    </div>
    <div class="jcp-ev-meta">
      <span v-if="testedAt" class="tabular-nums">记录时间：{{ testedAt }}</span>
      <span>来源：用户提供原始截图（保留原图数值与水印）</span>
      <a v-if="hasPreview" :href="src" target="_blank" rel="noopener noreferrer">查看未压缩 PNG 原图 ↗</a>
    </div>
    <a :href="src" target="_blank" rel="noopener noreferrer" class="jcp-ev-img-link">
      <img
        :src="displaySrc"
        :alt="alt"
        :width="width || 1200"
        :height="height || 800"
        loading="lazy"
        decoding="async"
      />
    </a>
    <figcaption class="jcp-ev-cap">
      <div>{{ caption }}</div>
      <small v-if="limitations">限制说明：{{ limitations }}</small>
    </figcaption>
  </figure>
</template>

<style scoped>
.jcp-ev-frame {
  margin: 18px 0;
  padding: 16px;
  border: 1px solid var(--jcp-border);
  border-radius: var(--jcp-radius-lg);
  background: var(--jcp-surface);
}
.jcp-ev-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}
.jcp-ev-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 16px;
  margin: 6px 0 12px;
  font-size: 12.5px;
  color: var(--jcp-muted);
}
.jcp-ev-img-link {
  display: block;
}
.jcp-ev-frame img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: var(--jcp-radius-md);
  border: 1px solid var(--jcp-border);
  background: #FFFFFF;
}
.jcp-ev-cap {
  margin-top: 10px;
  font-size: 13px;
  color: var(--jcp-ink);
  line-height: 1.55;
}
.jcp-ev-cap small {
  display: block;
  margin-top: 4px;
  color: var(--jcp-muted);
  font-size: 12px;
}
</style>
