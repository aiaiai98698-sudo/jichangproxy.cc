<script setup lang="ts">
import { ref, watch, nextTick, onMounted, onUnmounted } from 'vue'

const props = defineProps<{ open: boolean; initialQuery?: string }>()
const emit = defineEmits<{ (e: 'close'): void }>()

interface SearchHit {
  url: string
  title: string
  excerpt: string
  category: string
}

const query = ref('')
const activeCategory = ref('全部')
const results = ref<SearchHit[]>([])
const loading = ref(false)
const activeIdx = ref(0)
const engineLabel = ref('Pagefind 本地全文搜索')
const inputEl = ref<HTMLInputElement | null>(null)
let pagefindApi: any = null

const categories = ['全部', '使用手册', '问题排查', '品牌档案', '实用工具', '客户端', '研究报告', '技术百科']

const fallbackIndex: SearchHit[] = [
  { url: '/guide/basics/', title: '机场代理是什么：服务商、订阅与客户端分工', excerpt: '解释机场代理基础结构、三方责任边界与首次使用核查清单。', category: '使用手册' },
  { url: '/guide/getting-started/', title: '机场代理首次使用完整核查指南', excerpt: '从购买套餐、保存订阅到导入客户端与确认节点连通的完整路径。', category: '使用手册' },
  { url: '/guide/subscription/', title: '机场订阅地址与更新机制', excerpt: '订阅地址的作用、更新会刷新什么、以及如何避免凭据泄露。', category: '使用手册' },
  { url: '/guide/traffic/reset/', title: '机场流量多久重置一次', excerpt: '区分自然月、购买日和固定 30 天周期，说明未注明重置规则的核查方式。', category: '使用手册' },
  { url: '/guide/renewal/', title: '机场续费与有效期区别', excerpt: '续费是否重置流量、过期后能否恢复以及切换套餐注意事项。', category: '使用手册' },
  { url: '/troubleshooting/subscription/update-failed/', title: '机场订阅更新失败分类排查', excerpt: '按网络、域名、证书、客户端格式与订阅链接状态逐层定位。', category: '问题排查' },
  { url: '/troubleshooting/quota/active-but-unavailable/', title: '订阅没到期为什么不能用', excerpt: '核查流量耗尽、高倍率节点、设备限制与客户端代理状态。', category: '问题排查' },
  { url: '/brands/guangsuyun/', title: '光速云品牌深度档案与套餐周期研究', excerpt: '99元年付69GB/月、25元极速版168GB、147元一次性247GB与历史记录边界。', category: '品牌档案' },
  { url: '/brands/', title: '全部机场品牌档案库（34家）', excerpt: '15家指定商业推荐品牌顺序与19家其他/历史收录品牌结构化档案。', category: '品牌档案' },
  { url: '/plans/', title: '套餐规则数据库（231条原始记录）', excerpt: '完整保留付款周期、流量额度、重置口径与字段冲突标记。', category: '研究报告' },
  { url: '/research/billing-cycles/', title: '机场付款周期与流量周期交叉研究', excerpt: '严格41条年付记录中38条每月重置、2条Roxi冲突、1条快狸未知周期。', category: '研究报告' },
  { url: '/tools/subscription-calendar/', title: '订阅日历与 ICS 导出工具', excerpt: '管理到期日、确认重置日与续费提醒，支持导出日历文件。', category: '实用工具' },
  { url: '/tools/traffic-ledger/', title: '本地流量账本与耗尽预测', excerpt: '区分实际流量与计费倍率，估算剩余可用天数与每日预算。', category: '实用工具' },
  { url: '/tools/diagnosis/', title: '交互式故障诊断决策树', excerpt: '六步问答定位套餐、额度、订阅、设备、应用与网络异常。', category: '实用工具' },
  { url: '/tools/quota-estimator/', title: '年付与周期额度模拟器', excerpt: '对照按月清零、一次性总量与已确认结转三种模型。', category: '实用工具' },
  { url: '/tools/plan-comparison/', title: '套餐规则比较器', excerpt: '横向对比 2 至 4 个套餐的实际付款、周期与证据状态。', category: '实用工具' },
  { url: '/clients/', title: '客户端知识库（28份档案）', excerpt: '覆盖 Windows、Android、iOS、macOS、Linux 与 OpenWrt 主流客户端。', category: '客户端' },
  { url: '/knowledge/protocols/', title: '代理协议详解：VLESS、Trojan、Shadowsocks、Hysteria 2', excerpt: '说明常见代理协议与传输层、客户端兼容性的关系。', category: '技术百科' },
]

function inferCategory(url: string): string {
  if (url.startsWith('/guide')) return '使用手册'
  if (url.startsWith('/troubleshooting')) return '问题排查'
  if (url.startsWith('/brands') || url.startsWith('/recommendations')) return '品牌档案'
  if (url.startsWith('/tools')) return '实用工具'
  if (url.startsWith('/clients')) return '客户端'
  if (url.startsWith('/research') || url.startsWith('/plans') || url.startsWith('/compare')) return '研究报告'
  return '技术百科'
}

async function ensurePagefind() {
  if (pagefindApi !== null) return pagefindApi
  try {
    const modPath = '/pagefind/pagefind.js'
    pagefindApi = await (new Function('p', 'return import(p)'))(modPath)
    if (pagefindApi?.init) await pagefindApi.init()
    engineLabel.value = 'Pagefind 中文全文索引（已就绪）'
    return pagefindApi
  } catch {
    pagefindApi = false
    engineLabel.value = '内置快速检索（构建后启用 Pagefind 全文索引）'
    return false
  }
}

async function runSearch() {
  const q = query.value.trim()
  activeIdx.value = 0
  if (!q) {
    results.value = fallbackIndex.filter(
      (item) => activeCategory.value === '全部' || item.category === activeCategory.value
    )
    return
  }

  loading.value = true
  try {
    const pf = await ensurePagefind()
    if (pf) {
      const resp = await pf.search(q)
      const items: SearchHit[] = []
      for (const r of (resp.results || []).slice(0, 20)) {
        const d = await r.data()
        const cat = inferCategory(d.url || '/')
        if (activeCategory.value !== '全部' && cat !== activeCategory.value) continue
        items.push({
          url: d.url,
          title: d.meta?.title || d.url,
          excerpt: (d.excerpt || '').replace(/<[^>]+>/g, ''),
          category: cat,
        })
      }
      results.value = items
      loading.value = false
      return
    }
  } catch {
    // 回退内置检索
  }

  const lower = q.toLowerCase()
  results.value = fallbackIndex.filter((item) => {
    const catOk = activeCategory.value === '全部' || item.category === activeCategory.value
    const textOk =
      item.title.toLowerCase().includes(lower) ||
      item.excerpt.toLowerCase().includes(lower) ||
      item.category.includes(q)
    return catOk && textOk
  })
  loading.value = false
}

watch(() => props.open, async (val) => {
  if (val) {
    if (typeof props.initialQuery === 'string' && props.initialQuery.trim()) {
      query.value = props.initialQuery.trim()
    }
    await runSearch()
    await nextTick()
    inputEl.value?.focus()
  }
})

watch([query, activeCategory], () => {
  runSearch()
})

function handleKey(e: KeyboardEvent) {
  if (!props.open) return
  if (e.key === 'Escape') {
    emit('close')
  } else if (e.key === 'ArrowDown') {
    e.preventDefault()
    activeIdx.value = Math.min(results.value.length - 1, activeIdx.value + 1)
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    activeIdx.value = Math.max(0, activeIdx.value - 1)
  } else if (e.key === 'Enter' && results.value[activeIdx.value]) {
    window.location.href = results.value[activeIdx.value].url
    emit('close')
  }
}

onMounted(() => window.addEventListener('keydown', handleKey))
onUnmounted(() => window.removeEventListener('keydown', handleKey))
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="jcp-search-overlay" role="dialog" aria-modal="true" aria-label="全站搜索" @click.self="emit('close')">
      <div class="jcp-search-dialog">
        <div class="jcp-search-input-row">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <input
            ref="inputEl"
            v-model="query"
            type="search"
            placeholder="搜索教程、故障、光速云、流量重置、客户端..."
            aria-label="搜索关键词"
          />
          <button type="button" class="jcp-esc-btn" @click="emit('close')">Esc</button>
        </div>

        <div class="jcp-search-cats" role="tablist" aria-label="搜索分类筛选">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            class="jcp-cat-chip"
            :class="{ active: activeCategory === cat }"
            @click="activeCategory = cat"
          >
            {{ cat }}
          </button>
        </div>

        <div class="jcp-search-results">
          <div v-if="loading" class="jcp-search-empty">正在检索...</div>
          <div v-else-if="!results.length" class="jcp-search-empty">
            未找到匹配内容。试试搜索“流量重置”“订阅更新”“光速云”或“年付”。
          </div>
          <a
            v-for="(item, idx) in results"
            :key="item.url"
            :href="item.url"
            class="jcp-search-item"
            :class="{ active: idx === activeIdx }"
            @mouseenter="activeIdx = idx"
            @click="emit('close')"
          >
            <div class="jcp-search-item-top">
              <strong>{{ item.title }}</strong>
              <span class="jcp-search-cat">{{ item.category }}</span>
            </div>
            <p>{{ item.excerpt }}</p>
          </a>
        </div>

        <div class="jcp-search-foot">
          <span>{{ engineLabel }}</span>
          <span>Algolia：待配置环境变量后启用（当前回退本地索引）</span>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.jcp-search-overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(16, 32, 27, 0.5);
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 64px 16px 24px;
}
.jcp-search-dialog {
  width: min(680px, 100%);
  max-height: calc(100vh - 96px);
  display: flex;
  flex-direction: column;
  background: var(--jcp-paper);
  border-radius: var(--jcp-radius-lg);
  border: 1px solid var(--jcp-border);
  box-shadow: var(--jcp-shadow-md);
  overflow: hidden;
}
.jcp-search-input-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 16px;
  border-bottom: 1px solid var(--jcp-border);
  color: var(--jcp-muted);
}
.jcp-search-input-row input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 16px;
  color: var(--jcp-ink);
  background: transparent;
}
.jcp-esc-btn {
  border: 1px solid var(--jcp-border);
  background: var(--jcp-surface);
  color: var(--jcp-muted);
  border-radius: 6px;
  padding: 3px 8px;
  font-size: 12px;
  cursor: pointer;
}
.jcp-search-cats {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 10px 16px;
  background: var(--jcp-surface);
  border-bottom: 1px solid var(--jcp-border);
}
.jcp-cat-chip {
  border: 1px solid var(--jcp-border);
  background: var(--jcp-paper);
  color: var(--jcp-muted);
  border-radius: 999px;
  padding: 3px 10px;
  font-size: 12.5px;
  cursor: pointer;
}
.jcp-cat-chip.active {
  background: var(--jcp-forest);
  border-color: var(--jcp-forest);
  color: #FFFFFF;
}
.jcp-search-results {
  overflow-y: auto;
  padding: 8px;
  flex: 1;
}
.jcp-search-item {
  display: block;
  padding: 10px 12px;
  border-radius: 8px;
  color: var(--jcp-ink) !important;
  text-decoration: none !important;
}
.jcp-search-item.active,
.jcp-search-item:hover {
  background: var(--jcp-forest-soft);
}
.jcp-search-item-top {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  align-items: baseline;
}
.jcp-search-item p {
  margin: 4px 0 0;
  font-size: 13px;
  color: var(--jcp-muted);
  line-height: 1.5;
}
.jcp-search-cat {
  font-size: 11.5px;
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--jcp-surface);
  color: var(--jcp-forest-dark);
  border: 1px solid var(--jcp-border);
  white-space: nowrap;
}
.jcp-search-empty {
  padding: 28px 16px;
  text-align: center;
  color: var(--jcp-muted);
  font-size: 14px;
}
.jcp-search-foot {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 6px;
  padding: 9px 16px;
  font-size: 12px;
  color: var(--jcp-muted);
  border-top: 1px solid var(--jcp-border);
  background: var(--jcp-surface);
}

@media (max-width: 640px) {
  .jcp-search-overlay {
    padding: 12px;
  }
  .jcp-search-dialog {
    max-height: calc(100vh - 24px);
  }
}
</style>
