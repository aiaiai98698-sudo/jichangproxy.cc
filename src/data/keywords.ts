export interface KeywordMapping {
  keywordId: string
  query: string
  normalizedQuery: string
  primaryIntent: string
  clusterId: string
  ownerDomain: string
  canonicalUrl: string
  sectionAnchor: string
  priority: 'P1' | 'P2' | 'P3' | 'P4'
  searchDataSource: 'planning_candidate'
  impressions: null
  clicks: null
  averagePosition: null
  reviewStatus: 'pending_gsc_verification'
}

export const CORE_KEYWORDS: KeywordMapping[] = [
  { keywordId: 'KW-001', query: '机场代理', normalizedQuery: '机场代理', primaryIntent: '核心手册入口', clusterId: 'CL-HOME', ownerDomain: 'jichangproxy.cc', canonicalUrl: '/', sectionAnchor: '', priority: 'P1', searchDataSource: 'planning_candidate', impressions: null, clicks: null, averagePosition: null, reviewStatus: 'pending_gsc_verification' },
  { keywordId: 'KW-002', query: '机场代理是什么', normalizedQuery: '机场代理是什么', primaryIntent: '基础概念', clusterId: 'CL-GUIDE', ownerDomain: 'jichangproxy.cc', canonicalUrl: '/guide/basics/', sectionAnchor: '', priority: 'P1', searchDataSource: 'planning_candidate', impressions: null, clicks: null, averagePosition: null, reviewStatus: 'pending_gsc_verification' },
  { keywordId: 'KW-003', query: '机场代理怎么使用', normalizedQuery: '机场代理怎么使用', primaryIntent: '首次使用教程', clusterId: 'CL-GUIDE', ownerDomain: 'jichangproxy.cc', canonicalUrl: '/guide/getting-started/', sectionAnchor: '', priority: 'P1', searchDataSource: 'planning_candidate', impressions: null, clicks: null, averagePosition: null, reviewStatus: 'pending_gsc_verification' },
  { keywordId: 'KW-004', query: '机场订阅是什么', normalizedQuery: '机场订阅是什么', primaryIntent: '订阅管理', clusterId: 'CL-SUB', ownerDomain: 'jichangproxy.cc', canonicalUrl: '/guide/subscription/', sectionAnchor: '', priority: 'P1', searchDataSource: 'planning_candidate', impressions: null, clicks: null, averagePosition: null, reviewStatus: 'pending_gsc_verification' },
  { keywordId: 'KW-005', query: '机场订阅怎么更新', normalizedQuery: '机场订阅怎么更新', primaryIntent: '订阅更新', clusterId: 'CL-SUB', ownerDomain: 'jichangproxy.cc', canonicalUrl: '/guide/subscription/', sectionAnchor: '#update-steps', priority: 'P1', searchDataSource: 'planning_candidate', impressions: null, clicks: null, averagePosition: null, reviewStatus: 'pending_gsc_verification' },
  { keywordId: 'KW-006', query: '机场流量重置', normalizedQuery: '机场流量重置', primaryIntent: '流量周期', clusterId: 'CL-TRAFFIC', ownerDomain: 'jichangproxy.cc', canonicalUrl: '/guide/traffic/reset/', sectionAnchor: '', priority: 'P1', searchDataSource: 'planning_candidate', impressions: null, clicks: null, averagePosition: null, reviewStatus: 'pending_gsc_verification' },
  { keywordId: 'KW-007', query: '机场年付套餐每月流量', normalizedQuery: '机场年付套餐每月流量', primaryIntent: '周期研究', clusterId: 'CL-RESEARCH', ownerDomain: 'jichangproxy.cc', canonicalUrl: '/research/billing-cycles/', sectionAnchor: '', priority: 'P1', searchDataSource: 'planning_candidate', impressions: null, clicks: null, averagePosition: null, reviewStatus: 'pending_gsc_verification' },
  { keywordId: 'KW-008', query: '机场续费规则', normalizedQuery: '机场续费规则', primaryIntent: '续费与有效期', clusterId: 'CL-RENEW', ownerDomain: 'jichangproxy.cc', canonicalUrl: '/guide/renewal/', sectionAnchor: '', priority: 'P1', searchDataSource: 'planning_candidate', impressions: null, clicks: null, averagePosition: null, reviewStatus: 'pending_gsc_verification' },
  { keywordId: 'KW-009', query: '机场订阅更新失败', normalizedQuery: '机场订阅更新失败', primaryIntent: '故障排查', clusterId: 'CL-TROUBLE', ownerDomain: 'jichangproxy.cc', canonicalUrl: '/troubleshooting/subscription/update-failed/', sectionAnchor: '', priority: 'P1', searchDataSource: 'planning_candidate', impressions: null, clicks: null, averagePosition: null, reviewStatus: 'pending_gsc_verification' },
  { keywordId: 'KW-010', query: '订阅没到期为什么不能用', normalizedQuery: '订阅没到期为什么不能用', primaryIntent: '故障排查', clusterId: 'CL-TROUBLE', ownerDomain: 'jichangproxy.cc', canonicalUrl: '/troubleshooting/quota/active-but-unavailable/', sectionAnchor: '', priority: 'P1', searchDataSource: 'planning_candidate', impressions: null, clicks: null, averagePosition: null, reviewStatus: 'pending_gsc_verification' },
  { keywordId: 'KW-011', query: '机场流量计算器', normalizedQuery: '机场流量计算器', primaryIntent: '实用工具', clusterId: 'CL-TOOL', ownerDomain: 'jichangproxy.cc', canonicalUrl: '/tools/quota-estimator/', sectionAnchor: '', priority: 'P1', searchDataSource: 'planning_candidate', impressions: null, clicks: null, averagePosition: null, reviewStatus: 'pending_gsc_verification' },
  { keywordId: 'KW-012', query: '机场订阅日历', normalizedQuery: '机场订阅日历', primaryIntent: '实用工具', clusterId: 'CL-TOOL', ownerDomain: 'jichangproxy.cc', canonicalUrl: '/tools/subscription-calendar/', sectionAnchor: '', priority: 'P1', searchDataSource: 'planning_candidate', impressions: null, clicks: null, averagePosition: null, reviewStatus: 'pending_gsc_verification' },
  { keywordId: 'KW-013', query: '机场流量用完怎么办', normalizedQuery: '机场流量用完怎么办', primaryIntent: '流量管理', clusterId: 'CL-TRAFFIC', ownerDomain: 'jichangproxy.cc', canonicalUrl: '/guide/traffic/', sectionAnchor: '#quota-exhausted', priority: 'P2', searchDataSource: 'planning_candidate', impressions: null, clicks: null, averagePosition: null, reviewStatus: 'pending_gsc_verification' },
  { keywordId: 'KW-014', query: '不限时流量怎么计算', normalizedQuery: '不限时流量怎么计算', primaryIntent: '规则研究', clusterId: 'CL-RESEARCH', ownerDomain: 'jichangproxy.cc', canonicalUrl: '/research/quota-rules/', sectionAnchor: '', priority: 'P2', searchDataSource: 'planning_candidate', impressions: null, clicks: null, averagePosition: null, reviewStatus: 'pending_gsc_verification' },
  { keywordId: 'KW-015', query: '光速云机场评测', normalizedQuery: '光速云机场评测', primaryIntent: '品牌研究', clusterId: 'CL-GSY', ownerDomain: 'jichangproxy.cc', canonicalUrl: '/brands/guangsuyun/', sectionAnchor: '', priority: 'P1', searchDataSource: 'planning_candidate', impressions: null, clicks: null, averagePosition: null, reviewStatus: 'pending_gsc_verification' },
  { keywordId: 'KW-016', query: '光速云套餐价格', normalizedQuery: '光速云套餐价格', primaryIntent: '品牌套餐', clusterId: 'CL-GSY', ownerDomain: 'jichangproxy.cc', canonicalUrl: '/brands/guangsuyun/', sectionAnchor: '#pricing', priority: 'P1', searchDataSource: 'planning_candidate', impressions: null, clicks: null, averagePosition: null, reviewStatus: 'pending_gsc_verification' },
  { keywordId: 'KW-017', query: '光速云流量周期', normalizedQuery: '光速云流量周期', primaryIntent: '品牌规则', clusterId: 'CL-GSY', ownerDomain: 'jichangproxy.cc', canonicalUrl: '/brands/guangsuyun/', sectionAnchor: '#quota-rules', priority: 'P1', searchDataSource: 'planning_candidate', impressions: null, clicks: null, averagePosition: null, reviewStatus: 'pending_gsc_verification' },
  { keywordId: 'KW-018', query: '光速云优惠码AMM', normalizedQuery: '光速云优惠码amm', primaryIntent: '交易条件', clusterId: 'CL-GSY', ownerDomain: 'jichangproxy.cc', canonicalUrl: '/brands/guangsuyun/', sectionAnchor: '#offers', priority: 'P2', searchDataSource: 'planning_candidate', impressions: null, clicks: null, averagePosition: null, reviewStatus: 'pending_gsc_verification' },
  { keywordId: 'KW-019', query: '机场流量倍率', normalizedQuery: '机场流量倍率', primaryIntent: '技术百科', clusterId: 'CL-TRAFFIC', ownerDomain: 'jichangproxy.cc', canonicalUrl: '/guide/traffic/', sectionAnchor: '#multiplier', priority: 'P2', searchDataSource: 'planning_candidate', impressions: null, clicks: null, averagePosition: null, reviewStatus: 'pending_gsc_verification' },
  { keywordId: 'KW-020', query: 'VPN与机场区别', normalizedQuery: 'vpn与机场区别', primaryIntent: '技术百科', clusterId: 'CL-KNOW', ownerDomain: 'jichangproxy.cc', canonicalUrl: '/knowledge/vpn-and-proxy/', sectionAnchor: '', priority: 'P3', searchDataSource: 'planning_candidate', impressions: null, clicks: null, averagePosition: null, reviewStatus: 'pending_gsc_verification' },
]

export const CROSS_SITE_BOUNDARIES = [
  { domain: 'clashtiziy.homes', name: 'clash梯子云', scope: '综合订阅推荐与使用需求匹配' },
  { domain: 'clashtizi.sbs', name: 'clash梯子', scope: '客户端安装、设备适配与基础操作' },
  { domain: '1元jichang.cc', name: '1元机场', scope: '低价套餐、首付成本、续费价格与预算研究' },
  { domain: 'jichangclash.lol', name: '选机场clash', scope: 'Clash兼容性、购买前筛选与品牌适配' },
  { domain: 'tiziclash.homes', name: '梯子分享', scope: '历史测速资料、使用经验与证据分享' },
  { domain: 'tiziyouxuan.homes', name: '梯子优选', scope: '品牌横向评测、同价套餐与消费选择' },
  { domain: 'haiwaiproxy.cc', name: '海外代理', scope: '海外地区覆盖、线路属性与跨境办公场景' },
  { domain: 'jichangproxy.cc', name: '机场代理', scope: '机场代理使用手册、订阅管理、套餐规则、流量周期、服务生命周期与问题诊断（本站）' },
]
