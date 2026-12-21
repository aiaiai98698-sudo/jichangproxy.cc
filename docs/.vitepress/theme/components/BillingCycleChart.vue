<script setup lang="ts">
import cycleData from '@/data/generated/cycle-research.json'

const rows = [
  { label: '月付', count: cycleData.byBillingRaw['月付'] || 0, color: '#125742' },
  { label: '年付（严格）', count: cycleData.annualStrictSummary.total, color: '#064B38' },
  { label: '一次性付费', count: cycleData.oneTimeSummary.total, color: '#F47A24' },
  { label: '季付', count: cycleData.byBillingRaw['季付'] || 0, color: '#2F7D63' },
  { label: '半年付', count: cycleData.byBillingRaw['半年付'] || 0, color: '#4A9379' },
  { label: '两年付', count: cycleData.byBillingRaw['两年付'] || 0, color: '#6CA994' },
  { label: '三年付', count: cycleData.byBillingRaw['三年付'] || 0, color: '#8CBFB0' },
  { label: '1年（单列）', count: cycleData.byBillingRaw['1年'] || 0, color: '#C85A0D' },
]

const maxVal = Math.max(...rows.map((r) => r.count))
</script>

<template>
  <figure class="jcp-chart-card">
    <div class="jcp-chart-head">
      <div>
        <div class="jcp-chart-kicker">原始资料样本统计 · 231 条含价记录</div>
        <p class="jcp-chart-title">付款周期分布与年付流量口径拆解</p>
      </div>
      <span class="jcp-chart-date tabular-nums">资料日期 2026-12-09</span>
    </div>

    <div class="jcp-bars" role="img" aria-label="231条原始套餐记录的付款周期分布条形图">
      <div v-for="row in rows" :key="row.label" class="jcp-bar-row">
        <span class="jcp-bar-label">{{ row.label }}</span>
        <div class="jcp-bar-track">
          <div
            class="jcp-bar-fill"
            :style="{ width: `${Math.max(2, (row.count / maxVal) * 100)}%`, background: row.color }"
          />
        </div>
        <strong class="jcp-bar-val tabular-nums">{{ row.count }}</strong>
      </div>
    </div>

    <div class="jcp-chart-callout">
      <div>
        <strong class="tabular-nums">38 / 41</strong>
        <span>严格“年付”记录标为每月重置</span>
      </div>
      <div>
        <strong class="tabular-nums">2 / 41</strong>
        <span>Roxi 年付存在“/月”与“365天”字段冲突</span>
      </div>
      <div>
        <strong class="tabular-nums">1 / 41</strong>
        <span>快狸年付 30GB 未注明重置周期</span>
      </div>
    </div>

    <figcaption class="jcp-chart-note">
      数据来源：SRC-02 原始价格表解析（整理制图：jichangproxy.cc）。本统计仅反映授权资料包记录分布，不代表当前机场市场整体占比。
    </figcaption>
  </figure>
</template>

<style scoped>
.jcp-chart-card {
  margin: 20px 0;
  padding: 20px;
  background: var(--jcp-surface);
  border: 1px solid var(--jcp-border);
  border-radius: var(--jcp-radius-lg);
}
.jcp-chart-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 16px;
}
.jcp-chart-kicker {
  font-size: 12px;
  font-weight: 700;
  color: var(--jcp-forest);
  letter-spacing: 0.04em;
}
.jcp-chart-title {
  margin: 2px 0 0;
  font-size: 17px;
  font-weight: 700;
  color: var(--jcp-ink);
}
.jcp-chart-date {
  font-size: 12px;
  color: var(--jcp-muted);
  background: var(--jcp-paper);
  border: 1px solid var(--jcp-border);
  border-radius: 999px;
  padding: 2px 10px;
}
.jcp-bars {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.jcp-bar-row {
  display: grid;
  grid-template-columns: 108px minmax(0, 1fr) 36px;
  align-items: center;
  gap: 10px;
  font-size: 13.5px;
}
.jcp-bar-label {
  color: var(--jcp-ink);
  font-weight: 500;
}
.jcp-bar-track {
  height: 18px;
  background: #E7ECE9;
  border-radius: 6px;
  overflow: hidden;
}
.jcp-bar-fill {
  height: 100%;
  border-radius: 6px;
}
.jcp-bar-val {
  text-align: right;
  font-size: 13.5px;
  color: var(--jcp-ink);
}
.jcp-chart-callout {
  margin-top: 18px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
.jcp-chart-callout > div {
  background: var(--jcp-paper);
  border: 1px solid var(--jcp-border);
  border-radius: var(--jcp-radius-md);
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.jcp-chart-callout strong {
  font-size: 16px;
  color: var(--jcp-forest-dark);
}
.jcp-chart-callout span {
  font-size: 12px;
  color: var(--jcp-muted);
  line-height: 1.45;
}
.jcp-chart-note {
  margin-top: 12px;
  font-size: 12px;
  color: var(--jcp-muted);
  line-height: 1.5;
}
@media (max-width: 640px) {
  .jcp-chart-callout {
    grid-template-columns: 1fr;
  }
}
</style>
