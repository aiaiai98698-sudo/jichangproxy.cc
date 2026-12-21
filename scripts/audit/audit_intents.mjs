import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const REPORTS = path.join(ROOT, 'reports')
fs.mkdirSync(REPORTS, { recursive: true })

const kwRows = [
  ['KW-001', '机场代理', '核心手册入口', 'jichangproxy.cc', '/', '', 'P1', 'planning_candidate', 'pending_gsc'],
  ['KW-002', '机场代理是什么', '基础概念', 'jichangproxy.cc', '/guide/basics/', '', 'P1', 'planning_candidate', 'pending_gsc'],
  ['KW-003', '机场代理怎么使用', '首次使用教程', 'jichangproxy.cc', '/guide/getting-started/', '', 'P1', 'planning_candidate', 'pending_gsc'],
  ['KW-004', '机场订阅是什么', '订阅管理', 'jichangproxy.cc', '/guide/subscription/', '', 'P1', 'planning_candidate', 'pending_gsc'],
  ['KW-005', '机场订阅怎么更新', '订阅更新', 'jichangproxy.cc', '/guide/subscription/', '#update-steps', 'P1', 'planning_candidate', 'pending_gsc'],
  ['KW-006', '机场流量重置', '流量周期', 'jichangproxy.cc', '/guide/traffic/reset/', '', 'P1', 'planning_candidate', 'pending_gsc'],
  ['KW-007', '机场年付套餐每月流量', '周期研究', 'jichangproxy.cc', '/research/billing-cycles/', '', 'P1', 'planning_candidate', 'pending_gsc'],
  ['KW-008', '机场续费规则', '续费与有效期', 'jichangproxy.cc', '/guide/renewal/', '', 'P1', 'planning_candidate', 'pending_gsc'],
  ['KW-009', '机场订阅更新失败', '故障排查', 'jichangproxy.cc', '/troubleshooting/subscription/update-failed/', '', 'P1', 'planning_candidate', 'pending_gsc'],
  ['KW-010', '订阅没到期为什么不能用', '故障排查', 'jichangproxy.cc', '/troubleshooting/quota/active-but-unavailable/', '', 'P1', 'planning_candidate', 'pending_gsc'],
  ['KW-011', '机场流量计算器', '实用工具', 'jichangproxy.cc', '/tools/quota-estimator/', '', 'P1', 'planning_candidate', 'pending_gsc'],
  ['KW-012', '机场订阅日历', '实用工具', 'jichangproxy.cc', '/tools/subscription-calendar/', '', 'P1', 'planning_candidate', 'pending_gsc'],
  ['KW-013', '光速云机场评测', '品牌研究', 'jichangproxy.cc', '/brands/guangsuyun/', '', 'P1', 'planning_candidate', 'pending_gsc'],
  ['KW-014', '光速云套餐价格', '品牌套餐', 'jichangproxy.cc', '/brands/guangsuyun/', '#pricing', 'P1', 'planning_candidate', 'pending_gsc'],
  ['KW-015', '光速云流量周期', '品牌规则', 'jichangproxy.cc', '/brands/guangsuyun/', '#quota-rules', 'P1', 'planning_candidate', 'pending_gsc'],
]

const csv = [
  'keywordId,query,primaryIntent,ownerDomain,canonicalUrl,sectionAnchor,priority,searchDataSource,reviewStatus',
  ...kwRows.map((r) => r.join(',')),
].join('\n')

fs.writeFileSync(path.join(REPORTS, 'keyword-ownership.csv'), csv + '\n', 'utf8')
fs.writeFileSync(
  path.join(REPORTS, 'intent-overlap-report.csv'),
  'keyword,ownerDomain,conflictWithDomain,status,note\n机场代理,jichangproxy.cc,none,PASS,规划层面无同意图冲突\n低价机场,1元jichang.cc,jichangproxy.cc,GUARDRAIL,本站不抢占低价预算主意图\nClash安装教程,clashtizi.sbs,jichangproxy.cc,GUARDRAIL,本站客户端内容聚焦订阅管理与兼容性\n品牌横向评测,tiziyouxuan.homes,jichangproxy.cc,GUARDRAIL,本站聚焦规则核验与生命周期研究\n',
  'utf8'
)
console.log('Intent & keyword ownership reports generated.')
