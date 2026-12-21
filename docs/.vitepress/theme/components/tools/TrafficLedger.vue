<script setup lang="ts">
import { ref, computed } from 'vue'
import { calculateTrafficLedger } from '@/calculations/quota'

const totalQuotaGB = ref(168)
const usedQuotaGB = ref(54)
const dailyExpectedGB = ref(5)
const multiplier = ref(1)
const multiplierAlreadyApplied = ref(true)
const currentDate = ref('2026-12-21')
const nextResetDate = ref('2027-01-01')

const res = computed(() =>
  calculateTrafficLedger({
    totalQuotaGB: totalQuotaGB.value,
    usedQuotaGB: usedQuotaGB.value,
    dailyExpectedGB: dailyExpectedGB.value,
    multiplier: multiplier.value,
    multiplierAlreadyApplied: multiplierAlreadyApplied.value,
    currentDate: currentDate.value,
    nextResetDate: nextResetDate.value || undefined,
  })
)
</script>

<template>
  <section class="jcp-tool-box" aria-label="本地流量账本工具">
    <div class="jcp-tl-grid">
      <div class="jcp-tl-form">
        <div class="jcp-row-2">
          <label>
            <span>套餐总额度（GB）</span>
            <input v-model.number="totalQuotaGB" type="number" min="0" step="1" />
          </label>
          <label>
            <span>当前已使用（GB）</span>
            <input v-model.number="usedQuotaGB" type="number" min="0" step="0.5" />
          </label>
        </div>
        <div class="jcp-row-2">
          <label>
            <span>每日预计传输量（GB）</span>
            <input v-model.number="dailyExpectedGB" type="number" min="0" step="0.5" />
          </label>
          <label>
            <span>常用节点流量倍率（×）</span>
            <input v-model.number="multiplier" type="number" min="0.1" step="0.1" />
          </label>
        </div>
        <label class="jcp-check">
          <input v-model="multiplierAlreadyApplied" type="checkbox" />
          <span>后台“已使用量”已包含倍率（勾选后不重复乘以倍率）</span>
        </label>
        <div class="jcp-row-2">
          <label>
            <span>当前参考日期</span>
            <input v-model="currentDate" type="date" />
          </label>
          <label>
            <span>已确认下次重置日（可选）</span>
            <input v-model="nextResetDate" type="date" />
          </label>
        </div>
      </div>

      <div class="jcp-tl-out">
        <div class="jcp-progress-head">
          <span>已用比例 <strong class="tabular-nums">{{ res.usedPercent }}%</strong></span>
          <span>剩余额度 <strong class="tabular-nums">{{ res.remainingGB }} GB</strong></span>
        </div>
        <div class="jcp-progress-track">
          <div class="jcp-progress-fill" :class="`lvl-${res.riskLevel}`" :style="{ width: `${res.usedPercent}%` }" />
        </div>

        <div class="jcp-kpi-grid">
          <div class="jcp-kpi">
            <small>预计剩余可用天数</small>
            <strong class="tabular-nums">{{ res.estimatedDaysRemaining !== null ? `${res.estimatedDaysRemaining} 天` : '不估算' }}</strong>
          </div>
          <div class="jcp-kpi">
            <small>重置前每日可用预算</small>
            <strong class="tabular-nums">{{ res.dailyBudgetUntilResetGB !== null ? `${res.dailyBudgetUntilResetGB} GB/天` : '需填重置日' }}</strong>
          </div>
          <div class="jcp-kpi">
            <small>实际每日计费折算</small>
            <strong class="tabular-nums">{{ res.effectiveDailyBillingGB }} GB/天</strong>
          </div>
          <div class="jcp-kpi">
            <small>距下次重置</small>
            <strong class="tabular-nums">{{ res.daysUntilReset !== null ? `${res.daysUntilReset} 天` : '未填' }}</strong>
          </div>
        </div>

        <div class="jcp-risk-banner" :class="`lvl-${res.riskLevel}`">
          {{ res.riskMessage }}
        </div>
        <ul v-if="res.notes.length" class="jcp-notes">
          <li v-for="n in res.notes" :key="n">{{ n }}</li>
        </ul>
      </div>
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
.jcp-tl-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 20px;
}
.jcp-tl-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.jcp-tl-form label {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 13.5px;
  font-weight: 600;
}
.jcp-tl-form input[type="number"],
.jcp-tl-form input[type="date"] {
  min-height: 40px;
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid var(--jcp-border-strong);
  background: var(--jcp-paper);
  font-weight: 400;
}
.jcp-check {
  flex-direction: row !important;
  align-items: center;
  gap: 8px !important;
  font-weight: 500 !important;
  font-size: 13px !important;
}
.jcp-row-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}
.jcp-progress-head {
  display: flex;
  justify-content: space-between;
  font-size: 13.5px;
  margin-bottom: 6px;
}
.jcp-progress-track {
  height: 14px;
  background: #DFE6E2;
  border-radius: 999px;
  overflow: hidden;
  margin-bottom: 14px;
}
.jcp-progress-fill {
  height: 100%;
  background: var(--jcp-forest);
  transition: width 0.2s ease;
}
.jcp-progress-fill.lvl-watch { background: var(--jcp-orange); }
.jcp-progress-fill.lvl-high,
.jcp-progress-fill.lvl-exhausted { background: #B83333; }
.jcp-kpi-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}
.jcp-kpi {
  background: var(--jcp-paper);
  border: 1px solid var(--jcp-border);
  border-radius: 10px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.jcp-kpi small { font-size: 12px; color: var(--jcp-muted); }
.jcp-kpi strong { font-size: 17px; color: var(--jcp-forest-dark); }
.jcp-risk-banner {
  margin-top: 12px;
  padding: 11px 13px;
  border-radius: 8px;
  font-size: 13.5px;
  background: var(--jcp-ok-bg);
  color: var(--jcp-ok-text);
  font-weight: 500;
}
.jcp-risk-banner.lvl-watch { background: var(--jcp-warn-bg); color: var(--jcp-warn-text); }
.jcp-risk-banner.lvl-high,
.jcp-risk-banner.lvl-exhausted { background: var(--jcp-err-bg); color: var(--jcp-err-text); }
.jcp-notes {
  margin: 10px 0 0;
  padding-left: 18px;
  font-size: 12.5px;
  color: var(--jcp-muted);
}
@media (max-width: 820px) {
  .jcp-tl-grid, .jcp-row-2 { grid-template-columns: 1fr; }
}
</style>
