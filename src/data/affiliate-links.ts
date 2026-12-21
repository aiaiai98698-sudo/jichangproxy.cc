import type { AffiliateEntry } from '@/schemas/types'
import brandsData from '@/data/generated/brands.json'

const DISCLOSURE = '含推广链接，通过链接注册可能为本站带来佣金。'

const SPECIAL_OVERRIDES: Record<string, Partial<AffiliateEntry>> = {
  guangsuyun: {
    originalUrl: 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y',
    coupon: 'AMM',
    couponConditions:
      '新人优惠码，具体折扣与适用套餐以实际结算为准；轻量版（99元/年）与致敬斯诺克147永久套餐（147元）注明不打折。',
    status: 'active_unverified',
    sourceId: 'SRC-01 / SRC-02',
  },
  kuaili: {
    originalUrl: 'https://work.kuailicloud.cc/#/?code=AiqyM8oG',
    status: 'active_unverified',
    couponConditions: '原始文本存在重复HTTPS拼写错误，此处保留已修正记录，正式投放前需核验可达性。',
    sourceId: 'SRC-02 附录A',
  },
}

export const AFFILIATE_LINKS: AffiliateEntry[] = (brandsData as Array<any>).map((brand) => {
  const override = SPECIAL_OVERRIDES[brand.brandId] || {}
  const url = override.originalUrl || brand.primaryUrl || ''
  let status: AffiliateEntry['status'] = 'active_unverified'
  if (brand.isHistorical) {
    status = 'historical_disabled'
  } else if (!url || !url.startsWith('http')) {
    status = 'no_url'
  } else if (brand.brandId === 'kuaili') {
    status = override.status || 'conflict_hold'
  }
  return {
    brandId: brand.brandId,
    brandName: brand.name,
    originalUrl: url,
    displayName: brand.name,
    commercialPosition: brand.commercialRank,
    status: override.status || status,
    coupon: override.coupon ?? brand.couponCode ?? null,
    couponConditions:
      override.couponConditions ||
      (brand.couponCode ? '优惠码源自品牌资料，折扣力度与适用范围需结算页核实。' : '未提供有效优惠码。'),
    sourceId: override.sourceId || 'SRC-02',
    lastVerifiedAt: null,
    disclosure: DISCLOSURE,
  }
})

export function getAffiliateByBrandId(brandId: string): AffiliateEntry | undefined {
  return AFFILIATE_LINKS.find((item) => item.brandId === brandId)
}

export function isAffiliateEnabled(): boolean {
  if (typeof window !== 'undefined') {
    const ls = window.localStorage?.getItem('jcp_affiliate_enabled')
    if (ls === 'false') return false
    if (ls === 'true') return true
  }
  return true
}
