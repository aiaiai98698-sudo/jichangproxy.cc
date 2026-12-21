export const SITE_CONFIG = {
  domain: 'jichangproxy.cc',
  siteUrl: 'https://jichangproxy.cc',
  name: '机场代理',
  englishName: 'JICHANG PROXY',
  tagline: '从第一次使用，到每一次续订。',
  subtitle: '中文机场代理使用手册与订阅管理中心',
  description:
    '机场代理中文使用手册，整理订阅更新、流量重置、服务到期、客户端使用、常见故障、品牌套餐与消费决策方法，提供订阅日历及流量计算工具。',
  lang: 'zh-CN',
  primaryBrandId: 'guangsuyun',
  primaryBrandName: '光速云',
  telegramHandle: '@XXFF555333',
  telegramUrl: 'https://t.me/XXFF555333',
  editorialNotice:
    '本站为独立第三方中文使用手册与研究平台，不是光速云、任何机场服务商或客户端开发者的官方网站。',
  defaultDisclosure:
    '含推广链接，通过链接注册可能为本站带来佣金。推广合作不改变数据口径与编辑独立性。',
  affiliateEnabled:
    typeof process !== 'undefined'
      ? process.env.AFFILIATE_ENABLED !== 'false'
      : true,
  indexable:
    typeof process !== 'undefined'
      ? process.env.INDEXABLE !== 'false'
      : true,
  colors: {
    forest: '#125742',
    forestDark: '#064B38',
    ink: '#19221F',
    paper: '#FFFFFF',
    surface: '#F7F9F8',
    tint: '#E7F3EB',
    border: '#DFE6E2',
    orange: '#F47A24',
    muted: '#56645D',
  },
} as const

export const STATUS_LABELS_ZH: Record<string, string> = {
  user_supplied: '用户提供资料',
  vendor_reported: '品牌资料',
  historical: '历史记录',
  conflict: '字段冲突',
  unknown: '待核实',
  not_tested: '尚未实测',
  verified: '已核对',
  measured: '原始截图证据',
  review_required: '待人工复核',
  needs_review: '待人工复核',
  draft: '草稿',
  fact_checked: '已核查事实',
  editor_review: '编辑审核中',
  approved: '已批准',
  published: '已发布',
  monthly: '月付',
  quarterly: '季付',
  semi_annual: '半年付',
  annual: '年付',
  one_year_raw: '1年（单列）',
  biennial: '两年付',
  triennial: '三年付',
  one_time: '一次性',
}

export function formatDateZH(value: string | null | undefined): string {
  if (!value) return '未记录'
  const m = String(value).match(/^(\d{4}-\d{2}-\d{2})/)
  return m ? m[1] : String(value)
}

export function statusLabelZH(status: string | null | undefined): string {
  if (!status) return '待核实'
  return STATUS_LABELS_ZH[status] ?? status
}
