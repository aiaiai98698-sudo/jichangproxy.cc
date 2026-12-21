<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { getAffiliateByBrandId, isAffiliateEnabled } from '@/data/affiliate-links'

const props = withDefaults(
  defineProps<{
    brandId: string
    label?: string
    variant?: 'primary' | 'accent' | 'outline'
    showDisclosure?: boolean
  }>(),
  { variant: 'primary', showDisclosure: true }
)

const enabled = ref(true)
onMounted(() => {
  enabled.value = isAffiliateEnabled()
})

const entry = computed(() => getAffiliateByBrandId(props.brandId))
const canRender = computed(
  () =>
    enabled.value &&
    entry.value &&
    entry.value.originalUrl &&
    entry.value.status !== 'historical_disabled' &&
    entry.value.status !== 'no_url'
)
</script>

<template>
  <span v-if="canRender && entry" class="jcp-aff-wrap">
    <a
      :href="entry.originalUrl"
      target="_blank"
      rel="nofollow sponsored noopener"
      class="jcp-btn"
      :class="`jcp-btn-${variant}`"
      data-affiliate-link="true"
      :data-brand-id="brandId"
    >
      {{ label || `前往${entry.displayName}查看` }}
      <span aria-hidden="true">↗</span>
    </a>
    <span v-if="showDisclosure" class="jcp-aff-note">
      {{ entry.disclosure }}
    </span>
  </span>
  <span v-else-if="entry" class="jcp-aff-disabled">
    （当前推广入口已关闭或为历史归档品牌，可继续阅读本站研究档案与计算工具）
  </span>
</template>

<style scoped>
.jcp-aff-wrap {
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
}
.jcp-aff-note {
  font-size: 12px;
  color: var(--jcp-muted);
  line-height: 1.45;
}
.jcp-aff-disabled {
  font-size: 13px;
  color: var(--jcp-muted);
  font-style: normal;
}
</style>
