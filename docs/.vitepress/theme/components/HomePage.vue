<script setup lang="ts">
import brandsData from '@/data/generated/brands.json'
import cycleData from '@/data/generated/cycle-research.json'
import HeroVisual from './HeroVisual.vue'
import BillingCycleChart from './BillingCycleChart.vue'
import StatusBadge from './StatusBadge.vue'

const emit = defineEmits<{ (e: 'quick-search', q: string): void }>()

const quickQueries = ['99元年付', '流量重置', '订阅更新失败', 'Roxi', '光速云', 'OpenWrt']

const topBrands = (brandsData as Array<any>)
  .filter((b) => b.isRecommended)
  .sort((a, b) => (a.commercialRank ?? 99) - (b.commercialRank ?? 99))
  .slice(0, 8)

const symptoms = [
  { title: '首次购买不知道如何使用', desc: '分清服务商、订阅链接与客户端', link: '/guide/getting-started/' },
  { title: '订阅无法更新', desc: '网络、域名、证书与格式异常分类', link: '/troubleshooting/subscription/update-failed/' },
  { title: '流量突然用完', desc: '高倍率扣费、后台同步与重置规则', link: '/guide/traffic/' },
  { title: '没到期却无法使用', desc: '六步快速排除额度、配置与环境问题', link: '/troubleshooting/quota/active-but-unavailable/' },
  { title: '更换设备后无法使用', desc: '设备上限、并发限制与时间同步', link: '/guide/devices/' },
  { title: '部分应用无法连接', desc: '分流规则、DNS 解析与平台限制', link: '/troubleshooting/dns/' },
  { title: '续费后额度没有变化', desc: '看懂续费叠加、到期顺延与重置', link: '/guide/renewal/' },
  { title: '订阅地址疑似失效', desc: '判断过期、重置令牌与域名变更', link: '/guide/subscription/' },
]

const tools = [
  { name: '订阅日历', desc: '管理到期日、确认重置日，支持 ICS 日历导出', link: '/tools/subscription-calendar/', tag: '核心工具' },
  { name: '本地流量账本', desc: '区分实际流量与计费倍率，估算耗尽天数', link: '/tools/traffic-ledger/', tag: '本地计算' },
  { name: '交互式故障诊断', desc: '六步决策树定位问题归属与安全检查项', link: '/tools/diagnosis/', tag: '决策树' },
  { name: '年付与周期模拟器', desc: '对比按月清零、一次性总量与结转模型', link: '/tools/quota-estimator/', tag: '可复算' },
  { name: '套餐规则比较器', desc: '横向比较 2–4 个套餐的付款周期与证据', link: '/tools/plan-comparison/', tag: '规则对照' },
  { name: '客户端兼容性查询', desc: '按平台与格式筛选 28 份客户端档案', link: '/tools/client-matcher/', tag: '兼容性' },
  { name: '预算与套餐匹配', desc: '按月预算与用量主动筛选，不强制推荐', link: '/tools/budget-matcher/', tag: '主动筛选' },
  { name: '问题反馈清单', desc: '生成脱敏故障描述，不收集订阅与密码', link: '/tools/feedback-checklist/', tag: '隐私友好' },
]

const learningPath = [
  { step: '01', title: '基础概念', desc: '服务商、订阅与客户端各负责什么', link: '/guide/basics/' },
  { step: '02', title: '购买前核查', desc: '看懂付款周期、流量额度与设备条款', link: '/guide/getting-started/' },
  { step: '03', title: '客户端与格式', desc: '按设备选择合适的第三方通用软件', link: '/clients/' },
  { step: '04', title: '订阅管理', desc: '更新机制、配置备份与凭据保护', link: '/guide/subscription/' },
  { step: '05', title: '日常维护', desc: '流量重置周期、账本记录与续费', link: '/guide/traffic/reset/' },
  { step: '06', title: '异常排查', desc: '先定范围再动手，不盲目重买', link: '/troubleshooting/' },
]

const revisions = [
  { date: '2026-12-21', title: '机场付款周期与流量周期交叉研究（231条记录）', scope: '研究报告 V1.0', link: '/research/billing-cycles/' },
  { date: '2026-12-21', title: '光速云品牌深度档案：套餐周期、规则与历史资料边界', scope: '品牌档案 V1.0', link: '/brands/guangsuyun/' },
  { date: '2026-12-21', title: '订阅日历、本地流量账本与六步故障诊断树上线预览', scope: '工具套件 V1.0', link: '/tools/' },
  { date: '2026-12-21', title: '28 份客户端档案与 34 家品牌实体数据库完成结构化校验', scope: '数据底座 V1.0', link: '/evidence/' },
]
</script>

<template>
  <div class="jcp-home">
    <!-- 第一屏：手册主视觉 -->
    <section class="jcp-hero">
      <div class="jcp-hero-copy">
        <div class="jcp-kicker">
          <span class="jcp-bookmark-dot" aria-hidden="true" />
          中文机场代理使用手册与订阅管理中心
        </div>
        <h1>订阅没到期，流量怎么没了？</h1>
        <p class="jcp-hero-sub">分清服务到期、流量重置和订阅更新。</p>
        <p class="jcp-hero-lead">
          大多数“突然连不上”并不等于服务停运，而是把付款周期、额度重置周期和客户端配置刷新混为一谈。
          本手册用可复算的工具、清晰规则和可追溯的资料状态，带你从第一次使用管到每一次续订。
        </p>
        <div class="jcp-hero-actions">
          <a href="/tools/diagnosis/" class="jcp-btn jcp-btn-primary">开始排查</a>
          <a href="/tools/subscription-calendar/" class="jcp-btn jcp-btn-secondary">订阅日历</a>
        </div>
        <div class="jcp-quick-search" aria-label="快捷搜索热词">
          <span>快捷搜索：</span>
          <button
            v-for="q in quickQueries"
            :key="q"
            type="button"
            class="jcp-qs-chip"
            @click="emit('quick-search', q)"
          >
            {{ q }}
          </button>
        </div>
        <div class="jcp-hero-stats tabular-nums">
          <span><strong>34</strong> 家品牌档案</span>
          <span><strong>231</strong> 条原始套餐行</span>
          <span><strong>28</strong> 份客户端资料</span>
          <span><strong>8</strong> 个本地实用工具</span>
        </div>
      </div>
      <div class="jcp-hero-art">
        <HeroVisual />
      </div>
    </section>

    <!-- 看懂三个时间 -->
    <section class="jcp-section">
      <div class="jcp-sec-head">
        <h2>看懂三个时间，少走八成弯路</h2>
        <p>即使关闭全部推广链接，这三条规则也能帮你独立判断大多数订阅问题。</p>
      </div>
      <div class="jcp-three-times">
        <a href="/guide/renewal/" class="jcp-time-card">
          <span class="jcp-time-num tabular-nums">01</span>
          <h3>服务到期</h3>
          <p class="jcp-time-q">服务可以用到哪天？</p>
          <p class="jcp-time-desc">决定账户与订阅的整体有效期。过期后即便上月流量没用完，通常也会暂停连接。</p>
        </a>
        <a href="/guide/traffic/reset/" class="jcp-time-card">
          <span class="jcp-time-num tabular-nums">02</span>
          <h3>流量重置</h3>
          <p class="jcp-time-q">额度什么时候恢复？</p>
          <p class="jcp-time-desc">常见有自然月 1 日、购买日循环、固定 30 天和一次性不重置。未注明规则时不作推断。</p>
        </a>
        <a href="/guide/subscription/" class="jcp-time-card">
          <span class="jcp-time-num tabular-nums">03</span>
          <h3>订阅更新</h3>
          <p class="jcp-time-q">客户端何时刷新配置？</p>
          <p class="jcp-time-desc">只负责拉取最新节点列表与分流规则，不会延长有效期，也不会为你增加流量额度。</p>
        </a>
      </div>
    </section>

    <!-- 光速云横向品牌档案推荐区（显式商业披露） -->
    <section class="jcp-featured-band" aria-label="主推品牌档案">
      <div class="jcp-featured-left">
        <div class="jcp-featured-meta">
          <span class="jcp-bookmark-tag">品牌档案 · 第一商业主推</span>
          <StatusBadge status="user_supplied" custom-label="含推广关系说明" />
        </div>
        <h2>光速云：年付和按月给流量有什么区别？</h2>
        <p>
          以光速云资料为例：轻量版 99 元/年对应每月 69GB（折合 8.25 元/月，不能当作全年共享 828GB）；
          极速版 25 元/月对应 168GB/月；致敬斯诺克 147 永久套餐为 147 元一次性 247GB 总量。
          阅读档案前先看清周期规则与证据限制。
        </p>
      </div>
      <div class="jcp-featured-right">
        <a href="/brands/guangsuyun/" class="jcp-btn jcp-btn-primary">阅读档案</a>
        <a href="/brands/guangsuyun/#quota-rules" class="jcp-btn jcp-btn-outline">核对流量周期</a>
      </div>
    </section>

    <!-- 你现在遇到了什么问题？ -->
    <section class="jcp-section">
      <div class="jcp-sec-head">
        <h2>你现在遇到了什么问题？</h2>
        <p>先按症状定位原因范围，不要在未排查前盲目重买或重置全部配置。</p>
      </div>
      <div class="jcp-grid-4">
        <a v-for="s in symptoms" :key="s.title" :href="s.link" class="jcp-sym-card">
          <h3>{{ s.title }}</h3>
          <p>{{ s.desc }}</p>
          <span class="jcp-card-arrow">查看排查 →</span>
        </a>
      </div>
    </section>

    <!-- 订阅管理工具箱 -->
    <section class="jcp-section">
      <div class="jcp-sec-head jcp-sec-head-row">
        <div>
          <h2>订阅管理工具箱</h2>
          <p>全部工具默认在浏览器本地运行，不收集订阅地址、密码或支付凭证。</p>
        </div>
        <a href="/tools/" class="jcp-btn jcp-btn-outline">查看全部工具</a>
      </div>
      <div class="jcp-grid-4">
        <a v-for="t in tools" :key="t.link" :href="t.link" class="jcp-tool-card">
          <span class="jcp-tool-tag">{{ t.tag }}</span>
          <h3>{{ t.name }}</h3>
          <p>{{ t.desc }}</p>
        </a>
      </div>
    </section>

    <!-- 套餐规则研究 -->
    <section class="jcp-section">
      <div class="jcp-sec-head jcp-sec-head-row">
        <div>
          <h2>套餐规则研究（来自统一数据底座）</h2>
          <p>基于 {{ cycleData.totalRawRows }} 条原始含价格符号记录交叉统计，把冲突与缺失直接摊开。</p>
        </div>
        <a href="/research/billing-cycles/" class="jcp-btn jcp-btn-outline">阅读完整报告</a>
      </div>
      <div class="jcp-research-split">
        <BillingCycleChart />
        <div class="jcp-research-notes">
          <h3>本轮解析发现的关键口径差异</h3>
          <ul>
            <li><strong>41 条严格「年付」记录：</strong>38 条标为每月重置，2 条（Roxi）并存「/月」与「365天」冲突，1 条（快狸 30GB 档）未注明重置周期。</li>
            <li><strong>2 条写作「1年」单列：</strong>小明 Cloud 的 365天-600G 与 365天-2000G 属于全年总量，不混入按月重置口径。</li>
            <li><strong>{{ cycleData.oneTimeSummary.total }} 条一次性流量包：</strong>需区分“流量不过期”与“服务永久运营”，后者无法由套餐文字承诺。</li>
            <li><strong>{{ cycleData.malformedRows }} 条残缺原始行：</strong>涉及灵动云（1 条）与浪网（5 条），已保留原行待人工复核，不静默补齐。</li>
          </ul>
          <div class="jcp-research-links">
            <a href="/plans/">浏览 231 条原始套餐库 →</a>
            <a href="/research/quota-rules/">一次性流量包与结转研究 →</a>
          </div>
        </div>
      </div>
    </section>

    <!-- 重点品牌使用档案 -->
    <section class="jcp-section">
      <div class="jcp-sec-head jcp-sec-head-row">
        <div>
          <h2>重点品牌使用档案</h2>
          <p>商业展示顺序与客观条件比较分开管理；未核实在售状态的历史品牌不进入当前推荐表。</p>
        </div>
        <div class="jcp-inline-actions">
          <a href="/compare/" class="jcp-btn jcp-btn-outline">客观条件比较</a>
          <a href="/brands/" class="jcp-btn jcp-btn-secondary">全部 34 家品牌</a>
        </div>
      </div>
      <div class="jcp-brand-grid">
        <a v-for="b in topBrands" :key="b.brandId" :href="b.canonicalUrl" class="jcp-brand-card">
          <div class="jcp-brand-top">
            <span class="jcp-brand-rank tabular-nums">{{ String(b.commercialRank).padStart(2, '0') }}</span>
            <StatusBadge
              :status="b.isFeatured ? 'verified' : 'user_supplied'"
              :custom-label="b.isFeatured ? '第一主推' : '商业推荐'"
            />
          </div>
          <h3>{{ b.name }}</h3>
          <p class="jcp-brand-plan">{{ b.planCount }} 档原始记录 · {{ b.tierLabel }}</p>
          <span class="jcp-card-arrow">查看规则档案 →</span>
        </a>
      </div>
    </section>

    <!-- 从零开始使用路径 -->
    <section class="jcp-section">
      <div class="jcp-sec-head">
        <h2>从零开始使用机场代理</h2>
        <p>按生命周期顺序阅读，每篇先给直接答案，再列条件与下一步。</p>
      </div>
      <div class="jcp-path-grid">
        <a v-for="p in learningPath" :key="p.step" :href="p.link" class="jcp-path-card">
          <span class="jcp-path-step tabular-nums">{{ p.step }}</span>
          <div>
            <h3>{{ p.title }}</h3>
            <p>{{ p.desc }}</p>
          </div>
        </a>
      </div>
    </section>

    <!-- 最近修订记录 + 编辑方法 -->
    <section class="jcp-section jcp-bottom-split">
      <div class="jcp-card">
        <h2>最近修订的使用手册与研究记录</h2>
        <ul class="jcp-rev-list">
          <li v-for="r in revisions" :key="r.title">
            <span class="jcp-rev-date tabular-nums">{{ r.date }}</span>
            <div>
              <a :href="r.link">{{ r.title }}</a>
              <small>{{ r.scope }}</small>
            </div>
          </li>
        </ul>
        <a href="/changelog/" class="jcp-card-arrow">查看完整更新日志 →</a>
      </div>

      <div class="jcp-card-soft">
        <h2>研究方法、商业说明与纠错</h2>
        <p>
          本站将来源属性（原始截图、品牌资料、历史记录）、核验状态与编辑判断分开标注。
          商业主推仅决定展示位置，不等于测速第一、稳定性第一或无风险保证。
        </p>
        <div class="jcp-method-links">
          <a href="/methodology/">研究方法</a>
          <a href="/evidence/">证据分级</a>
          <a href="/disclosure/">商业说明</a>
          <a href="/risk/">风险边界</a>
          <a href="/about/">关于本站</a>
          <a href="https://t.me/XXFF555333" target="_blank" rel="noopener noreferrer">TG 纠错反馈 ↗</a>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.jcp-home {
  max-width: 1120px;
  margin: 0 auto;
}
.jcp-hero {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(300px, 0.85fr);
  gap: 32px;
  align-items: center;
  padding: 20px 0 36px;
  border-bottom: 1px solid var(--jcp-border);
}
.jcp-kicker {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 700;
  color: var(--jcp-forest-dark);
  background: var(--jcp-forest-soft);
  padding: 5px 12px;
  border-radius: 999px;
  margin-bottom: 14px;
}
.jcp-bookmark-dot {
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: var(--jcp-orange);
}
.jcp-hero h1 {
  font-size: clamp(2rem, 3.6vw, 2.95rem);
  line-height: 1.18;
  letter-spacing: -0.025em;
  margin: 0 0 12px;
  color: var(--jcp-ink);
  font-weight: 800;
}
.jcp-hero-sub {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--jcp-forest);
  margin: 0 0 14px;
}
.jcp-hero-lead {
  font-size: 15.5px;
  line-height: 1.75;
  color: var(--jcp-muted);
  margin: 0 0 22px;
  max-width: 560px;
}
.jcp-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 14px;
}
.jcp-quick-search {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-bottom: 18px;
  font-size: 12.5px;
  color: var(--jcp-muted);
}
.jcp-qs-chip {
  padding: 3px 10px;
  border-radius: 999px;
  border: 1px solid var(--jcp-border-strong);
  background: var(--jcp-paper);
  color: var(--jcp-forest-dark);
  font-size: 12.5px;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}
.jcp-qs-chip:hover {
  background: var(--jcp-forest-soft);
  border-color: var(--jcp-forest);
}
.jcp-hero-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 18px;
  font-size: 13px;
  color: var(--jcp-muted);
}
.jcp-hero-stats strong {
  color: var(--jcp-ink);
  font-size: 15px;
}
.jcp-hero-art {
  display: flex;
  justify-content: center;
}

.jcp-section {
  padding: 40px 0 12px;
}
.jcp-sec-head {
  margin-bottom: 20px;
}
.jcp-sec-head-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 12px;
}
.jcp-sec-head h2 {
  font-size: 1.5rem;
  line-height: 1.3;
  margin: 0 0 6px;
  color: var(--jcp-ink);
  font-weight: 800;
}
.jcp-sec-head p {
  margin: 0;
  color: var(--jcp-muted);
  font-size: 14.5px;
}
.jcp-inline-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.jcp-three-times {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}
.jcp-time-card {
  display: block;
  padding: 20px;
  border: 1px solid var(--jcp-border);
  border-top: 3px solid var(--jcp-forest);
  border-radius: var(--jcp-radius-lg);
  background: var(--jcp-paper);
  color: var(--jcp-ink) !important;
  text-decoration: none !important;
  transition: box-shadow 0.16s ease, border-color 0.16s ease;
}
.jcp-time-card:hover {
  border-color: var(--jcp-forest);
  box-shadow: var(--jcp-shadow-sm);
}
.jcp-time-num {
  font-family: var(--jcp-font-mono);
  font-size: 12px;
  font-weight: 700;
  color: var(--jcp-orange-dark);
}
.jcp-time-card h3 {
  margin: 6px 0 4px;
  font-size: 18px;
}
.jcp-time-q {
  margin: 0 0 8px;
  font-weight: 600;
  font-size: 14px;
  color: var(--jcp-forest-dark);
}
.jcp-time-desc {
  margin: 0;
  font-size: 13.5px;
  color: var(--jcp-muted);
  line-height: 1.6;
}

.jcp-featured-band {
  margin: 28px 0 4px;
  padding: 22px 24px;
  border: 1px solid #C5DFD0;
  border-left: 5px solid var(--jcp-orange);
  border-radius: var(--jcp-radius-lg);
  background: linear-gradient(90deg, #F3F9F5 0%, #FFFFFF 100%);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}
.jcp-featured-left {
  flex: 1 1 420px;
}
.jcp-featured-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}
.jcp-bookmark-tag {
  font-size: 12px;
  font-weight: 700;
  color: var(--jcp-orange-dark);
  background: var(--jcp-orange-soft);
  padding: 2px 10px;
  border-radius: 999px;
}
.jcp-featured-band h2 {
  margin: 0 0 8px;
  font-size: 1.32rem;
  color: var(--jcp-ink);
}
.jcp-featured-band p {
  margin: 0;
  font-size: 14px;
  color: var(--jcp-muted);
  line-height: 1.65;
}
.jcp-featured-right {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.jcp-grid-4 {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}
.jcp-sym-card,
.jcp-tool-card {
  display: flex;
  flex-direction: column;
  padding: 16px;
  border: 1px solid var(--jcp-border);
  border-radius: var(--jcp-radius-md);
  background: var(--jcp-paper);
  color: var(--jcp-ink) !important;
  text-decoration: none !important;
  transition: border-color 0.16s ease, background-color 0.16s ease;
}
.jcp-sym-card:hover,
.jcp-tool-card:hover {
  border-color: var(--jcp-forest);
  background: var(--jcp-surface);
}
.jcp-sym-card h3,
.jcp-tool-card h3 {
  margin: 0 0 6px;
  font-size: 15.5px;
  font-weight: 700;
}
.jcp-sym-card p,
.jcp-tool-card p {
  margin: 0 0 10px;
  font-size: 13px;
  color: var(--jcp-muted);
  line-height: 1.55;
  flex: 1;
}
.jcp-tool-tag {
  align-self: flex-start;
  font-size: 11px;
  font-weight: 700;
  color: var(--jcp-forest-dark);
  background: var(--jcp-forest-soft);
  padding: 2px 8px;
  border-radius: 999px;
  margin-bottom: 8px;
}
.jcp-card-arrow {
  font-size: 13px;
  font-weight: 600;
  color: var(--jcp-forest);
}

.jcp-research-split {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(260px, 0.75fr);
  gap: 20px;
  align-items: start;
}
.jcp-research-notes {
  padding: 20px;
  margin: 20px 0;
  background: var(--jcp-paper);
  border: 1px solid var(--jcp-border);
  border-radius: var(--jcp-radius-lg);
}
.jcp-research-notes h3 {
  margin: 0 0 12px;
  font-size: 16px;
}
.jcp-research-notes ul {
  margin: 0 0 14px;
  padding-left: 18px;
  font-size: 13.5px;
  color: var(--jcp-muted);
  line-height: 1.65;
}
.jcp-research-notes li {
  margin-bottom: 8px;
}
.jcp-research-notes strong {
  color: var(--jcp-ink);
}
.jcp-research-links {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13.5px;
  font-weight: 600;
}

.jcp-brand-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}
.jcp-brand-card {
  display: flex;
  flex-direction: column;
  padding: 16px;
  border: 1px solid var(--jcp-border);
  border-radius: var(--jcp-radius-md);
  background: var(--jcp-paper);
  color: var(--jcp-ink) !important;
  text-decoration: none !important;
}
.jcp-brand-card:hover {
  border-color: var(--jcp-forest);
  box-shadow: var(--jcp-shadow-sm);
}
.jcp-brand-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}
.jcp-brand-rank {
  font-family: var(--jcp-font-mono);
  font-size: 13px;
  font-weight: 700;
  color: var(--jcp-muted);
}
.jcp-brand-card h3 {
  margin: 0 0 4px;
  font-size: 16.5px;
}
.jcp-brand-plan {
  margin: 0 0 10px;
  font-size: 12.5px;
  color: var(--jcp-muted);
  flex: 1;
}

.jcp-path-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}
.jcp-path-card {
  display: flex;
  gap: 12px;
  padding: 16px;
  border: 1px solid var(--jcp-border);
  border-radius: var(--jcp-radius-md);
  background: var(--jcp-surface);
  color: var(--jcp-ink) !important;
  text-decoration: none !important;
}
.jcp-path-card:hover {
  border-color: var(--jcp-forest);
  background: var(--jcp-forest-soft);
}
.jcp-path-step {
  font-family: var(--jcp-font-mono);
  font-size: 13px;
  font-weight: 800;
  color: var(--jcp-forest);
  background: var(--jcp-paper);
  border: 1px solid var(--jcp-border);
  width: 34px;
  height: 34px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.jcp-path-card h3 {
  margin: 0 0 4px;
  font-size: 15px;
}
.jcp-path-card p {
  margin: 0;
  font-size: 13px;
  color: var(--jcp-muted);
}

.jcp-bottom-split {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
  gap: 18px;
  padding-bottom: 20px;
}
.jcp-bottom-split h2 {
  font-size: 1.2rem;
  margin: 0 0 14px;
}
.jcp-rev-list {
  list-style: none;
  margin: 0 0 12px;
  padding: 0;
}
.jcp-rev-list li {
  display: flex;
  gap: 12px;
  padding: 9px 0;
  border-bottom: 1px solid var(--jcp-border);
  font-size: 14px;
}
.jcp-rev-list li:last-child {
  border-bottom: none;
}
.jcp-rev-date {
  font-family: var(--jcp-font-mono);
  font-size: 12px;
  color: var(--jcp-muted);
  white-space: nowrap;
  padding-top: 3px;
}
.jcp-rev-list small {
  display: block;
  font-size: 12px;
  color: var(--jcp-muted);
}
.jcp-method-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}
.jcp-method-links a {
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid var(--jcp-border-strong);
  background: var(--jcp-paper);
  font-size: 13px;
  color: var(--jcp-ink);
  text-decoration: none;
}
.jcp-method-links a:hover {
  border-color: var(--jcp-forest);
  color: var(--jcp-forest-dark);
}

@media (max-width: 1024px) {
  .jcp-hero,
  .jcp-research-split,
  .jcp-bottom-split {
    grid-template-columns: 1fr;
  }
  .jcp-grid-4,
  .jcp-brand-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .jcp-three-times,
  .jcp-path-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .jcp-three-times,
  .jcp-grid-4,
  .jcp-brand-grid,
  .jcp-path-grid {
    grid-template-columns: 1fr;
  }
  .jcp-featured-band {
    padding: 18px;
  }
}
</style>
