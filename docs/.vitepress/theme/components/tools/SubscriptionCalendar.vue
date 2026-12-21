<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { computeSubscriptionSchedule, generateICS } from '@/calculations/subscription'
import type { ResetRuleType } from '@/schemas/types'

const STORAGE_KEY = 'jcp_sub_calendar_v1'

const planName = ref('示例：年度轻量套餐')
const purchaseDate = ref('2026-12-01')
const expiryDate = ref('2027-12-01')
const resetRule = ref<ResetRuleType>('unknown')
const confirmedNextResetDate = ref('')
const fixedDaysInterval = ref(30)
const reminderDaysBefore = ref(7)
const timezone = ref('Asia/Shanghai')
const savedNotice = ref('')

const result = computed(() =>
  computeSubscriptionSchedule({
    planName: planName.value,
    purchaseDate: purchaseDate.value,
    expiryDate: expiryDate.value || undefined,
    resetRule: resetRule.value,
    confirmedNextResetDate: confirmedNextResetDate.value || undefined,
    fixedDaysInterval: fixedDaysInterval.value,
    reminderDaysBefore: reminderDaysBefore.value,
    timezone: timezone.value,
  })
)

function saveLocal() {
  if (typeof window === 'undefined') return
  const payload = {
    planName: planName.value,
    purchaseDate: purchaseDate.value,
    expiryDate: expiryDate.value,
    resetRule: resetRule.value,
    confirmedNextResetDate: confirmedNextResetDate.value,
    fixedDaysInterval: fixedDaysInterval.value,
    reminderDaysBefore: reminderDaysBefore.value,
    timezone: timezone.value,
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  savedNotice.value = '已保存至当前浏览器本地存储（不上传服务器）。'
  setTimeout(() => (savedNotice.value = ''), 3000)
}

function clearLocal() {
  if (typeof window === 'undefined') return
  window.localStorage.removeItem(STORAGE_KEY)
  planName.value = ''
  purchaseDate.value = '2026-12-01'
  expiryDate.value = ''
  resetRule.value = 'unknown'
  confirmedNextResetDate.value = ''
  savedNotice.value = '已清除本地保存的记录。'
  setTimeout(() => (savedNotice.value = ''), 3000)
}

function exportICS() {
  const ics = generateICS(planName.value, result.value.upcomingEvents)
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'subscription-calendar.ics'
  a.click()
  URL.revokeObjectURL(url)
}

function exportJSON() {
  const data = JSON.stringify({
    planName: planName.value,
    purchaseDate: purchaseDate.value,
    expiryDate: expiryDate.value,
    resetRule: resetRule.value,
    confirmedNextResetDate: confirmedNextResetDate.value,
    fixedDaysInterval: fixedDaysInterval.value,
    reminderDaysBefore: reminderDaysBefore.value,
    timezone: timezone.value,
  }, null, 2)
  const blob = new Blob([data], { type: 'application/json;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'subscription-record.json'
  a.click()
  URL.revokeObjectURL(url)
}

function importJSON(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  file.text().then((txt) => {
    try {
      const p = JSON.parse(txt)
      if (typeof p.planName === 'string') planName.value = p.planName
      if (typeof p.purchaseDate === 'string') purchaseDate.value = p.purchaseDate
      if (typeof p.expiryDate === 'string') expiryDate.value = p.expiryDate
      if (typeof p.resetRule === 'string') resetRule.value = p.resetRule as ResetRuleType
      if (typeof p.confirmedNextResetDate === 'string') confirmedNextResetDate.value = p.confirmedNextResetDate
      if (typeof p.fixedDaysInterval === 'number') fixedDaysInterval.value = p.fixedDaysInterval
      if (typeof p.reminderDaysBefore === 'number') reminderDaysBefore.value = p.reminderDaysBefore
      savedNotice.value = '已导入本地 JSON 记录。'
    } catch {
      savedNotice.value = 'JSON 格式无效，未导入。'
    }
  })
}

onMounted(() => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const p = JSON.parse(raw)
      if (p.planName) planName.value = p.planName
      if (p.purchaseDate) purchaseDate.value = p.purchaseDate
      if (p.expiryDate !== undefined) expiryDate.value = p.expiryDate
      if (p.resetRule) resetRule.value = p.resetRule
      if (p.confirmedNextResetDate !== undefined) confirmedNextResetDate.value = p.confirmedNextResetDate
      if (p.fixedDaysInterval) fixedDaysInterval.value = p.fixedDaysInterval
      if (p.reminderDaysBefore !== undefined) reminderDaysBefore.value = p.reminderDaysBefore
    }
    const qsPlan = new URLSearchParams(window.location.search).get('plan')
    if (qsPlan && qsPlan.trim()) {
      planName.value = qsPlan.trim().slice(0, 80)
      savedNotice.value = `已从套餐比较器带入「${planName.value}」，请填写实际购买与到期日期。`
    }
  } catch {
    // ignore storage errors
  }
})
</script>

<template>
  <section class="jcp-tool-box" aria-label="订阅日历工具">
    <div class="jcp-tool-grid">
      <div class="jcp-tool-form">
        <label>
          <span>自定义套餐名称（仅本地显示）</span>
          <input v-model="planName" type="text" placeholder="例如：年度轻量 69GB/月" />
        </label>
        <div class="jcp-row-2">
          <label>
            <span>购买 / 起算日期</span>
            <input v-model="purchaseDate" type="date" />
          </label>
          <label>
            <span>服务到期日期（未知可留空）</span>
            <input v-model="expiryDate" type="date" />
          </label>
        </div>
        <label>
          <span>已知流量重置规则</span>
          <select v-model="resetRule">
            <option value="unknown">规则未知（不自动推断）</option>
            <option value="calendar_month">自然月（每月 1 日重置）</option>
            <option value="purchase_day">按购买日循环（月末自动收敛）</option>
            <option value="fixed_days">按固定天数循环（如 30 天）</option>
            <option value="custom_date">自定义已确认重置日期</option>
            <option value="one_time">一次性流量包（不重置）</option>
          </select>
        </label>
        <label v-if="resetRule === 'fixed_days'">
          <span>固定间隔天数</span>
          <input v-model.number="fixedDaysInterval" type="number" min="1" max="365" />
        </label>
        <label v-if="resetRule === 'custom_date'">
          <span>已确认的下一次重置日期</span>
          <input v-model="confirmedNextResetDate" type="date" />
        </label>
        <div class="jcp-row-2">
          <label>
            <span>提前提醒天数</span>
            <input v-model.number="reminderDaysBefore" type="number" min="0" max="90" />
          </label>
          <label>
            <span>参考时区</span>
            <select v-model="timezone">
              <option value="Asia/Shanghai">Asia/Shanghai (UTC+8)</option>
              <option value="UTC">UTC</option>
            </select>
          </label>
        </div>
        <div class="jcp-tool-actions">
          <button type="button" class="jcp-btn jcp-btn-primary" @click="saveLocal">保存到本地</button>
          <button type="button" class="jcp-btn jcp-btn-secondary" @click="exportICS">导出 ICS 日历</button>
          <button type="button" class="jcp-btn jcp-btn-outline" @click="exportJSON">导出 JSON</button>
          <label class="jcp-btn jcp-btn-outline" style="cursor:pointer;margin:0">
            导入 JSON
            <input type="file" accept="application/json" class="sr-only" @change="importJSON" />
          </label>
          <button type="button" class="jcp-btn jcp-btn-outline" @click="clearLocal">清除记录</button>
        </div>
        <p v-if="savedNotice" class="jcp-inline-msg">{{ savedNotice }}</p>
      </div>

      <div class="jcp-tool-output">
        <div class="jcp-kpi-grid">
          <div class="jcp-kpi">
            <small>服务剩余天数</small>
            <strong class="tabular-nums">{{ result.serviceRemainingDays !== null ? `${result.serviceRemainingDays} 天` : '未知' }}</strong>
          </div>
          <div class="jcp-kpi">
            <small>下次流量重置</small>
            <strong class="tabular-nums">{{ result.nextResetDate || '未确定' }}</strong>
          </div>
          <div class="jcp-kpi">
            <small>距重置天数</small>
            <strong class="tabular-nums">{{ result.daysUntilReset !== null ? `${result.daysUntilReset} 天` : '—' }}</strong>
          </div>
          <div class="jcp-kpi">
            <small>续费提醒日</small>
            <strong class="tabular-nums">{{ result.renewalReminderDate || '未设置' }}</strong>
          </div>
        </div>

        <div class="jcp-explain-box">
          <strong>重置规则说明：</strong>{{ result.resetExplanation }}
        </div>
        <ul v-if="result.warnings.length" class="jcp-warn-list">
          <li v-for="w in result.warnings" :key="w">{{ w }}</li>
        </ul>

        <p class="jcp-event-title">未来关键日期列表</p>
        <ul class="jcp-event-list">
          <li v-for="(ev, idx) in result.upcomingEvents" :key="idx">
            <span class="jcp-ev-date tabular-nums">{{ ev.date }}</span>
            <span class="jcp-ev-label">{{ ev.label }}</span>
            <span class="jcp-ev-kind">{{ ev.isConfirmed ? '已确认' : '推演参考' }}</span>
          </li>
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
.jcp-tool-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
  gap: 20px;
}
.jcp-tool-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.jcp-tool-form label {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--jcp-ink);
}
.jcp-tool-form input,
.jcp-tool-form select {
  min-height: 40px;
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid var(--jcp-border-strong);
  background: var(--jcp-paper);
  color: var(--jcp-ink);
  font-weight: 400;
}
.jcp-row-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}
.jcp-tool-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 6px;
}
.jcp-tool-actions .jcp-btn {
  min-height: 38px;
  padding: 0 14px;
  font-size: 13.5px;
}
.jcp-inline-msg {
  margin: 4px 0 0;
  font-size: 13px;
  color: var(--jcp-forest-dark);
}
.jcp-kpi-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}
.jcp-kpi {
  background: var(--jcp-paper);
  border: 1px solid var(--jcp-border);
  border-radius: 10px;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.jcp-kpi small {
  font-size: 12px;
  color: var(--jcp-muted);
}
.jcp-kpi strong {
  font-size: 18px;
  color: var(--jcp-forest-dark);
}
.jcp-explain-box {
  margin-top: 12px;
  padding: 11px 13px;
  border-radius: 8px;
  background: var(--jcp-forest-soft);
  font-size: 13.5px;
  color: var(--jcp-ink);
}
.jcp-warn-list {
  margin: 10px 0 0;
  padding-left: 18px;
  font-size: 13px;
  color: #8A5300;
}
.jcp-event-list {
  list-style: none;
  margin: 0;
  padding: 0;
  background: var(--jcp-paper);
  border: 1px solid var(--jcp-border);
  border-radius: 10px;
}
.jcp-event-title {
  margin: 14px 0 8px;
  font-size: 14.5px;
  font-weight: 700;
  color: var(--jcp-ink);
}
.jcp-event-list li {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px;
  border-bottom: 1px solid var(--jcp-border);
  font-size: 13px;
}
.jcp-event-list li:last-child {
  border-bottom: none;
}
.jcp-ev-date {
  font-family: var(--jcp-font-mono);
  font-weight: 700;
  color: var(--jcp-ink);
}
.jcp-ev-label {
  flex: 1;
  color: var(--jcp-muted);
}
.jcp-ev-kind {
  font-size: 11.5px;
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--jcp-surface);
  border: 1px solid var(--jcp-border);
}
@media (max-width: 820px) {
  .jcp-tool-grid,
  .jcp-row-2 {
    grid-template-columns: 1fr;
  }
}
</style>
