<script setup lang="ts">
import { useRoute } from 'vitepress'
import { computed } from 'vue'
import { getSidebarForPath } from '@/data/nav'

const props = defineProps<{ mobileOpen: boolean }>()
const emit = defineEmits<{ (e: 'close'): void }>()
const route = useRoute()

const groups = computed(() => getSidebarForPath(route.path))

function isActive(link: string): boolean {
  const cur = route.path.replace(/index\.html$/, '')
  const normalizedCur = cur.endsWith('/') ? cur : cur + '/'
  const normalizedLink = link.endsWith('/') ? link : link + '/'
  return normalizedCur === normalizedLink
}
</script>

<template>
  <aside
    class="jcp-sidebar"
    :class="{ open: props.mobileOpen }"
    aria-label="文档目录"
  >
    <div class="jcp-sidebar-mobile-head">
      <strong>手册目录</strong>
      <button type="button" class="jcp-close-btn" aria-label="关闭目录" @click="emit('close')">
        ✕
      </button>
    </div>

    <div v-for="group in groups" :key="group.text" class="jcp-sb-group">
      <div class="jcp-sb-title">{{ group.text }}</div>
      <ul class="jcp-sb-list">
        <li v-for="item in group.items" :key="item.link">
          <a
            :href="item.link"
            class="jcp-sb-link"
            :class="{ active: isActive(item.link) }"
            @click="emit('close')"
          >
            {{ item.text }}
          </a>
        </li>
      </ul>
    </div>
  </aside>
</template>

<style scoped>
.jcp-sidebar {
  position: sticky;
  top: var(--jcp-header-h);
  align-self: start;
  max-height: calc(100vh - var(--jcp-header-h));
  overflow-y: auto;
  padding: 24px 14px 40px 18px;
  border-right: 1px solid var(--jcp-border);
  background: var(--jcp-paper);
}
.jcp-sidebar-mobile-head {
  display: none;
}
.jcp-sb-group {
  margin-bottom: 22px;
}
.jcp-sb-title {
  font-size: 12px;
  font-weight: 700;
  color: var(--jcp-muted);
  letter-spacing: 0.05em;
  padding: 0 10px 8px;
  border-bottom: 1px solid var(--jcp-border);
  margin-bottom: 8px;
}
.jcp-sb-list {
  list-style: none;
  margin: 0;
  padding: 0;
}
.jcp-sb-link {
  display: block;
  padding: 6.5px 10px;
  border-radius: 7px;
  font-size: 14px;
  line-height: 1.45;
  color: var(--jcp-ink);
  text-decoration: none !important;
  border-left: 2.5px solid transparent;
}
.jcp-sb-link:hover {
  background: var(--jcp-surface);
  color: var(--jcp-forest-dark);
}
.jcp-sb-link.active {
  background: var(--jcp-forest-soft);
  color: var(--jcp-forest-dark);
  font-weight: 700;
  border-left-color: var(--jcp-forest);
}
.jcp-close-btn {
  border: 1px solid var(--jcp-border);
  background: var(--jcp-surface);
  border-radius: 6px;
  padding: 4px 10px;
  cursor: pointer;
}

@media (max-width: 960px) {
  .jcp-sidebar {
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    width: min(300px, 84vw);
    max-height: 100vh;
    z-index: 60;
    padding: 16px 14px 32px;
    transform: translateX(-100%);
    transition: transform 0.2s ease;
    box-shadow: var(--jcp-shadow-md);
  }
  .jcp-sidebar.open {
    transform: translateX(0);
  }
  .jcp-sidebar-mobile-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 12px;
    margin-bottom: 14px;
    border-bottom: 1px solid var(--jcp-border);
  }
}
</style>
