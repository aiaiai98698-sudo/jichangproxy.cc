<template>
  <figure class="jcp-hero-visual" aria-label="森林绿纸质翻页台历、橙色书签与象牙白机械计时器示意">
    <svg
      viewBox="0 0 460 360"
      width="460"
      height="360"
      role="img"
      aria-labelledby="hero-svg-title"
    >
      <title id="hero-svg-title">台历代表服务有效期，计时器代表流量周期，书签代表使用手册</title>
      <defs>
        <pattern id="dotGrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="#C9D8D0" />
        </pattern>
        <filter id="softShadow" x="-15%" y="-15%" width="140%" height="145%">
          <feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#125742" flood-opacity="0.14" />
        </filter>
        <filter id="cardShadow" x="-15%" y="-15%" width="140%" height="145%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#064B38" flood-opacity="0.12" />
        </filter>
      </defs>

      <!-- 精密点阵纸面底 -->
      <rect x="8" y="8" width="444" height="344" rx="22" fill="#F4F8F5" stroke="#DFE6E2" stroke-width="1.5" />
      <rect x="20" y="20" width="420" height="320" rx="16" fill="url(#dotGrid)" opacity="0.72" />

      <!-- 森林绿台历支架 -->
      <g filter="url(#softShadow)">
        <path d="M58 292 L84 86 Q86 72 100 72 L274 72 Q288 72 290 86 L316 292 Z" fill="#064B38" />
        <path d="M46 296 L328 296 L316 276 L58 276 Z" fill="#125742" />
      </g>

      <!-- 厚纸质翻页台历卡片 -->
      <g filter="url(#cardShadow)">
        <rect x="82" y="102" width="210" height="176" rx="12" fill="#E3ECE7" />
        <rect x="78" y="96" width="210" height="176" rx="12" fill="#FFFFFF" stroke="#D1DDD6" stroke-width="1.5" />
        <!-- 台历顶部森林绿条 -->
        <path d="M78 108 A12 12 0 0 1 90 96 L276 96 A12 12 0 0 1 288 108 L288 136 L78 136 Z" fill="#125742" />
        <!-- 活页金属环 -->
        <g fill="#E7F3EB" stroke="#064B38" stroke-width="2">
          <rect x="108" y="82" width="12" height="26" rx="6" />
          <rect x="148" y="82" width="12" height="26" rx="6" />
          <rect x="188" y="82" width="12" height="26" rx="6" />
          <rect x="228" y="82" width="12" height="26" rx="6" />
        </g>

        <!-- 台历文字内容 -->
        <text x="96" y="121" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="11.5" font-weight="600" fill="#E7F3EB" letter-spacing="0.8">服务有效期 · VALIDITY</text>
        <text x="100" y="206" font-family="ui-monospace, Menlo, monospace" font-size="68" font-weight="800" fill="#19221F">365</text>
        <text x="234" y="204" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="16" font-weight="700" fill="#56645D">天</text>

        <!-- 分隔线与注脚 -->
        <line x1="98" y1="226" x2="268" y2="226" stroke="#DFE6E2" stroke-width="1.5" />
        <text x="98" y="248" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="11.5" fill="#56645D">付款周期 ≠ 流量重置周期</text>
        <circle cx="258" cy="244" r="5" fill="#125742" />

        <!-- 橙色书签 -->
        <path d="M240 96 L266 96 L266 172 L253 160 L240 172 Z" fill="#F47A24" />
        <path d="M240 96 L266 96 L266 102 L240 102 Z" fill="#D4600F" />
      </g>

      <!-- 象牙白机械计时器（代表流量周期） -->
      <g transform="translate(278, 178)" filter="url(#cardShadow)">
        <rect x="64" y="-14" width="24" height="12" rx="4" fill="#125742" />
        <rect x="52" y="-20" width="48" height="8" rx="4" fill="#064B38" />
        <circle cx="76" cy="76" r="76" fill="#FAF8F2" stroke="#125742" stroke-width="5" />
        <circle cx="76" cy="76" r="64" fill="#FFFFFF" stroke="#DFE6E2" stroke-width="1.5" />
        <!-- 刻度 -->
        <g stroke="#56645D" stroke-width="2" stroke-linecap="round">
          <line x1="76" y1="19" x2="76" y2="28" />
          <line x1="133" y1="76" x2="124" y2="76" />
          <line x1="76" y1="133" x2="76" y2="124" />
          <line x1="19" y1="76" x2="28" y2="76" />
        </g>
        <!-- 进度弧（橙色书签强调） -->
        <path d="M76 28 A48 48 0 1 1 32 95" fill="none" stroke="#F47A24" stroke-width="7" stroke-linecap="round" />
        <!-- 指针与中心 -->
        <line x1="76" y1="76" x2="76" y2="42" stroke="#19221F" stroke-width="3.5" stroke-linecap="round" />
        <line x1="76" y1="76" x2="103" y2="86" stroke="#125742" stroke-width="3" stroke-linecap="round" />
        <circle cx="76" cy="76" r="6" fill="#125742" />
        <text x="76" y="109" text-anchor="middle" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#125742">流量周期</text>
      </g>

      <!-- 底部角注 -->
      <rect x="44" y="312" width="166" height="22" rx="11" fill="#FFFFFF" stroke="#DFE6E2" stroke-width="1" />
      <circle cx="58" cy="323" r="4" fill="#F47A24" />
      <text x="68" y="327" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="11" fill="#56645D">手册书签 · 本地可复算工具</text>
    </svg>
  </figure>
</template>

<style scoped>
.jcp-hero-visual {
  margin: 0;
  width: 100%;
  max-width: 460px;
}
.jcp-hero-visual svg {
  display: block;
  width: 100%;
  height: auto;
}
</style>
