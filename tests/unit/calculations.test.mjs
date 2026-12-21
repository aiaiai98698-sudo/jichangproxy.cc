import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

// Pure mirrors / dynamic check using Node strip-types or compiled logic check
const root = process.cwd()
const subSrc = fs.readFileSync(path.join(root, 'src/calculations/subscription.ts'), 'utf8')
const quotaSrc = fs.readFileSync(path.join(root, 'src/calculations/quota.ts'), 'utf8')
const plans = JSON.parse(fs.readFileSync(path.join(root, 'src/data/generated/raw-plans.json'), 'utf8'))
const audit = JSON.parse(fs.readFileSync(path.join(root, 'src/data/generated/plan-audit.json'), 'utf8'))
const gsy = JSON.parse(fs.readFileSync(path.join(root, 'src/data/generated/guangsuyun.json'), 'utf8'))

// Import pure TypeScript directly via Node 24 native type stripping!
import {
  isLeapYear,
  daysInMonth,
  addMonthsClamped,
  parseISODate,
  formatISODate,
  computeSubscriptionSchedule,
  generateICS,
} from '../../src/calculations/subscription.ts'
import {
  calculateTrafficLedger,
  simulateQuotaCycles,
} from '../../src/calculations/quota.ts'
import {
  computeMonthlyEquivalent,
  computeNominalCostPerGB,
  isRankableCurrentPlan,
} from '../../src/calculations/plans.ts'
import { evaluateDiagnosis } from '../../src/calculations/diagnosis.ts'

test('99 ÷ 12 = 8.25 annual monthly equivalent (not payable monthly)', () => {
  const sim = simulateQuotaCycles({
    paymentAmount: 99,
    termMonths: 12,
    quotaPerPeriodGB: 69,
    quotaMode: 'monthly_no_rollover',
    monthlyExpectedGB: 69,
  })
  assert.equal(sim.monthlyEquivalentPrice, 8.25)
  assert.equal(sim.nominalTotalQuotaGB, 828)
})

test('69GB/month cannot auto-pool into shared 828GB under monthly_no_rollover', () => {
  const sim = simulateQuotaCycles({
    paymentAmount: 99,
    termMonths: 12,
    quotaPerPeriodGB: 69,
    quotaMode: 'monthly_no_rollover',
    monthlyExpectedGB: 30,
  })
  // Each month wastes 39GB; total actually used = 360GB, not 828GB pool
  assert.equal(sim.effectiveUsedTotalGB, 360)
  assert.equal(sim.schedule[0].wastedGB, 39)
  assert.equal(sim.schedule[0].carryOverGB, 0)
  assert.equal(sim.effectiveCostPerUsedGB, 0.275)
})

test('247GB one-time package does not reset monthly', () => {
  const sim = simulateQuotaCycles({
    paymentAmount: 147,
    termMonths: 6,
    quotaPerPeriodGB: 247,
    quotaMode: 'one_time_total',
    monthlyExpectedGB: 60,
  })
  assert.equal(sim.monthlyEquivalentPrice, null)
  assert.equal(sim.nominalTotalQuotaGB, 247)
  assert.equal(sim.schedule[0].carryOverGB, 187)
  assert.equal(sim.schedule[4].usedGB, 7)
  assert.equal(sim.schedule[4].shortfallGB, 53)
  assert.equal(sim.schedule[5].usedGB, 0)
})

test('unknown reset rule never generates a deterministic reset date', () => {
  const res = computeSubscriptionSchedule({
    planName: '测试未知规则',
    purchaseDate: '2026-12-01',
    expiryDate: '2027-12-01',
    resetRule: 'unknown',
    reminderDaysBefore: 7,
    referenceDate: '2026-12-21',
  })
  assert.equal(res.nextResetDate, null)
  assert.equal(res.daysUntilReset, null)
  assert.equal(res.serviceRemainingDays, 345)
})

test('month-end clamping, leap year, and cross-year handling', () => {
  assert.equal(isLeapYear(2024), true)
  assert.equal(isLeapYear(2026), false)
  assert.equal(daysInMonth(2024, 2), 29)
  assert.equal(daysInMonth(2026, 2), 28)
  const jan31_2026 = parseISODate('2026-01-31')
  assert.equal(formatISODate(addMonthsClamped(jan31_2026, 1, 31)), '2026-02-28')
  const jan31_2024 = parseISODate('2024-01-31')
  assert.equal(formatISODate(addMonthsClamped(jan31_2024, 1, 31)), '2024-02-29')
  const dec31 = parseISODate('2026-12-31')
  assert.equal(formatISODate(addMonthsClamped(dec31, 1, 31)), '2027-01-31')
})

test('zero total quota, over-quota, zero daily usage, and multiplier safeguard', () => {
  const z = calculateTrafficLedger({
    totalQuotaGB: 0,
    usedQuotaGB: 0,
    dailyExpectedGB: 5,
    multiplier: 1,
    multiplierAlreadyApplied: false,
  })
  assert.equal(z.riskLevel, 'unknown')

  const over = calculateTrafficLedger({
    totalQuotaGB: 100,
    usedQuotaGB: 120,
    dailyExpectedGB: 5,
    multiplier: 1,
    multiplierAlreadyApplied: true,
  })
  assert.equal(over.riskLevel, 'exhausted')
  assert.equal(over.remainingGB, 0)

  const zeroDaily = calculateTrafficLedger({
    totalQuotaGB: 100,
    usedQuotaGB: 10,
    dailyExpectedGB: 0,
    multiplier: 2,
    multiplierAlreadyApplied: false,
  })
  assert.equal(zeroDaily.estimatedDaysRemaining, null)

  const mult = calculateTrafficLedger({
    totalQuotaGB: 100,
    usedQuotaGB: 10,
    dailyExpectedGB: 5,
    multiplier: 3,
    multiplierAlreadyApplied: false,
  })
  assert.equal(mult.effectiveDailyBillingGB, 15)
  assert.equal(mult.estimatedDaysRemaining, 6)

  const multApplied = calculateTrafficLedger({
    totalQuotaGB: 100,
    usedQuotaGB: 10,
    dailyExpectedGB: 5,
    multiplier: 3,
    multiplierAlreadyApplied: true,
  })
  assert.equal(multApplied.effectiveDailyBillingGB, 5)
})

test('ICS calendar generation produces RFC 5545 structure', () => {
  const sched = computeSubscriptionSchedule({
    planName: '轻量版',
    purchaseDate: '2026-12-01',
    expiryDate: '2027-12-01',
    resetRule: 'calendar_month',
    reminderDaysBefore: 7,
    referenceDate: '2026-12-21',
  })
  const ics = generateICS('轻量版', sched.upcomingEvents)
  assert.ok(ics.includes('BEGIN:VCALENDAR'))
  assert.ok(ics.includes('BEGIN:VEVENT'))
  assert.ok(ics.includes('END:VCALENDAR'))
})

test('dataset integrity: missing quota, historical exclusion, conflicts, and Guangsuyun URL', () => {
  const malformed = plans.filter((p) => p.isMalformed)
  assert.equal(malformed.length, 6)
  for (const m of malformed) {
    assert.equal(isRankableCurrentPlan(m), false)
    assert.equal(computeMonthlyEquivalent(m), null)
  }
  const historical = plans.filter((p) => p.isHistorical)
  assert.ok(historical.length > 0)
  for (const h of historical) {
    assert.equal(isRankableCurrentPlan(h), false)
  }
  const roxiConflicts = plans.filter((p) => p.brandName === 'Roxi' && p.billingRaw === '年付')
  assert.equal(roxiConflicts.length, 2)
  for (const r of roxiConflicts) {
    assert.equal(computeNominalCostPerGB(r), null)
  }
  const kuaili = plans.find((p) => p.brandName === '快狸' && p.billingRaw === '年付')
  assert.ok(kuaili)
  assert.equal(computeNominalCostPerGB(kuaili), null)

  assert.equal(audit.annualStrictCount, 41)
  assert.equal(audit.oneYearSeparateCount, 2)
  assert.equal(gsy.originalAffiliateUrl, 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y')
  assert.equal(gsy.couponCode, 'AMM')
  assert.ok(subSrc.length > 0 && quotaSrc.length > 0)
})

test('diagnosis tree handles expired service and exhausted quota without defaulting to vendor shutdown', () => {
  const exp = evaluateDiagnosis({
    serviceActive: 'no', quotaLeft: 'yes', subUpdated: 'yes',
    deviceScope: 'all', appScope: 'all', recentChange: 'no',
  })
  assert.equal(exp.category, '服务已到期')
  const q = evaluateDiagnosis({
    serviceActive: 'yes', quotaLeft: 'no', subUpdated: 'yes',
    deviceScope: 'all', appScope: 'all', recentChange: 'no',
  })
  assert.equal(q.category, '流量额度已用尽')
})
