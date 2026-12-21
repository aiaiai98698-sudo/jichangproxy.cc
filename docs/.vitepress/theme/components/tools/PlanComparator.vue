<script setup lang="ts">
import { ref, computed } from 'vue'
import rawPlans from '@/data/generated/raw-plans.json'
import brandsData from '@/data/generated/brands.json'
import { computeMonthlyEquivalent, computeNominalCostPerGB } from '@/calculations/plans'
import { statusLabelZH } from '@/data/site-config'
import StatusBadge from '../StatusBadge.vue'
import type { PlanRecord } from '@/schemas/types'

const brandUrlMap = new Map((brandsData as Array<any>).map((b) => [b.brandId, b.canonicalUrl]))
const validPlans = (rawPlans as PlanRecord[]).filter((p) => !p.isMalformed)

const defaultIds = [
  'guangsuyun-plan-01',
  'guangsuyun-plan-06',
  'guangsuyun-plan-07',
].filter((id) => validPlans.some((p) => p.planId === id))

const selectedIds = ref<string[]>(
  defaultIds.length >= 2 ? defaultIds : validPlans.slice(0, 3).map((p) => p.planId)
)

const selectedPlans = computed(() =>
  selectedIds.value
    .map((id) => validPlans.find((p) => p.planId === id))
    .filter((p): p is PlanRecord => Boolean(p))
)

const mixedTypes = computed(() => {
  const types = new Set(selectedPlans.value.map((p) => (p.isOneTime ? 'one_time' : 'periodic')))
  return types.size > 1
})

function addSlot() {
  if (selectedIds.value.length >= 4) return
  const next = validPlans.find((p) => !selectedIds.value.includes(p.planId))
  if (next) selectedIds.value.push(next.planId)
}

function removeSlot(idx: number) {
  if (selectedIds.value.length <= 2) return
  selectedIds.value.splice(idx, 1)
}
</script>

<template>
  <section class="jcp-tool-box" aria-label="套餐规则比较器">
    <div class="jcp-pc-selectors">
      <div v-for="(_, idx) in selectedIds" :key="idx" class="jcp-pc-slot">
        <label>
          <span>对比项 {{ idx + 1 }}</span>
          <select v-model="selectedIds[idx]">
            <option v-for="p in validPlans" :key="p.planId" :value="p.planId">
              {{ p.brandName }} · {{ p.name }}（{{ p.billingRaw }} {{ p.priceRaw }}）
            </option>
          </select>
        </label>
        <button v-if="selectedIds.length > 2" type="button" class="jcp-rm-btn" @click="removeSlot(idx)">移除</button>
      </div>
      <button v-if="selectedIds.length < 4" type="button" class="jcp-btn jcp-btn-outline" style="min-height:38px;align-self:flex-end" @click="addSlot">+ 添加对比项</button>
    </div>

    <div v-if="mixedTypes" class="jcp-warning-box" style="margin:12px 0">
      你当前同时选择了“周期套餐”与“一次性流量包”。两类套餐的使用逻辑不同，本站不强制把它们放在同一单价名次里排序。
    </div>

    <div class="jcp-table-wrap">
      <table>
        <thead>
          <tr>
            <th>对比字段</th>
            <th v-for="p in selectedPlans" :key="p.planId">{{ p.brandName }} · {{ p.name }}</th>
          </tr>
        </thead>
        <tbody class="tabular-nums">
          <tr>
            <td><strong>付款方式</strong></td>
            <td v-for="p in selectedPlans" :key="p.planId">{{ p.billingRaw }}</td>
          </tr>
          <tr>
            <td><strong>实际支付金额</strong></td>
            <td v-for="p in selectedPlans" :key="p.planId">{{ p.priceRaw }}</td>
          </tr>
          <tr>
            <td><strong>月均折算（非实际月付）</strong></td>
            <td v-for="p in selectedPlans" :key="p.planId">
              {{ computeMonthlyEquivalent(p) !== null ? `¥${computeMonthlyEquivalent(p)}/月` : '一次性不折算' }}
            </td>
          </tr>
          <tr>
            <td><strong>流量额度（原文）</strong></td>
            <td v-for="p in selectedPlans" :key="p.planId">{{ p.quotaRaw || '缺失' }}</td>
          </tr>
          <tr>
            <td><strong>流量周期（原文）</strong></td>
            <td v-for="p in selectedPlans" :key="p.planId">{{ p.quotaPeriodRaw || '未注明' }}</td>
          </tr>
          <tr>
            <td><strong>名义每 GB 成本</strong></td>
            <td v-for="p in selectedPlans" :key="p.planId">
              {{ computeNominalCostPerGB(p) !== null ? `¥${computeNominalCostPerGB(p)}/GB` : '口径冲突/缺失' }}
            </td>
          </tr>
          <tr>
            <td><strong>证据状态</strong></td>
            <td v-for="p in selectedPlans" :key="p.planId">
              <StatusBadge :status="p.status" />
            </td>
          </tr>
          <tr>
            <td><strong>冲突与备注</strong></td>
            <td v-for="p in selectedPlans" :key="p.planId">
              {{ p.conflictNote || (p.isHistorical ? '历史档案记录，不纳入现行排名' : `${statusLabelZH(p.billingPeriod)}原始资料`) }}
            </td>
          </tr>
          <tr>
            <td><strong>快捷操作</strong></td>
            <td v-for="p in selectedPlans" :key="p.planId">
              <div style="display:flex;flex-direction:column;gap:4px;font-size:12.5px">
                <a :href="brandUrlMap.get(p.brandId) || '/brands/'">查看{{ p.brandName }}档案 →</a>
                <a :href="`/tools/subscription-calendar/?plan=${encodeURIComponent(p.brandName + ' · ' + p.name)}`">带入订阅日历 →</a>
              </div>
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
.jcp-pc-selectors {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 10px;
  margin-bottom: 14px;
}
.jcp-pc-slot {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.jcp-pc-slot label {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 13px;
  font-weight: 600;
}
.jcp-pc-slot select {
  min-height: 38px;
  padding: 6px 8px;
  border-radius: 8px;
  border: 1px solid var(--jcp-border-strong);
  background: var(--jcp-paper);
  font-size: 13px;
  font-weight: 400;
}
.jcp-rm-btn {
  align-self: flex-start;
  border: none;
  background: transparent;
  color: #922323;
  font-size: 12px;
  cursor: pointer;
  padding: 2px 0;
}
</style>
