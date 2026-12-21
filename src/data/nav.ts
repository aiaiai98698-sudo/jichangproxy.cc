import type { NavItem } from '@/schemas/types'

export const TOP_NAV: NavItem[] = [
  {
    text: '使用手册',
    link: '/guide/',
    description: '从零认识服务、订阅、流量周期与多设备管理',
    children: [
      { text: '基础概念', link: '/guide/basics/', description: '服务商、订阅与客户端分工' },
      { text: '首次使用', link: '/guide/getting-started/', description: '购买前到正常连接的核查路径' },
      { text: '订阅管理', link: '/guide/subscription/', description: '订阅地址、更新与安全保存' },
      { text: '流量管理', link: '/guide/traffic/', description: '倍率、统计差异与结转规则' },
      { text: '流量重置', link: '/guide/traffic/reset/', description: '自然月、购买日与30天周期' },
      { text: '续费与有效期', link: '/guide/renewal/', description: '续费是否重置额度与到期规则' },
      { text: '多设备使用', link: '/guide/devices/', description: '设备限制与并发流量估算' },
    ],
  },
  {
    text: '问题排查',
    link: '/troubleshooting/',
    description: '按症状定位套餐、额度、订阅、客户端与网络异常',
    children: [
      { text: '订阅更新失败', link: '/troubleshooting/subscription/update-failed/' },
      { text: '没到期但不能用', link: '/troubleshooting/quota/active-but-unavailable/' },
      { text: '连接与延迟异常', link: '/troubleshooting/connection/' },
      { text: '客户端与系统代理', link: '/troubleshooting/client/' },
      { text: 'DNS解析排查', link: '/troubleshooting/dns/' },
    ],
  },
  {
    text: '品牌档案',
    link: '/brands/',
    description: '34家品牌结构化档案、15家商业推荐与规则核验',
    children: [
      { text: '光速云深度档案', link: '/brands/guangsuyun/' },
      { text: '套餐规则数据库', link: '/plans/' },
      { text: '客观条件比较', link: '/compare/' },
      { text: '场景推荐与披露', link: '/recommendations/' },
      { text: '客户端知识库', link: '/clients/' },
    ],
  },
  {
    text: '实用工具',
    link: '/tools/',
    description: '浏览器本地运行的8个订阅管理与诊断工具',
    children: [
      { text: '订阅日历', link: '/tools/subscription-calendar/' },
      { text: '本地流量账本', link: '/tools/traffic-ledger/' },
      { text: '交互式故障诊断', link: '/tools/diagnosis/' },
      { text: '年付与周期模拟器', link: '/tools/quota-estimator/' },
      { text: '套餐规则比较器', link: '/tools/plan-comparison/' },
      { text: '客户端兼容性查询', link: '/tools/client-matcher/' },
      { text: '预算与套餐匹配', link: '/tools/budget-matcher/' },
      { text: '问题反馈清单', link: '/tools/feedback-checklist/' },
    ],
  },
  {
    text: '研究方法',
    link: '/research/',
    description: '周期研究、原始资料统计、证据分级与编辑规范',
    children: [
      { text: '付款与流量周期研究', link: '/research/billing-cycles/' },
      { text: '流量重置与结转规则', link: '/research/quota-rules/' },
      { text: '历史价格与快照', link: '/research/price-history/' },
      { text: '测速与性能证据', link: '/research/performance/' },
      { text: 'AI与流媒体资料', link: '/research/availability/' },
      { text: '技术百科', link: '/knowledge/' },
      { text: '研究方法说明', link: '/methodology/' },
      { text: '证据体系说明', link: '/evidence/' },
    ],
  },
]

export interface SidebarGroup {
  text: string
  prefix?: string
  items: { text: string; link: string }[]
}

export const SIDEBAR_SECTIONS: Record<string, SidebarGroup[]> = {
  '/guide': [
    {
      text: '机场代理使用手册',
      items: [
        { text: '手册总览', link: '/guide/' },
        { text: '01 基础概念与三方分工', link: '/guide/basics/' },
        { text: '02 首次使用完整核查', link: '/guide/getting-started/' },
        { text: '03 订阅地址与更新机制', link: '/guide/subscription/' },
        { text: '04 流量计算与倍率规则', link: '/guide/traffic/' },
        { text: '05 流量多久重置一次', link: '/guide/traffic/reset/' },
        { text: '06 续费与有效期区别', link: '/guide/renewal/' },
        { text: '07 多设备使用与账本管理', link: '/guide/devices/' },
      ],
    },
    {
      text: '下一步操作',
      items: [
        { text: '遇到问题去排查', link: '/troubleshooting/' },
        { text: '用订阅日历记录日期', link: '/tools/subscription-calendar/' },
        { text: '查光速云规则档案', link: '/brands/guangsuyun/' },
      ],
    },
  ],
  '/troubleshooting': [
    {
      text: '问题排查中心',
      items: [
        { text: '排查总览与顺序', link: '/troubleshooting/' },
        { text: '订阅更新失败分类', link: '/troubleshooting/subscription/update-failed/' },
        { text: '没到期为什么不能用', link: '/troubleshooting/quota/active-but-unavailable/' },
        { text: '连接超时与延迟升高', link: '/troubleshooting/connection/' },
        { text: '客户端与系统代理异常', link: '/troubleshooting/client/' },
        { text: 'DNS解析与部分应用失败', link: '/troubleshooting/dns/' },
      ],
    },
    {
      text: '辅助诊断工具',
      items: [
        { text: '交互式故障诊断树', link: '/tools/diagnosis/' },
        { text: '生成脱敏反馈清单', link: '/tools/feedback-checklist/' },
      ],
    },
  ],
  '/clients': [
    {
      text: '客户端知识库',
      items: [
        { text: '客户端总索引（28份）', link: '/clients/' },
        { text: 'Windows 客户端', link: '/clients/windows/' },
        { text: 'Android 客户端', link: '/clients/android/' },
        { text: 'iOS / iPadOS 客户端', link: '/clients/ios/' },
        { text: 'macOS 客户端', link: '/clients/macos/' },
        { text: 'Linux 客户端', link: '/clients/linux/' },
        { text: '路由器 / OpenWrt', link: '/clients/router/' },
      ],
    },
    {
      text: '常用工具与百科',
      items: [
        { text: '客户端兼容性查询', link: '/tools/client-matcher/' },
        { text: '订阅与格式说明', link: '/guide/subscription/' },
      ],
    },
  ],
  '/brands': [
    {
      text: '品牌研究与商业档案',
      items: [
        { text: '全部品牌索引（34家）', link: '/brands/' },
        { text: '01 光速云深度档案', link: '/brands/guangsuyun/' },
        { text: '套餐规则数据库（231行）', link: '/plans/' },
        { text: '客观条件比较', link: '/compare/' },
        { text: '场景推荐与披露', link: '/recommendations/' },
      ],
    },
  ],
  '/plans': [
    {
      text: '套餐与比较',
      items: [
        { text: '套餐规则数据库', link: '/plans/' },
        { text: '付款与流量周期研究', link: '/research/billing-cycles/' },
        { text: '客观条件比较', link: '/compare/' },
        { text: '套餐规则比较器', link: '/tools/plan-comparison/' },
      ],
    },
  ],
  '/tools': [
    {
      text: '订阅管理工具箱',
      items: [
        { text: '全部工具总览', link: '/tools/' },
        { text: '订阅日历（ICS导出）', link: '/tools/subscription-calendar/' },
        { text: '本地流量账本', link: '/tools/traffic-ledger/' },
        { text: '交互式故障诊断', link: '/tools/diagnosis/' },
        { text: '年付与周期模拟器', link: '/tools/quota-estimator/' },
        { text: '套餐规则比较器', link: '/tools/plan-comparison/' },
        { text: '客户端兼容性查询', link: '/tools/client-matcher/' },
        { text: '预算与套餐匹配', link: '/tools/budget-matcher/' },
        { text: '问题反馈清单', link: '/tools/feedback-checklist/' },
      ],
    },
  ],
  '/research': [
    {
      text: '原创研究与数据',
      items: [
        { text: '研究报告总览', link: '/research/' },
        { text: '付款与流量周期交叉研究', link: '/research/billing-cycles/' },
        { text: '一次性包与结转规则', link: '/research/quota-rules/' },
        { text: '历史价格与快照说明', link: '/research/price-history/' },
        { text: '节点测速证据归档', link: '/research/performance/' },
        { text: 'AI与流媒体资料状态', link: '/research/availability/' },
      ],
    },
    {
      text: '治理与规范',
      items: [
        { text: '研究方法说明', link: '/methodology/' },
        { text: '证据分级体系', link: '/evidence/' },
        { text: '风险与消费者知识', link: '/risk/' },
      ],
    },
  ],
  '/knowledge': [
    {
      text: '网络与技术百科',
      items: [
        { text: '百科总览', link: '/knowledge/' },
        { text: '代理协议详解', link: '/knowledge/protocols/' },
        { text: '线路与中转架构', link: '/knowledge/routes/' },
        { text: '延迟、抖动与丢包', link: '/knowledge/network-metrics/' },
        { text: 'VPN、代理与加速器', link: '/knowledge/vpn-and-proxy/' },
      ],
    },
    {
      text: '扩展知识库',
      items: [
        { text: 'AI工具档案库（45款）', link: '/knowledge/ai-tools/' },
        { text: '免费资源库（48项）', link: '/knowledge/free-resources/' },
        { text: 'AI短剧制作专题（40款）', link: '/knowledge/short-drama/' },
      ],
    },
  ],
  '/scenarios': [
    {
      text: '使用场景专题',
      items: [
        { text: '场景总览', link: '/scenarios/' },
        { text: '远程办公与邮件', link: '/scenarios/office/' },
        { text: 'AI 工具使用场景', link: '/scenarios/ai/' },
        { text: '流媒体与视频流量', link: '/scenarios/streaming/' },
        { text: '家庭与多设备共用', link: '/scenarios/multi-device/' },
      ],
    },
  ],
}

export const DEFAULT_SIDEBAR: SidebarGroup[] = [
  {
    text: '使用手册',
    items: [
      { text: '手册首页', link: '/' },
      { text: '基础概念与分工', link: '/guide/basics/' },
      { text: '首次使用核查', link: '/guide/getting-started/' },
      { text: '订阅地址与更新', link: '/guide/subscription/' },
      { text: '流量计算与重置', link: '/guide/traffic/reset/' },
      { text: '续费与有效期', link: '/guide/renewal/' },
    ],
  },
  {
    text: '高频排查',
    items: [
      { text: '没到期为什么不能用', link: '/troubleshooting/quota/active-but-unavailable/' },
      { text: '订阅更新失败', link: '/troubleshooting/subscription/update-failed/' },
      { text: '交互式故障诊断', link: '/tools/diagnosis/' },
    ],
  },
  {
    text: '核心数据与工具',
    items: [
      { text: '订阅日历', link: '/tools/subscription-calendar/' },
      { text: '本地流量账本', link: '/tools/traffic-ledger/' },
      { text: '光速云品牌档案', link: '/brands/guangsuyun/' },
      { text: '年付周期研究报告', link: '/research/billing-cycles/' },
      { text: '全部品牌（34家）', link: '/brands/' },
    ],
  },
]

export function getSidebarForPath(path: string): SidebarGroup[] {
  const clean = path.split('#')[0].split('?')[0]
  if (clean === '/' || clean === '/index.html') return DEFAULT_SIDEBAR
  for (const prefix of Object.keys(SIDEBAR_SECTIONS)) {
    if (clean === prefix || clean.startsWith(prefix + '/')) {
      return SIDEBAR_SECTIONS[prefix]
    }
  }
  return DEFAULT_SIDEBAR
}
