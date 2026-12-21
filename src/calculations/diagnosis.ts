export interface DiagnosisAnswers {
  serviceActive: 'yes' | 'no' | 'unsure' | null
  quotaLeft: 'yes' | 'no' | 'unsure' | null
  subUpdated: 'yes' | 'no' | 'unsure' | null
  deviceScope: 'all' | 'single' | 'unsure' | null
  appScope: 'all' | 'single' | 'unsure' | null
  recentChange: 'yes' | 'no' | 'unsure' | null
}

export interface DiagnosisResult {
  category: string
  severity: 'info' | 'warning' | 'action'
  summary: string
  checks: string[]
  safeActions: string[]
  rollbackNote: string
  whenToContactVendor: string
  relatedLinks: { label: string; link: string }[]
}

export function evaluateDiagnosis(a: DiagnosisAnswers): DiagnosisResult {
  if (a.serviceActive === 'no') {
    return {
      category: '服务已到期',
      severity: 'action',
      summary: '首要原因是当前套餐已超过有效期，而非节点故障或客户端损坏。',
      checks: [
        '登录服务商后台确认精确到期时间与时区。',
        '确认是否存在未生效的续费订单或待支付账单。',
      ],
      safeActions: [
        '先决定是否继续续费同一套餐；续费前确认新周期的流量重置规则与价格。',
        '暂不打算续费时，可导出备份客户端本地分流规则，关闭系统代理以免影响正常上网。',
      ],
      rollbackNote: '若已误改代理设置，请在客户端关闭“系统代理”和“TUN模式”即可恢复直连。',
      whenToContactVendor: '如果已经完成付款且超过 15 分钟后台仍显示已过期，再联系客服提供脱敏订单号。',
      relatedLinks: [
        { label: '续费与有效期区别', link: '/guide/renewal/' },
        { label: '订阅日历', link: '/tools/subscription-calendar/' },
      ],
    }
  }

  if (a.quotaLeft === 'no') {
    return {
      category: '流量额度已用尽',
      severity: 'action',
      summary: '套餐尚未到期，但当前周期的可用流量已经耗尽，节点连接通常会被暂停或限速。',
      checks: [
        '对比客户端统计与服务后台统计，确认是否因高倍率节点造成扣费放大。',
        '检查当前套餐是按月重置、购买日重置，还是一次性总量包。',
      ],
      safeActions: [
        '若为周期套餐，记录下次确认的重置日期，评估是否等待重置或购买补充包。',
        '排查后台是否有大文件同步、视频自动播放或设备共享导致的异常消耗。',
      ],
      rollbackNote: '等待期间可关闭系统代理保持本地直连网络正常。',
      whenToContactVendor: '若后台用量异常暴增且与自身设备使用明显不符，联系服务商核查异常会话或重置订阅链接（勿把订阅地址发到公开渠道）。',
      relatedLinks: [
        { label: '没到期为什么不能用', link: '/troubleshooting/quota/active-but-unavailable/' },
        { label: '流量多久重置一次', link: '/guide/traffic/reset/' },
        { label: '本地流量账本', link: '/tools/traffic-ledger/' },
      ],
    }
  }

  if (a.subUpdated === 'no') {
    return {
      category: '订阅更新异常',
      severity: 'warning',
      summary: '客户端未能拉取最新节点配置，可能是本地配置过期、网络无法访问订阅域或订阅地址失效。',
      checks: [
        '先关闭代理开关，在当前本地网络下检查能否正常访问基础网页。',
        '确认客户端内填写的是否为完整订阅地址，有无多余空格或被截断。',
      ],
      safeActions: [
        '在客户端先备份当前配置，再尝试手动点击“更新订阅”。',
        '若提示超时或 SSL 错误，可尝试切换移动热点或查看后台是否更换了订阅域名。',
        '不要在第三方不明网站做“在线订阅转换”，以免泄露凭据。',
      ],
      rollbackNote: '若更新后节点列表变空，恢复更新前的本地备份配置文件即可。',
      whenToContactVendor: '多个网络环境下均提示 403/404 或返回空白内容时，联系服务商核实订阅链接状态。',
      relatedLinks: [
        { label: '订阅更新失败分类排查', link: '/troubleshooting/subscription/update-failed/' },
        { label: '订阅地址与更新机制', link: '/guide/subscription/' },
      ],
    }
  }

  if (a.deviceScope === 'single') {
    return {
      category: '单设备环境或客户端配置问题',
      severity: 'warning',
      summary: '其他设备正常而当前设备异常，说明服务商端大概率正常，优先排查本机客户端、系统时间、代理开关或防火墙。',
      checks: [
        '检查当前设备系统时间是否自动同步（误差超过 60–90 秒常导致认证失败）。',
        '核对客户端是否已开启系统代理或 TUN 模式，以及是否存在多个代理软件同时冲突。',
      ],
      safeActions: [
        '重启客户端并重新选择可用节点进行延迟测试。',
        '检查客户端版本与当前系统是否兼容，必要时核对官方仓库说明。',
      ],
      rollbackNote: '修改分流规则或 DNS 前先备份原配置，便于一键还原。',
      whenToContactVendor: '通常无需联系服务商，除非该设备单独触及套餐的同时在线设备数量限制。',
      relatedLinks: [
        { label: '客户端与系统代理异常', link: '/troubleshooting/client/' },
        { label: '多设备使用与限制', link: '/guide/devices/' },
      ],
    }
  }

  if (a.appScope === 'single') {
    return {
      category: '单个应用分流、DNS 或平台限制问题',
      severity: 'info',
      summary: '多数应用可用而单个应用失败，通常与分流规则（直连/代理）、DNS 解析、QUIC/IPv6 或目标平台自身限制有关。',
      checks: [
        '检查客户端连接日志，确认该应用域名被匹配到了“直连”“拒绝”还是特定节点组。',
        '留意该应用是否不遵循系统代理（如部分桌面命令行或特定游戏客户端）。',
      ],
      safeActions: [
        '对比浏览器无痕模式与客户端规则匹配情况。',
        '如涉及 AI 或流媒体平台，注意地区资格、账号状态和节点 IP 属性是独立条件，不代表全网故障。',
      ],
      rollbackNote: '尝试临时规则验证后恢复原有稳定分流配置，避免长期开启不必要的全局模式。',
      whenToContactVendor: '如确认所有请求均走代理但目标服务明确拒绝当前节点地区，可询问客服对应节点地区支持情况。',
      relatedLinks: [
        { label: 'DNS解析与部分应用失败', link: '/troubleshooting/dns/' },
        { label: 'AI与流媒体资料说明', link: '/research/availability/' },
      ],
    }
  }

  return {
    category: '综合网络波动或待进一步核实',
    severity: 'warning',
    summary: a.recentChange === 'yes'
      ? '最近刚变更客户端、网络或系统设置，优先回退最近一次改动再做对照。'
      : '目前信息不足以归因于服务商停运，建议先在直连与代理两种模式下分别记录延迟与连通性。',
    checks: [
      '确认本地宽带或移动网络本身是否正常（可访问常规测试站对照）。',
      '更换 2–3 个不同地区节点，观察是否为单节点维护或晚高峰波动。',
    ],
    safeActions: [
      '先做低风险对照：重启路由/切换 Wi-Fi 与蜂窝数据。',
      '用“问题反馈清单”整理脱敏后的设备、时间与错误现象，方便排查。',
    ],
    rollbackNote: '不要在未知原因时立即购买新服务或重装系统；保持配置备份完整。',
    whenToContactVendor: '若确认本地网络正常、服务有效且有额度、多设备多节点持续全部超时，再向服务商提交脱敏问题清单。',
    relatedLinks: [
      { label: '连接超时与延迟升高', link: '/troubleshooting/connection/' },
      { label: '生成脱敏反馈清单', link: '/tools/feedback-checklist/' },
    ],
  }
}
