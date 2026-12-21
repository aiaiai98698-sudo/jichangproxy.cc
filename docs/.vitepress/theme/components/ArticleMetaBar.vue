<script setup lang="ts">
import { useData, useRoute } from 'vitepress'
import { computed } from 'vue'
import { formatDateZH } from '@/data/site-config'
import StatusBadge from './StatusBadge.vue'

const { frontmatter } = useData()
const route = useRoute()

const sectionLabels: Record<string, string> = {
  guide: '使用手册',
  troubleshooting: '问题排查',
  clients: '客户端知识库',
  brands: '品牌档案',
  plans: '套餐规则',
  compare: '客观比较',
  recommendations: '场景推荐',
  tools: '实用工具',
  research: '研究报告',
  knowledge: '技术百科',
  scenarios: '使用场景',
  risk: '风险提示',
  methodology: '研究方法',
  evidence: '证据说明',
  changelog: '更新日志',
  about: '关于本站',
  disclosure: '商业说明',
  sitemap: '网站地图',
}

const crumbs = computed(() => {
  const parts = route.path
    .replace(/index\.html$/, '')
    .split('/')
    .filter(Boolean)
  const list: { text: string; link: string }[] = [{ text: '首页', link: '/' }]
  let acc = ''
  parts.forEach((p, idx) => {
    acc += '/' + p
    const isLast = idx === parts.length - 1
    list.push({
      text: isLast && frontmatter.value.title
        ? String(frontmatter.value.title).split('｜')[0].split('：')[0]
        : sectionLabels[p] || p,
      link: acc + '/',
    })
  })
  return list
})

const updated = computed(() => formatDateZH(frontmatter.value.dateModified || '2026-12-21'))
const status = computed(() => String(frontmatter.value.dataStatus || 'editorial'))
</script>

<template>
  <div class="jcp-article-head">
    <nav class="jcp-breadcrumb" aria-label="面包屑导航">
      <template v-for="(c, i) in crumbs" :key="c.link">
        <a v-if="i < crumbs.length - 1" :href="c.link">{{ c.text }}</a>
        <span v-else aria-current="page">{{ c.text }}</span>
        <span v-if="i < crumbs.length - 1" aria-hidden="true">/</span>
      </template>
    </nav>
    <div v-if="frontmatter.showMeta !== false" class="jcp-meta-strip">
      <span>修订日期：<strong class="tabular-nums">{{ updated }}</strong></span>
      <span v-if="frontmatter.dataStatus">
        数据状态：<StatusBadge :status="status" />
      </span>
      <span v-if="frontmatter.sourceRef">来源：{{ frontmatter.sourceRef }}</span>
    </div>
  </div>
</template>
