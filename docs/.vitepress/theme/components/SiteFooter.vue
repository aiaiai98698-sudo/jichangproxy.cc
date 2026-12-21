<script setup lang="ts">
import { SITE_CONFIG } from '@/data/site-config'
import BrandLogo from './BrandLogo.vue'
</script>

<template>
  <footer class="jcp-footer">
    <div class="jcp-footer-inner">
      <div class="jcp-footer-brand">
        <BrandLogo />
        <p class="jcp-footer-tagline">{{ SITE_CONFIG.tagline }}</p>
        <p class="jcp-footer-notice">{{ SITE_CONFIG.editorialNotice }}</p>
        <p class="jcp-footer-tg">
          站长 Telegram：
          <a :href="SITE_CONFIG.telegramUrl" target="_blank" rel="noopener noreferrer">
            {{ SITE_CONFIG.telegramHandle }}
          </a>
        </p>
      </div>

      <div class="jcp-footer-cols">
        <div>
          <p class="jcp-footer-title">使用与排查</p>
          <ul>
            <li><a href="/guide/">使用手册总览</a></li>
            <li><a href="/guide/subscription/">订阅地址与更新</a></li>
            <li><a href="/guide/traffic/reset/">流量重置周期</a></li>
            <li><a href="/troubleshooting/">问题排查中心</a></li>
            <li><a href="/tools/">实用工具箱</a></li>
          </ul>
        </div>
        <div>
          <p class="jcp-footer-title">研究与数据</p>
          <ul>
            <li><a href="/brands/">品牌档案库（34家）</a></li>
            <li><a href="/brands/guangsuyun/">光速云深度档案</a></li>
            <li><a href="/plans/">套餐规则数据库</a></li>
            <li><a href="/research/billing-cycles/">年付周期交叉研究</a></li>
            <li><a href="/research/performance/">节点测速证据</a></li>
          </ul>
        </div>
        <div>
          <p class="jcp-footer-title">规范与说明</p>
          <ul>
            <li><a href="/about/">关于本站</a></li>
            <li><a href="/methodology/">研究方法</a></li>
            <li><a href="/evidence/">证据分级说明</a></li>
            <li><a href="/disclosure/">商业合作说明</a></li>
            <li><a href="/risk/">风险与消费提示</a></li>
          </ul>
        </div>
        <div>
          <p class="jcp-footer-title">治理与索引</p>
          <ul>
            <li><a href="/privacy/">隐私说明</a></li>
            <li><a href="/terms/">使用条款</a></li>
            <li><a href="/changelog/">更新日志</a></li>
            <li><a href="/sitemap/">HTML网站地图</a></li>
            <li><a href="/sitemap.xml">XML Sitemap</a></li>
            <li><a href="/knowledge/">技术百科</a></li>
            <li><a href="/clients/">客户端知识库</a></li>
          </ul>
        </div>
      </div>
    </div>

    <div class="jcp-footer-bottom">
      <span>© 2026 {{ SITE_CONFIG.name }}（{{ SITE_CONFIG.domain }}）· 独立中文使用手册与订阅管理中心</span>
      <span>数据状态标注以各页面为准 · 含商业推广链接页面均有显式说明</span>
    </div>
  </footer>
</template>

<style scoped>
.jcp-footer {
  background: var(--jcp-surface);
  border-top: 1px solid var(--jcp-border);
  margin-top: auto;
}
.jcp-footer-inner {
  max-width: var(--jcp-max-w);
  margin: 0 auto;
  padding: 40px 24px 28px;
  display: grid;
  grid-template-columns: minmax(240px, 340px) minmax(0, 1fr);
  gap: 36px;
}
.jcp-footer-tagline {
  margin: 12px 0 6px;
  font-weight: 700;
  color: var(--jcp-forest-dark);
  font-size: 14.5px;
}
.jcp-footer-notice {
  margin: 0 0 10px;
  font-size: 13px;
  color: var(--jcp-muted);
  line-height: 1.6;
}
.jcp-footer-tg {
  margin: 0;
  font-size: 13.5px;
}
.jcp-footer-cols {
  display: grid;
  grid-template-columns: repeat(4, minmax(120px, 1fr));
  gap: 20px;
}
.jcp-footer-title {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--jcp-ink);
  margin: 0 0 10px;
}
.jcp-footer-cols ul {
  list-style: none;
  margin: 0;
  padding: 0;
}
.jcp-footer-cols li {
  margin-bottom: 6px;
  font-size: 13.5px;
}
.jcp-footer-cols a {
  color: var(--jcp-muted);
}
.jcp-footer-cols a:hover {
  color: var(--jcp-forest-dark);
}
.jcp-footer-bottom {
  max-width: var(--jcp-max-w);
  margin: 0 auto;
  padding: 16px 24px 24px;
  border-top: 1px solid var(--jcp-border);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 20px;
  font-size: 12.5px;
  color: var(--jcp-muted);
}

@media (max-width: 900px) {
  .jcp-footer-inner {
    grid-template-columns: 1fr;
  }
  .jcp-footer-cols {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
