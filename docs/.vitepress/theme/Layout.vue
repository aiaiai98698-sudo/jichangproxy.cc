<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useData } from 'vitepress'
import SiteHeader from './components/SiteHeader.vue'
import DocSidebar from './components/DocSidebar.vue'
import SiteFooter from './components/SiteFooter.vue'
import SearchModal from './components/SearchModal.vue'
import HomePage from './components/HomePage.vue'
import ArticleMetaBar from './components/ArticleMetaBar.vue'

const { page, frontmatter } = useData()
const searchOpen = ref(false)
const searchInitialQuery = ref('')
const sidebarOpen = ref(false)

function openSearchWith(q = '') {
  searchInitialQuery.value = q
  searchOpen.value = true
}

const isHome = computed(() => frontmatter.value.layout === 'home')
const isNotFound = computed(() => page.value.isNotFound)
const isWide = computed(() => frontmatter.value.wide === true)

const headers = computed(() =>
  (page.value.headers || []).filter((h) => h.level === 2 || h.level === 3)
)
const showToc = computed(() => !isHome.value && !isNotFound.value && headers.value.length >= 2)

function onGlobalKey(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    searchOpen.value = true
  }
}

onMounted(() => window.addEventListener('keydown', onGlobalKey))
onUnmounted(() => window.removeEventListener('keydown', onGlobalKey))
</script>

<template>
  <div class="jcp-shell">
    <SiteHeader
      @open-search="openSearchWith('')"
      @toggle-sidebar="sidebarOpen = !sidebarOpen"
    />

    <div
      v-if="sidebarOpen"
      class="jcp-backdrop"
      aria-hidden="true"
      @click="sidebarOpen = false"
    />

    <div class="jcp-body" :class="{ 'has-toc': showToc }">
      <DocSidebar :mobile-open="sidebarOpen" @close="sidebarOpen = false" />

      <main class="jcp-main" :class="{ 'is-home': isHome }" data-pagefind-body>
        <template v-if="isNotFound">
          <div class="vp-doc">
            <h1>404：未找到该页面</h1>
            <p>你访问的路径可能已迁移、尚未发布，或地址拼写有误。</p>
            <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:18px">
              <a href="/" class="jcp-btn jcp-btn-primary">返回手册首页</a>
              <a href="/tools/diagnosis/" class="jcp-btn jcp-btn-secondary">打开故障诊断</a>
              <a href="/sitemap/" class="jcp-btn jcp-btn-outline">浏览网站地图</a>
            </div>
          </div>
        </template>

        <HomePage v-else-if="isHome" @quick-search="openSearchWith" />

        <article v-else class="vp-doc" :class="{ 'wide-content': isWide }">
          <ArticleMetaBar />

          <details v-if="showToc" class="jcp-mobile-toc">
            <summary>本页章节目录（{{ headers.length }}）</summary>
            <ul>
              <li v-for="h in headers" :key="h.slug" :style="{ paddingLeft: h.level === 3 ? '12px' : '0' }">
                <a :href="`#${h.slug}`">{{ h.title }}</a>
              </li>
            </ul>
          </details>

          <Content />
        </article>
      </main>

      <aside v-if="showToc" class="jcp-toc" aria-label="本页目录">
        <div class="jcp-toc-title">本页章节</div>
        <ul>
          <li
            v-for="h in headers"
            :key="h.slug"
            :style="{ paddingLeft: h.level === 3 ? '12px' : '0' }"
          >
            <a :href="`#${h.slug}`">{{ h.title }}</a>
          </li>
        </ul>
      </aside>
    </div>

    <SiteFooter />
    <SearchModal :open="searchOpen" :initial-query="searchInitialQuery" @close="searchOpen = false" />
  </div>
</template>
