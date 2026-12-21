import type { ResetRuleType } from '@/schemas/types'

export interface SubscriptionInput {
  planName: string
  purchaseDate: string // YYYY-MM-DD
  expiryDate?: string // YYYY-MM-DD optional
  resetRule: ResetRuleType
  confirmedNextResetDate?: string // YYYY-MM-DD optional
  fixedDaysInterval?: number
  reminderDaysBefore: number
  timezone?: string
  referenceDate?: string // YYYY-MM-DD for deterministic testing
}

export interface CalendarEventItem {
  date: string
  type: 'expiry' | 'reset' | 'reminder' | 'purchase'
  label: string
  isConfirmed: boolean
}

export interface SubscriptionScheduleResult {
  referenceDate: string
  serviceRemainingDays: number | null
  nextResetDate: string | null
  daysUntilReset: number | null
  resetIsConfirmed: boolean
  resetExplanation: string
  renewalReminderDate: string | null
  upcomingEvents: CalendarEventItem[]
  warnings: string[]
}

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0
}

export function daysInMonth(year: number, month1Based: number): number {
  const days = [31, isLeapYear(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
  return days[month1Based - 1]
}

export function parseISODate(str: string | undefined | null): Date | null {
  if (!str) return null
  const m = String(str).trim().match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (!m) return null
  const y = Number(m[1])
  const mo = Number(m[2])
  const d = Number(m[3])
  if (mo < 1 || mo > 12) return null
  if (d < 1 || d > daysInMonth(y, mo)) return null
  return new Date(Date.UTC(y, mo - 1, d))
}

export function formatISODate(date: Date): string {
  const y = date.getUTCFullYear()
  const m = String(date.getUTCMonth() + 1).padStart(2, '0')
  const d = String(date.getUTCDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function diffDaysUTC(fromDate: Date, toDate: Date): number {
  return Math.round((toDate.getTime() - fromDate.getTime()) / 86_400_000)
}

export function addDaysUTC(date: Date, days: number): Date {
  return new Date(date.getTime() + days * 86_400_000)
}

export function addMonthsClamped(date: Date, months: number, anchorDay?: number): Date {
  const totalMonths = date.getUTCFullYear() * 12 + date.getUTCMonth() + months
  const y = Math.floor(totalMonths / 12)
  const m1 = (totalMonths % 12) + 1
  const targetDay = anchorDay ?? date.getUTCDate()
  const clampedDay = Math.min(targetDay, daysInMonth(y, m1))
  return new Date(Date.UTC(y, m1 - 1, clampedDay))
}

export function computeSubscriptionSchedule(input: SubscriptionInput): SubscriptionScheduleResult {
  const refDate =
    parseISODate(input.referenceDate) ??
    (() => {
      const now = new Date()
      return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()))
    })()

  const purchase = parseISODate(input.purchaseDate)
  const expiry = parseISODate(input.expiryDate)
  const confirmedReset = parseISODate(input.confirmedNextResetDate)
  const warnings: string[] = []
  const events: CalendarEventItem[] = []

  if (purchase) {
    events.push({
      date: formatISODate(purchase),
      type: 'purchase',
      label: `${input.planName || '当前套餐'} 购买/起算日`,
      isConfirmed: true,
    })
  }

  let serviceRemainingDays: number | null = null
  let renewalReminderDate: string | null = null
  if (expiry) {
    serviceRemainingDays = diffDaysUTC(refDate, expiry)
    events.push({
      date: formatISODate(expiry),
      type: 'expiry',
      label: `${input.planName || '当前套餐'} 服务到期日`,
      isConfirmed: true,
    })
    const remDays = Math.max(0, Math.floor(input.reminderDaysBefore || 0))
    const remDate = addDaysUTC(expiry, -remDays)
    renewalReminderDate = formatISODate(remDate)
    if (remDays > 0) {
      events.push({
        date: renewalReminderDate,
        type: 'reminder',
        label: `提前 ${remDays} 天续费核查提醒`,
        isConfirmed: true,
      })
    }
    if (serviceRemainingDays < 0) {
      warnings.push('服务到期日早于参考日期，当前套餐已过期。')
    }
  } else {
    warnings.push('未提供服务到期日期，系统保持未知，不会自动推算到期时间。')
  }

  let nextResetDate: string | null = null
  let resetIsConfirmed = false
  let resetExplanation = ''

  if (input.resetRule === 'unknown') {
    resetExplanation = '重置规则未知：本站不会擅自推断下次流量重置日期，请查阅服务商后台或条款。'
  } else if (input.resetRule === 'one_time') {
    resetExplanation = '一次性流量包：不按月自动重置，额度耗尽即止。'
  } else if (input.resetRule === 'custom_date') {
    if (confirmedReset) {
      nextResetDate = formatISODate(confirmedReset)
      resetIsConfirmed = true
      resetExplanation = '使用你主动填写的已确认重置日期。'
      events.push({
        date: nextResetDate,
        type: 'reset',
        label: '已确认流量重置日',
        isConfirmed: true,
      })
    } else {
      resetExplanation = '选择了自定义重置日，但尚未填写具体日期。'
    }
  } else if (input.resetRule === 'calendar_month') {
    const curMonthFirst = new Date(Date.UTC(refDate.getUTCFullYear(), refDate.getUTCMonth(), 1))
    const nextFirst = refDate.getUTCDate() === 1 ? curMonthFirst : addMonthsClamped(curMonthFirst, 1, 1)
    nextResetDate = formatISODate(nextFirst)
    resetIsConfirmed = Boolean(confirmedReset && formatISODate(confirmedReset) === nextResetDate)
    resetExplanation = '按自然月（每月 1 日）推演；实际结算时区以服务商后台为准。'
    for (let i = 0; i < 4; i++) {
      const d = addMonthsClamped(nextFirst, i, 1)
      if (!expiry || d.getTime() <= expiry.getTime()) {
        events.push({
          date: formatISODate(d),
          type: 'reset',
          label: `自然月流量重置（推演 #${i + 1}）`,
          isConfirmed: false,
        })
      }
    }
  } else if (input.resetRule === 'purchase_day') {
    if (!purchase) {
      resetExplanation = '缺少购买日期，无法按购买日周期推演。'
    } else {
      const anchorDay = purchase.getUTCDate()
      let candidate = purchase
      let step = 0
      while (candidate.getTime() <= refDate.getTime() && step < 120) {
        step += 1
        candidate = addMonthsClamped(purchase, step, anchorDay)
      }
      if (!expiry || candidate.getTime() <= expiry.getTime()) {
        nextResetDate = formatISODate(candidate)
        resetExplanation = `按购买日（每月 ${anchorDay} 日，月末自动收敛至当月最后一天）推演。`
        for (let i = 0; i < 4; i++) {
          const d = addMonthsClamped(purchase, step + i, anchorDay)
          if (!expiry || d.getTime() <= expiry.getTime()) {
            events.push({
              date: formatISODate(d),
              type: 'reset',
              label: `购买日周期重置（推演 #${i + 1}）`,
              isConfirmed: false,
            })
          }
        }
      } else {
        resetExplanation = '下一个购买日重置节点已晚于服务到期日。'
      }
    }
  } else if (input.resetRule === 'fixed_days') {
    const interval = Math.floor(input.fixedDaysInterval || 0)
    if (!purchase || interval <= 0) {
      resetExplanation = '按固定天数推演需要填写有效的购买日期和大于 0 的天数间隔（如 30 天）。'
    } else {
      let candidate = purchase
      let step = 0
      while (candidate.getTime() <= refDate.getTime() && step < 120) {
        step += 1
        candidate = addDaysUTC(purchase, step * interval)
      }
      if (!expiry || candidate.getTime() <= expiry.getTime()) {
        nextResetDate = formatISODate(candidate)
        resetExplanation = `按固定 ${interval} 天周期从购买日起推演（非自然月）。`
        for (let i = 0; i < 4; i++) {
          const d = addDaysUTC(purchase, (step + i) * interval)
          if (!expiry || d.getTime() <= expiry.getTime()) {
            events.push({
              date: formatISODate(d),
              type: 'reset',
              label: `固定 ${interval} 天重置（推演 #${i + 1}）`,
              isConfirmed: false,
            })
          }
        }
      } else {
        resetExplanation = '下一次固定天数重置已晚于服务到期日。'
      }
    }
  }

  const daysUntilReset =
    nextResetDate && parseISODate(nextResetDate)
      ? diffDaysUTC(refDate, parseISODate(nextResetDate)!)
      : null

  events.sort((a, b) => a.date.localeCompare(b.date))

  return {
    referenceDate: formatISODate(refDate),
    serviceRemainingDays,
    nextResetDate,
    daysUntilReset,
    resetIsConfirmed,
    resetExplanation,
    renewalReminderDate,
    upcomingEvents: events,
    warnings,
  }
}

function escapeICS(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n')
}

export function generateICS(planName: string, events: CalendarEventItem[]): string {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//jichangproxy.cc//Subscription Calendar//ZH',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
  ]
  const stamp = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z'
  events.forEach((ev, idx) => {
    const dt = ev.date.replace(/-/g, '')
    lines.push('BEGIN:VEVENT')
    lines.push(`UID:jcp-${idx}-${dt}@jichangproxy.cc`)
    lines.push(`DTSTAMP:${stamp}`)
    lines.push(`DTSTART;VALUE=DATE:${dt}`)
    lines.push(`SUMMARY:${escapeICS(ev.label)}`)
    lines.push(
      `DESCRIPTION:${escapeICS(
        `套餐：${planName || '未命名套餐'}。属性：${ev.isConfirmed ? '用户已确认日期' : '规则推演参考日期（请以服务商后台为准）'}。来自 jichangproxy.cc 订阅日历。`
      )}`
    )
    lines.push('END:VEVENT')
  })
  lines.push('END:VCALENDAR')
  return lines.join('\r\n')
}
