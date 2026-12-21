<script setup lang="ts">
import { ref, computed } from 'vue'
import clientsData from '@/data/generated/clients.json'
import type { ClientRecord } from '@/schemas/types'
import StatusBadge from '../StatusBadge.vue'

const allClients = clientsData as ClientRecord[]
const platform = ref('all')
const keyword = ref('')

const platformOptions = [
  { key: 'all', label: '全部平台' },
  { key: 'windows', label: 'Windows' },
  { key: 'android', label: 'Android' },
  { key: 'ios', label: 'iOS / iPadOS' },
  { key: 'macos', label: 'macOS' },
  { key: 'linux', label: 'Linux' },
  { key: 'router', label: 'OpenWrt / 路由' },
]

const filtered = computed(() => {
  const q = keyword.value.trim().toLowerCase()
  return allClients.filter((c) => {
    const platOk = platform.value === 'all' || c.platformSlugs.includes(platform.value)
    const textOk =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.researchFocus.toLowerCase().includes(q) ||
      c.features.toLowerCase().includes(q) ||
      c.platformsRaw.toLowerCase().includes(q)
    return platOk && textOk
  })
})
</script>

<template>
  <section class="jcp-tool-box" aria-label="客户端兼容性查询">
    <div class="jcp-cm-bar">
      <div class="jcp-cm-chips">
        <button
          v-for="opt in platformOptions"
          :key="opt.key"
          type="button"
          :class="{ active: platform === opt.key }"
          @click="platform = opt.key"
        >
          {{ opt.label }}
        </button>
      </div>
      <input
        v-model="keyword"
        type="search"
        placeholder="搜索客户端、内核（Mihomo / sing-box / Xray）..."
      />
    </div>
    <p class="jcp-cm-count tabular-nums">共匹配 {{ filtered.length }} / {{ allClients.length }} 份客户端档案（软件通用能力 ≠ 所有机场套餐一定兼容）</p>
    <div class="jcp-table-wrap">
      <table>
        <thead>
          <tr>
            <th>客户端</th>
            <th>资料支持平台</th>
            <th>研究重点 / 核心特征</th>
            <th>状态</th>
            <th>官方入口</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="c in filtered" :key="c.clientId">
            <td><strong><a :href="c.canonicalUrl">{{ c.name }}</a></strong></td>
            <td>{{ c.platformsRaw }}</td>
            <td>{{ c.researchFocus }}</td>
            <td><StatusBadge :status="c.status" custom-label="资料归档" /></td>
            <td>
              <a v-if="c.officialUrl" :href="c.officialUrl" target="_blank" rel="noopener noreferrer">官方项目 ↗</a>
              <span v-else>待核实</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
.jcp-tool-box {
  border: 1px solid var(--jcp-border);
  border-radius: var(--jcp-radius-lg);
  background: var(--jcp-surface);
  padding: 20px;
  margin: 18px 0;
}
.jcp-cm-bar {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.jcp-cm-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.jcp-cm-chips button {
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid var(--jcp-border-strong);
  background: var(--jcp-paper);
  color: var(--jcp-ink);
  font-size: 13px;
  cursor: pointer;
}
.jcp-cm-chips button.active {
  background: var(--jcp-forest);
  border-color: var(--jcp-forest);
  color: #FFFFFF;
}
.jcp-cm-bar input {
  min-height: 40px;
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid var(--jcp-border-strong);
  background: var(--jcp-paper);
}
.jcp-cm-count {
  margin: 10px 0 4px;
  font-size: 13px;
  color: var(--jcp-muted);
}
</style>
