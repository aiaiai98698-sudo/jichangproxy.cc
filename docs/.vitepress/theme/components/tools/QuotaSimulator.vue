<script setup lang="ts">
import { ref, computed } from 'vue'
import { simulateQuotaCycles } from '@/calculations/quota'

const paymentAmount = ref(99)
const termMonths = ref(12)
const quotaPerPeriodGB = ref(69)
const quotaMode = ref<'monthly_no_rollover' | 'one_time_total' | 'monthly_with_rollover'>('monthly_no_rollover')
const monthlyExpectedGB = ref(50)

function applyPreset(kind: 'gsy-lite' | 'gsy-speed' | 'gsy-147') {
  if (kind === 'gsy-lite') {
    paymentAmount.value = 99
    termMonths.value = 12
    quotaPerPeriodGB.value = 69
    quotaMode.value = 'monthly_no_rollover'
    monthlyExpectedGB.value = 50
  } else if (kind === 'gsy-speed') {
    paymentAmount.value = 25
    termMonths.value = 1
    quotaPerPeriodGB.value = 168
    quotaMode.value = 'monthly_no_rollover'
    monthlyExpectedGB.value = 120
  } else {
    paymentAmount.value = 147
    termMonths.value = 12
    quotaPerPeriodGB.value = 247
    quotaMode.value = 'one_time_total'
    monthlyExpectedGB.value = 30
  }
}

const sim = computed(() =>
  simulateQuotaCycles({
    paymentAmount: paymentAmount.value,
    termMonths: termMonths.value,
    quotaPerPeriodGB: quotaPerPeriodGB.value,
    quotaMode: quotaMode.value,
    monthlyExpectedGB: monthlyExpectedGB.value,
  })
)
</script>

<template>
  <section class="jcp-tool-box" aria-label="年付与周期额度模拟器">
    <div class="jcp-presets">
      <span>快速载入示例：</span>
      <button type="button" @click="applyPreset('gsy-lite')">光速云轻量版（99元/年·69GB/月）</button>
      <button type="button" @click="applyPreset('gsy-speed')">极速版（25元/月·168GB/月）</button>
      <button type="button" @click="applyPreset('gsy-147')">斯诺克147（147元·247GB总量）</button>
    </div>

    <div class="jcp-sim-inputs">
      <label>
        <span>实际付款总额（元）</span>
        <input v-model.number="paymentAmount" type="number" min="0" step="1" />
      </label>
      <label>
        <span>模拟观察月数</span>
        <input v-model.number="termMonths" type="number" min="1" max="36" />
      </label>
      <label>
        <span>{{ quotaMode === 'one_time_total' ? '一次性总流量（GB）' : '每周期流量（GB）' }}</span>
        <input v-model.number="quotaPerPeriodGB" type="number" min="0" step="1" />
      </label>
      <label>
        <span>每月预计使用量（GB）</span>
        <input v-model.number="monthlyExpectedGB" type="number" min="0" step="5" />
      </label>
      <label>
        <span>额度结算模型</span>
        <select v-model="quotaMode">
          <option value="monthly_no_rollover">按月重置（不结转）</option>
          <option value="one_time_total">一次性总流量包（不按月恢复）</option>
          <option value="monthly_with_rollover">假设支持结转（仅已确认条款可用）</option>
        </select>
      </label>
    </div>

    <div class="jcp-sim-kpis">
      <div class="jcp-kpi">
        <small>折合月均支出</small>
        <strong class="tabular-nums">{{ sim.monthlyEquivalentPrice !== null ? `¥${sim.monthlyEquivalentPrice}` : '一次性非月付' }}</strong>
      </div>
      <div class="jcp-kpi">
        <small>名义总流量池</small>
        <strong class="tabular-nums">{{ sim.nominalTotalQuotaGB }} GB</strong>
      </div>
      <div class="jcp-kpi">
        <small>实际消耗总量（按模拟）</small>
        <strong class="tabular-nums">{{ sim.effectiveUsedTotalGB }} GB</strong>
      </div>
      <div class="jcp-kpi">
        <small>实际用掉每 GB 成本</small>
        <strong class="tabular-nums">{{ sim.effectiveCostPerUsedGB !== null ? `¥${sim.effectiveCostPerUsedGB}` : '—' }}</strong>
      </div>
    </div>

    <p class="jcp-sim-disc">{{ sim.disclaimer }}</p>
    <p v-if="sim.estimatedMonthsToDeplete !== null" class="jcp-sim-disc">
      按每月消耗 {{ monthlyExpectedGB }} GB 测算，该一次性流量包预计约 <strong>{{ sim.estimatedMonthsToDeplete }} 个月</strong> 耗尽（不代表服务运营期限承诺）。
    </p>

    <div class="jcp-table-wrap">
      <table>
        <thead>
          <tr>
            <th>月份</th>
            <th>期初可用(GB)</th>
            <th>模拟消耗(GB)</th>
            <th>未用清零(GB)</th>
            <th>结转至下期(GB)</th>
            <th>当期缺口(GB)</th>
          </tr>
        </thead>
        <tbody class="tabular-nums">
          <tr v-for="row in sim.schedule" :key="row.month">
            <td>第 {{ row.month }} 月</td>
            <td>{{ row.availableGB }}</td>
            <td>{{ row.usedGB }}</td>
            <td>{{ row.wastedGB }}</td>
            <td>{{ row.carryOverGB }}</td>
            <td :style="{ color: row.shortfallGB > 0 ? '#922323' : 'inherit', fontWeight: row.shortfallGB > 0 ? 700 : 400 }">
              {{ row.shortfallGB }}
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
.jcp-presets {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  margin-bottom: 14px;
}
.jcp-presets button {
  border: 1px solid var(--jcp-border-strong);
  background: var(--jcp-paper);
  color: var(--jcp-forest-dark);
  border-radius: 999px;
  padding: 4px 12px;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}
.jcp-presets button:hover {
  background: var(--jcp-forest-soft);
}
.jcp-sim-inputs {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 10px;
  margin-bottom: 14px;
}
.jcp-sim-inputs label {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 13px;
  font-weight: 600;
}
.jcp-sim-inputs input,
.jcp-sim-inputs select {
  min-height: 38px;
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid var(--jcp-border-strong);
  background: var(--jcp-paper);
  font-weight: 400;
}
.jcp-sim-kpis {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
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
.jcp-kpi strong { font-size: 16.5px; color: var(--jcp-forest-dark); }
.jcp-sim-disc {
  margin: 12px 0 0;
  font-size: 13px;
  color: var(--jcp-muted);
}
@media (max-width: 760px) {
  .jcp-sim-kpis { grid-template-columns: repeat(2, 1fr); }
}
</style>
