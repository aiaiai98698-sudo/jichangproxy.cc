export type FactStatus =
  | 'user_supplied'
  | 'vendor_reported'
  | 'historical'
  | 'conflict'
  | 'unknown'
  | 'not_tested'
  | 'verified'
  | 'measured'

export type EditorialStatus =
  | 'draft'
  | 'researching'
  | 'fact_checked'
  | 'editor_review'
  | 'approved'
  | 'published'
  | 'needs_update'
  | 'archived'

export type BillingPeriod =
  | 'monthly'
  | 'quarterly'
  | 'semi_annual'
  | 'annual'
  | 'one_year_raw'
  | 'biennial'
  | 'triennial'
  | 'one_time'
  | 'unknown'

export type ResetRuleType =
  | 'calendar_month'
  | 'purchase_day'
  | 'fixed_days'
  | 'custom_date'
  | 'one_time'
  | 'unknown'

export interface BrandFact {
  factId: string
  relation: string
  value: string
  status: string
}

export interface BrandKeyword {
  intent: string
  keyword: string
  target: string
}

export interface BrandQA {
  question: string
  answer: string
}

export interface BrandRecord {
  brandId: string
  slug: string
  name: string
  archiveIndex: number
  tierLabel: string
  commercialRank: number | null
  isFeatured: boolean
  isRecommended: boolean
  isHistorical: boolean
  canonicalUrl: string
  titleCandidate: string
  h1Candidate: string
  metaDescriptionCandidate: string
  coreIntent: string
  informationGain: string
  answerFirst: string
  plansSummary: string
  networkSummary: string
  clientSummary: string
  scenarioSummary: string
  compareSummary: string
  limitsSummary: string
  offerSummary: string
  performanceSummary: string
  availabilitySummary: string
  primaryUrl: string | null
  allCandidateUrls: string[]
  couponCode: string | null
  priceExamples: string[]
  planIds: string[]
  planCount: number
  facts: BrandFact[]
  keywords: BrandKeyword[]
  qas: BrandQA[]
  sourceFile: string
  sourceLines: string
  dataStatus: FactStatus
  reviewStatus: string
}

export interface PlanRecord {
  planId: string
  brandId: string
  brandName: string
  brandRank: number
  commercialRank: number | null
  isHistorical: boolean
  name: string
  billingRaw: string
  billingPeriod: BillingPeriod
  priceRaw: string
  billingAmount: number | null
  currency: string
  quotaRaw: string | null
  quotaAmount: number | null
  quotaUnit: string | null
  quotaEmbeddedPeriod: string | null
  quotaPeriodRaw: string | null
  quotaPeriodNormalized: string
  quotaResetMode: string
  isOneTime: boolean
  isMalformed: boolean
  rawColumnCount: number
  rawRow: string
  conflictNote: string | null
  sourceFile: string
  sourceLine: number
  status: FactStatus
}

export interface ClientRecord {
  clientId: string
  name: string
  platformsRaw: string
  platformSlugs: string[]
  officialUrl: string
  checkNote: string
  features: string
  researchFocus: string
  answerFirst: string
  keywords: string[]
  searchIntent: string
  qas: BrandQA[]
  canonicalUrl: string
  sourceFile: string
  sourceLines: string
  status: FactStatus
}

export interface AffiliateEntry {
  brandId: string
  brandName: string
  originalUrl: string
  displayName: string
  commercialPosition: number | null
  status: 'active_unverified' | 'conflict_hold' | 'historical_disabled' | 'no_url'
  coupon: string | null
  couponConditions: string
  sourceId: string
  lastVerifiedAt: string | null
  disclosure: string
}

export interface NavItem {
  text: string
  link: string
  description?: string
  children?: NavItem[]
}
