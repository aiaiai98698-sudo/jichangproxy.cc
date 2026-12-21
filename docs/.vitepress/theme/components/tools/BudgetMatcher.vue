<script setup lang="ts">
import { ref, computed } from 'vue'
import rawPlans from '@/data/generated/raw-plans.json'
import brandsData from '@/data/generated/brands.json'
import { computeMonthlyEquivalent } from '@/calculations/plans'
import type { PlanRecord } from '@/schemas/types'
import StatusBadge from '../StatusBadge.vue'

const brandUrlMap = new Map((brandsData as Array<any>).map((b) => [b.brandId, b.canonicalUrl]))
const maxMonthlyBudget = ref(35)
const minQuotaGB = ref(60)
const preferredBilling = ref<'all' | 'monthly' | 'annual' | 'one_time'>('all')

const eligible = computed(() => {
  return (rawPlans as PlanRecord[])
    .filter((p) => !p.isHistorical && !p.isMalformed && p.billingAmount !== null && p.quotaAmount !== null)
    .filter((p) => {
      if (p.quotaPeriodNormalized === 'conflict_monthly_vs_365d' || p.quotaPeriodNormalized === 'unspecified') {
        return false
      }
      if (preferredBilling.value !== 'all' && p.billingPeriod !== preferredBilling.value) {
        return false
      }
      const qGB = p.quotaUnit === 'TB' ? p.quotaAmount! * 1024 : p.quotaAmount!
      if (qGB < minQuotaGB.value) return false
      if (p.isOneTime) return p.billingAmount! <= maxMonthlyBudget.value * 6
      const eq = computeMonthlyEquivalent(p)
      return eq !== null && eq <= maxMonthlyBudget.value
    })
    .slice(0, 30)
})
</script>

<template>
  <section class="jcp-tool-box" aria-label="预算与套餐主动筛选">
    <div class="jcp-bm-inputs">
      <label>
        <span>最高可接受月均折算（元）</span>
        <input v-model.number="maxMonthlyBudget" type="number" min="1" max="1000" />
      </label>
      <label>
        <span>最低期望流量（GB）</span>
        <input v-model.number="minQuotaGB" type="number" min="1" max="5000" />
      </label>
      <label>
        <span>付款周期偏好</span>
        <select v-model="preferredBilling">
          <option value="all">全部（排除历史与冲突行）</option>
          <option value="monthly">仅月付</option>
          <option value="annual">仅年付</option>
          <option value="one_time">仅一次性流量包</option>
        </select>
      </label>
    </div>
    <p class="jcp-bm-note tabular-nums">
      筛选口径：主动排除历史档案、缺失流量字段及周期口径冲突记录。当前满足输入条件共 <strong>{{ eligible.length }}</strong> 档（最多展示前 30 条）。未核实字段不自动视为满足要求。
    </p>
    <div class="jcp-table-wrap">
      <table>
        <thead>
          <tr>
            <th>品牌</th>
            <th>套餐名称</th>
            <th>计费方式</th>
            <th>实际支付</th>
            <th>月均折算</th>
            <th>额度</th>
            <th>状态</th>
          </tr>
        </thead>
        <tbody class="tabular-nums">
          <tr v-for="p in eligible" :key="p.planId">
            <td><strong><a :href="brandUrlMap.get(p.brandId) || '/brands/'">{{ p.brandName }}</a></strong></td>
            <td>{{ p.name }}</td>
            <td>{{ p.billingRaw }}</td>
            <td>{{ p.priceRaw }}</td>
            <td>{{ computeMonthlyEquivalent(p) !== null ? `¥${computeMonthlyEquivalent(p)}/月` : '一次性' }}</td>
            <td>{{ p.quotaRaw }} / {{ p.quotaPeriodRaw }}</td>
            <td><StatusBadge :status="p.status" /></td>
          </tr>
          <tr v-if="!eligible.length">
            <td colspan="7" style="text-align:center;color:var(--jcp-muted)">当前条件下没有符合记录，可适当放宽预算或流量门槛。</td>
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
.jcp-bm-inputs {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
.jcp-bm-inputs label {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 13px;
  font-weight: 600;
}
.jcp-bm-inputs input,
.jcp-bm-inputs select {
  min-height: 38px;
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid var(--jcp-border-strong);
  background: var(--jcp-paper);
  font-weight: 400;
}
.jcp-bm-note {
  margin: 12px 0 4px;
  font-size: 13px;
  color: var(--jcp-muted);
}
@media (max-width: 720px) {
  .jcp-bm-inputs { grid-template-columns: 1fr; }
}
</style>
