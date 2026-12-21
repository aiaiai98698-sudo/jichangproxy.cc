import type { PlanRecord } from '@/schemas/types'

export const FIXED_BILLING_ORDER: Record<string, number> = {
  monthly: 1,
  quarterly: 2,
  semi_annual: 3,
  annual: 4,
  one_year_raw: 5,
  biennial: 6,
  triennial: 7,
  one_time: 8,
  unknown: 9,
}

export function sortPlansStaticOrder(plans: PlanRecord[]): PlanRecord[] {
  return [...plans].sort((a, b) => {
    const oa = FIXED_BILLING_ORDER[a.billingPeriod] ?? 99
    const ob = FIXED_BILLING_ORDER[b.billingPeriod] ?? 99
    if (oa !== ob) return oa - ob
    return (a.billingAmount ?? Number.MAX_SAFE_INTEGER) - (b.billingAmount ?? Number.MAX_SAFE_INTEGER)
  })
}

export function computeMonthlyEquivalent(plan: PlanRecord): number | null {
  if (plan.billingAmount === null || plan.isOneTime || plan.isMalformed) return null
  switch (plan.billingPeriod) {
    case 'monthly':
      return Number(plan.billingAmount.toFixed(2))
    case 'quarterly':
      return Number((plan.billingAmount / 3).toFixed(2))
    case 'semi_annual':
      return Number((plan.billingAmount / 6).toFixed(2))
    case 'annual':
    case 'one_year_raw':
      return Number((plan.billingAmount / 12).toFixed(2))
    case 'biennial':
      return Number((plan.billingAmount / 24).toFixed(2))
    case 'triennial':
      return Number((plan.billingAmount / 36).toFixed(2))
    default:
      return null
  }
}

export function computeNominalCostPerGB(plan: PlanRecord): number | null {
  if (plan.billingAmount === null || plan.quotaAmount === null || plan.quotaAmount <= 0) return null
  if (plan.quotaPeriodNormalized === 'conflict_monthly_vs_365d' || plan.quotaPeriodNormalized === 'unspecified') {
    return null
  }
  const quotaGB = plan.quotaUnit === 'TB' ? plan.quotaAmount * 1024 : plan.quotaAmount
  if (plan.isOneTime || plan.quotaPeriodNormalized === 'one_year_total' || plan.quotaPeriodNormalized === '365_days_total') {
    return Number((plan.billingAmount / quotaGB).toFixed(3))
  }
  const monthlyEq = computeMonthlyEquivalent(plan)
  if (monthlyEq === null) return null
  return Number((monthlyEq / quotaGB).toFixed(3))
}

export function isRankableCurrentPlan(plan: PlanRecord): boolean {
  return !plan.isHistorical && !plan.isMalformed && plan.billingAmount !== null
}
