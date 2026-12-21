<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vitepress'
import { TOP_NAV } from '@/data/nav'
import BrandLogo from './BrandLogo.vue'

const emit = defineEmits<{
  (e: 'open-search'): void
  (e: 'toggle-sidebar'): void
}>()

const route = useRoute()
const openMenu = ref<string | null>(null)
const mobileNavOpen = ref(false)

function isActive(link: string): boolean {
  const path = route.path
  if (link === '/') return path === '/'
  return path === link || path.startsWith(link)
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    openMenu.value = null
    mobileNavOpen.value = false
  }
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <header class="jcp-header">
    <div class="jcp-header-inner">
      <div class="jcp-header-left">
        <button
          type="button"
          class="jcp-icon-btn jcp-mobile-only"
          aria-label="展开目录菜单"
          @click="emit('toggle-sidebar')"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <path d="M4 7h16M4 12h16M4 17h12" />
          </svg>
        </button>
        <a href="/" class="jcp-brand-link" aria-label="机场代理首页">
          <BrandLogo />
        </a>
      </div>

      <nav class="jcp-nav" aria-label="主导航">
        <div
          v-for="item in TOP_NAV"
          :key="item.link"
          class="jcp-nav-item"
          @mouseenter="openMenu = item.text"
          @mouseleave="openMenu = null"
        >
          <div class="jcp-nav-trigger">
            <a :href="item.link" class="jcp-nav-link" :class="{ active: isActive(item.link) }">
              {{ item.text }}
            </a>
            <button
              v-if="item.children?.length"
              type="button"
              class="jcp-nav-chevron"
              :aria-expanded="openMenu === item.text"
              :aria-label="`展开${item.text}子菜单`"
              @click="openMenu = openMenu === item.text ? null : item.text"
            >
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M4 6l4 4 4-4" />
              </svg>
            </button>
          </div>
          <div
            v-if="item.children?.length && openMenu === item.text"
            class="jcp-dropdown"
            role="menu"
          >
            <div class="jcp-dropdown-desc">{{ item.description }}</div>
            <a
              v-for="child in item.children"
              :key="child.link"
              :href="child.link"
              class="jcp-dropdown-link"
              role="menuitem"
              @click="openMenu = null"
            >
              <span>{{ child.text }}</span>
              <small v-if="child.description">{{ child.description }}</small>
            </a>
          </div>
        </div>
      </nav>

      <div class="jcp-header-right">
        <button
          type="button"
          class="jcp-search-btn"
          aria-label="打开全站搜索（Ctrl+K）"
          @click="emit('open-search')"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <span class="jcp-search-label">搜索手册、品牌、故障...</span>
          <kbd class="jcp-kbd">⌘K</kbd>
        </button>

        <button
          type="button"
          class="jcp-icon-btn jcp-mobile-only"
          aria-label="展开全站导航"
          :aria-expanded="mobileNavOpen"
          @click="mobileNavOpen = !mobileNavOpen"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </div>

    <div v-if="mobileNavOpen" class="jcp-mobile-nav">
      <details v-for="item in TOP_NAV" :key="item.link" class="jcp-mobile-group">
        <summary>
          <a :href="item.link" @click="mobileNavOpen = false">{{ item.text }}</a>
        </summary>
        <ul>
          <li v-for="child in item.children" :key="child.link">
            <a :href="child.link" @click="mobileNavOpen = false">{{ child.text }}</a>
          </li>
        </ul>
      </details>
    </div>
  </header>
</template>

<style scoped>
.jcp-header {
  position: sticky;
  top: 0;
  z-index: 40;
  height: var(--jcp-header-h);
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--jcp-border);
}
.jcp-header-inner {
  max-width: var(--jcp-max-w);
  height: 100%;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.jcp-header-left {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}
.jcp-brand-link {
  text-decoration: none !important;
  display: inline-flex;
  align-items: center;
}
.jcp-nav {
  display: flex;
  align-items: center;
  gap: 4px;
}
.jcp-nav-item {
  position: relative;
}
.jcp-nav-trigger {
  display: inline-flex;
  align-items: center;
}
.jcp-nav-link {
  padding: 8px 10px;
  font-size: 14.5px;
  font-weight: 600;
  color: var(--jcp-ink);
  border-radius: 8px;
  text-decoration: none !important;
  white-space: nowrap;
}
.jcp-nav-link:hover,
.jcp-nav-link.active {
  color: var(--jcp-forest-dark);
  background: var(--jcp-forest-soft);
}
.jcp-nav-chevron {
  background: transparent;
  border: none;
  padding: 6px 4px 6px 0;
  margin-left: -4px;
  cursor: pointer;
  color: var(--jcp-muted);
  display: inline-flex;
  align-items: center;
}
.jcp-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 260px;
  padding: 10px;
  background: var(--jcp-paper);
  border: 1px solid var(--jcp-border);
  border-radius: var(--jcp-radius-md);
  box-shadow: var(--jcp-shadow-md);
  z-index: 60;
}
.jcp-dropdown-desc {
  font-size: 12px;
  color: var(--jcp-muted);
  padding: 4px 10px 8px;
  border-bottom: 1px solid var(--jcp-border);
  margin-bottom: 6px;
}
.jcp-dropdown-link {
  display: flex;
  flex-direction: column;
  padding: 8px 10px;
  border-radius: 7px;
  color: var(--jcp-ink) !important;
  text-decoration: none !important;
  font-size: 14px;
  font-weight: 500;
}
.jcp-dropdown-link small {
  font-size: 12px;
  color: var(--jcp-muted);
  font-weight: 400;
}
.jcp-dropdown-link:hover {
  background: var(--jcp-forest-soft);
  color: var(--jcp-forest-dark) !important;
}
.jcp-header-right {
  display: flex;
  align-items: center;
  gap: 8px;
}
.jcp-search-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 38px;
  padding: 0 12px;
  border-radius: 10px;
  border: 1px solid var(--jcp-border-strong);
  background: var(--jcp-surface);
  color: var(--jcp-muted);
  font-size: 13.5px;
  cursor: pointer;
}
.jcp-search-btn:hover {
  border-color: var(--jcp-forest);
  color: var(--jcp-ink);
}
.jcp-kbd {
  font-family: var(--jcp-font-mono);
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 5px;
  border: 1px solid var(--jcp-border);
  background: var(--jcp-paper);
  color: var(--jcp-muted);
}
.jcp-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 8px;
  border: 1px solid var(--jcp-border);
  background: var(--jcp-paper);
  color: var(--jcp-ink);
  cursor: pointer;
}
.jcp-mobile-only {
  display: none;
}
.jcp-mobile-nav {
  display: none;
}

@media (max-width: 1040px) {
  .jcp-search-label,
  .jcp-kbd {
    display: none;
  }
}

@media (max-width: 960px) {
  .jcp-nav {
    display: none;
  }
  .jcp-mobile-only {
    display: inline-flex;
  }
  .jcp-mobile-nav {
    display: block;
    position: fixed;
    top: var(--jcp-header-h);
    left: 0;
    right: 0;
    max-height: calc(100vh - var(--jcp-header-h));
    overflow-y: auto;
    background: var(--jcp-paper);
    border-bottom: 1px solid var(--jcp-border);
    padding: 12px 16px 20px;
    box-shadow: var(--jcp-shadow-md);
    z-index: 50;
  }
  .jcp-mobile-group {
    border-bottom: 1px solid var(--jcp-border);
    padding: 8px 0;
  }
  .jcp-mobile-group summary {
    font-weight: 700;
    cursor: pointer;
    padding: 4px 0;
  }
  .jcp-mobile-group ul {
    list-style: none;
    margin: 6px 0 4px;
    padding-left: 12px;
  }
  .jcp-mobile-group li {
    padding: 5px 0;
    font-size: 14.5px;
  }
}
</style>
