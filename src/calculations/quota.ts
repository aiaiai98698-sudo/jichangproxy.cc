import { diffDaysUTC, parseISODate } from './subscription.ts'

export interface TrafficLedgerInput {
  totalQuotaGB: number
  usedQuotaGB: number
  dailyExpectedGB: number
  multiplier: number
  multiplierAlreadyApplied: boolean
  currentDate?: string
  nextResetDate?: string
}

export interface TrafficLedgerResult {
  remainingGB: number
  usedPercent: number
  effectiveDailyBillingGB: number
  estimatedDaysRemaining: number | null
  daysUntilReset: number | null
  dailyBudgetUntilResetGB: number | null
  riskLevel: 'safe' | 'watch' | 'high' | 'exhausted' | 'unknown'
  riskMessage: string
  notes: string[]
}

export function calculateTrafficLedger(input: TrafficLedgerInput): TrafficLedgerResult {
  const total = Math.max(0, Number(input.totalQuotaGB) || 0)
  const used = Math.max(0, Number(input.usedQuotaGB) || 0)
  const dailyRaw = Math.max(0, Number(input.dailyExpectedGB) || 0)
  const mult = Math.max(0.1, Number(input.multiplier) || 1)
  const notes: string[] = []

  const remainingGB = Math.max(0, Number((total - used).toFixed(2)))
  const overUsedGB = used > total ? Number((used - total).toFixed(2)) : 0
  const usedPercent = total > 0 ? Number(Math.min(100, (used / total) * 100).toFixed(1)) : 0

  let effectiveDailyBillingGB = dailyRaw
  if (!input.multiplierAlreadyApplied && mult !== 1) {
    effectiveDailyBillingGB = Number((dailyRaw * mult).toFixed(3))
    notes.push(`按流量倍率 ×${mult} 计算，实际每日预计扣费额度为 ${effectiveDailyBillingGB} GB。`)
  } else if (input.multiplierAlreadyApplied) {
    notes.push('已勾选“后台用量已包含倍率”，不重复乘以倍率，避免二次扣费估算误差。')
  }

  const cur = parseISODate(input.currentDate)
  const rst = parseISODate(input.nextResetDate)
  const daysUntilReset = cur && rst ? Math.max(0, diffDaysUTC(cur, rst)) : null

  const dailyBudgetUntilResetGB =
    daysUntilReset !== null && daysUntilReset > 0
      ? Number((remainingGB / daysUntilReset).toFixed(2))
      : null

  if (total === 0) {
    return {
      remainingGB: 0,
      usedPercent: 0,
      effectiveDailyBillingGB,
      estimatedDaysRemaining: null,
      daysUntilReset,
      dailyBudgetUntilResetGB: null,
      riskLevel: 'unknown',
      riskMessage: '套餐总额度为 0 或未填写，无法进行剩余可用天数评估。',
      notes,
    }
  }

  if (overUsedGB > 0 || remainingGB === 0) {
    return {
      remainingGB: 0,
      usedPercent: 100,
      effectiveDailyBillingGB,
      estimatedDaysRemaining: 0,
      daysUntilReset,
      dailyBudgetUntilResetGB: 0,
      riskLevel: 'exhausted',
      riskMessage:
        overUsedGB > 0
          ? `已超出套餐额度 ${overUsedGB} GB，连接可能已被暂停或限速。`
          : '剩余额度已为 0 GB，需等待确认的重置日期或选购补充额度。',
      notes,
    }
  }

  const estimatedDaysRemaining =
    effectiveDailyBillingGB > 0
      ? Number((remainingGB / effectiveDailyBillingGB).toFixed(1))
      : null

  if (effectiveDailyBillingGB === 0) {
    notes.push('每日预计使用量为 0 GB，因此不估算耗尽天数。')
  }

  let riskLevel: TrafficLedgerResult['riskLevel'] = 'safe'
  let riskMessage = '按当前输入估算，剩余额度相对充足。'

  if (daysUntilReset !== null && estimatedDaysRemaining !== null) {
    if (estimatedDaysRemaining < daysUntilReset * 0.7) {
      riskLevel = 'high'
      riskMessage = `按当前速度预计 ${estimatedDaysRemaining} 天后耗尽，早于重置日（还有 ${daysUntilReset} 天），建议控制高倍率节点或视频流量。`
    } else if (estimatedDaysRemaining < daysUntilReset) {
      riskLevel = 'watch'
      riskMessage = `预计剩余 ${estimatedDaysRemaining} 天，略少于距重置天数（${daysUntilReset} 天），存在月末超额风险。`
    } else {
      riskLevel = 'safe'
      riskMessage = `预计可支撑 ${estimatedDaysRemaining} 天，可覆盖距下次重置的 ${daysUntilReset} 天。`
    }
  } else if (usedPercent >= 85) {
    riskLevel = 'watch'
    riskMessage = `已使用 ${usedPercent}% 额度；由于未填写确认重置日，暂无法判断是否能覆盖至下个周期。`
  }

  return {
    remainingGB,
    usedPercent,
    effectiveDailyBillingGB,
    estimatedDaysRemaining,
    daysUntilReset,
    dailyBudgetUntilResetGB,
    riskLevel,
    riskMessage,
    notes,
  }
}

export interface CycleSimInput {
  paymentAmount: number
  termMonths: number
  quotaPerPeriodGB: number
  quotaMode: 'monthly_no_rollover' | 'one_time_total' | 'monthly_with_rollover'
  monthlyExpectedGB: number
}

export interface CycleSimPeriodRow {
  month: number
  availableGB: number
  usedGB: number
  wastedGB: number
  carryOverGB: number
  shortfallGB: number
}

export interface CycleSimResult {
  monthlyEquivalentPrice: number | null
  nominalTotalQuotaGB: number
  nominalCostPerGB: number | null
  effectiveUsedTotalGB: number
  effectiveCostPerUsedGB: number | null
  estimatedMonthsToDeplete: number | null
  schedule: CycleSimPeriodRow[]
  disclaimer: string
}

export function simulateQuotaCycles(input: CycleSimInput): CycleSimResult {
  const payment = Math.max(0, Number(input.paymentAmount) || 0)
  const months = Math.max(1, Math.min(36, Math.floor(Number(input.termMonths) || 1)))
  const quota = Math.max(0, Number(input.quotaPerPeriodGB) || 0)
  const usage = Math.max(0, Number(input.monthlyExpectedGB) || 0)

  const monthlyEquivalentPrice =
    input.quotaMode === 'one_time_total'
      ? null
      : Number((payment / months).toFixed(2))

  let nominalTotalQuotaGB = quota
  if (input.quotaMode !== 'one_time_total') {
    nominalTotalQuotaGB = Number((quota * months).toFixed(2))
  }

  const schedule: CycleSimPeriodRow[] = []
  let pool = input.quotaMode === 'one_time_total' ? quota : 0
  let effectiveUsedTotalGB = 0
  let estimatedMonthsToDeplete: number | null = null

  if (input.quotaMode === 'one_time_total') {
    estimatedMonthsToDeplete = usage > 0 ? Number((quota / usage).toFixed(1)) : null
    for (let m = 1; m <= months; m++) {
      const avail = Number(pool.toFixed(2))
      const used = Number(Math.min(avail, usage).toFixed(2))
      const short = Number(Math.max(0, usage - avail).toFixed(2))
      pool = Number(Math.max(0, pool - used).toFixed(2))
      effectiveUsedTotalGB += used
      schedule.push({
        month: m,
        availableGB: avail,
        usedGB: used,
        wastedGB: 0,
        carryOverGB: pool,
        shortfallGB: short,
      })
    }
  } else if (input.quotaMode === 'monthly_no_rollover') {
    for (let m = 1; m <= months; m++) {
      const avail = quota
      const used = Number(Math.min(avail, usage).toFixed(2))
      const wasted = Number(Math.max(0, avail - used).toFixed(2))
      const short = Number(Math.max(0, usage - avail).toFixed(2))
      effectiveUsedTotalGB += used
      schedule.push({
        month: m,
        availableGB: avail,
        usedGB: used,
        wastedGB: wasted,
        carryOverGB: 0,
        shortfallGB: short,
      })
    }
  } else {
    // monthly_with_rollover (only if vendor explicitly confirmed rollover!)
    let carry = 0
    for (let m = 1; m <= months; m++) {
      const avail = Number((carry + quota).toFixed(2))
      const used = Number(Math.min(avail, usage).toFixed(2))
      const nextCarry = Number(Math.max(0, avail - used).toFixed(2))
      const short = Number(Math.max(0, usage - avail).toFixed(2))
      carry = nextCarry
      effectiveUsedTotalGB += used
      schedule.push({
        month: m,
        availableGB: avail,
        usedGB: used,
        wastedGB: 0,
        carryOverGB: carry,
        shortfallGB: short,
      })
    }
  }

  effectiveUsedTotalGB = Number(effectiveUsedTotalGB.toFixed(2))

  const nominalCostPerGB =
    nominalTotalQuotaGB > 0 ? Number((payment / nominalTotalQuotaGB).toFixed(3)) : null
  const effectiveCostPerUsedGB =
    effectiveUsedTotalGB > 0 ? Number((payment / effectiveUsedTotalGB).toFixed(3)) : null

  const disclaimer =
    input.quotaMode === 'monthly_no_rollover'
      ? '按“每周期清零不结转”模拟。例如 99 元/年、69GB/月折合 8.25 元/月，但不能当作全年自由共享的 828GB 流量池。'
      : input.quotaMode === 'one_time_total'
      ? '按“一次性总流量包”模拟，不按月自动恢复。实际可用时长取决于用量与服务商条款。'
      : '仅当服务商明确写明支持未使用额度结转时才适用本模型；未注明规则时禁止假定支持结转。'

  return {
    monthlyEquivalentPrice,
    nominalTotalQuotaGB,
    nominalCostPerGB,
    effectiveUsedTotalGB,
    effectiveCostPerUsedGB,
    estimatedMonthsToDeplete,
    schedule,
    disclaimer,
  }
}
