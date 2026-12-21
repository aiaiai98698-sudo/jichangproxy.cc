---
title: "iOS / iPadOS 代理客户端索引（11款）：选型、配置与排障"
seoTitle: "iOS / iPadOS 机场代理客户端大全：小火箭、Stash、QX、Surge 与账号安全"
description: "Apple 移动平台拥有 Shadowrocket（小火箭）、Stash、Quantumult X（圈 X）、Surge 5、SFI（sing-box）、Streisand、Potatso、OneClick 及跨平台 Hiddify/Kar..."
dateModified: "2026-12-21"
dataStatus: "user_supplied"
reviewStatus: "needs_review"
sourceRef: "SRC-04 客户端知识库 V2.0"
schemaType: "CollectionPage"
wide: true
faq:
  - q: "购买了 Shadowrocket（小火箭）后，是不是马上就能翻墙？"
    a: "不能。Shadowrocket 只是本地代理客户端软件（不含任何节点和流量）。你必须另行导入合法的服务器配置或机场订阅 URL 才能建立连接。"
  - q: "可以使用网上免费的“共享 Apple ID”下载 iOS 代理客户端吗？"
    a: "绝对不建议。尤其是登录系统设置里的 iCloud 存在极高远程锁机与隐私泄露风险。务必使用本人可控的正规账号自行购买正版应用。"
  - q: "iOS 上 Shadowrocket、Stash 和 Quantumult X 怎么选？"
    a: "追求简单兼容性强选 Shadowrocket；习惯 Clash/Mihomo YAML 与策略组生态选 Stash 或 Clash Mi；有进阶规则重写与精细脚本需求再考虑 Quantumult X 或 Surge 5。"
  - q: "买了 iOS 的 Surge 5，是不是就免费拥有 Surge Mac 桌面版了？"
    a: "不能假定互通。官方明确 Surge Mac 并非通过 Mac App Store 分发，而是独立官网发布与授权，具体设备数与授权范围须逐项核对官网说明。"
  - q: "为什么 iOS 代理开着开着突然右上角 VPN 标志闪退消失？"
    a: "最常见原因是 NetworkExtension 触发了系统严格的内存限制（常见于加载了超大 GeoIP/规则集或复杂重写脚本），适当精简规则即可明显改善。"
  - q: "iOS 上的 Quantumult X / Stash 提示“安装并信任描述文件/根证书”安全吗？"
    a: "那通常仅用于 HTTPS 抓包、重写或去广告（MITM）。普通节点代理完全不需要安装根证书。除非你完全理解并信任规则来源，否则不要轻易信任根证书。"
  - q: "iPad 和 iPhone 买了同一个付费客户端，能不能共用一次购买？"
    a: "同一本人 Apple ID 在商店支持通用购买（Universal Purchase）的前提下通常可在本人名下多台 iOS/iPadOS 设备下载，具体仍以商店页面标注为准。"
  - q: "iOS 商店里搜索小火箭/Stash 时如何辨别仿冒山寨 App？"
    a: "核对准确的英文名称、开发者名字、用户评价历史与官方链接跳转（如本站各客户端档案中的官方商店/文档入口），切勿下载图标相似但名字多字的山寨软件。"
  - q: "iOS 上 SFI（sing-box）能直接粘贴机场的 Clash YAML 链接吗？"
    a: "不能直接通用。SFI 读取的是 sing-box 原生 JSON 格式；如果机场只提供 Clash YAML，请改用 Stash / Clash Mi / Shadowrocket 或 Karing。"
  - q: "为什么在 iOS 上开启“iCloud 专用代理（Private Relay）”后分流不正常？"
    a: "iCloud 专用代理会绕过或干扰部分本地代理与 DNS 规则，遇到部分苹果/网页流量异常时可临时关闭对照排查。"
---

# iOS / iPadOS 代理客户端索引（11 款）

<div class="jcp-answer-box">
  <div class="jcp-answer-box-title">平台核心提示</div>
  <p>Apple 移动平台拥有 Shadowrocket（小火箭）、Stash、Quantumult X（圈 X）、Surge 5、SFI（sing-box）、Streisand、Potatso、OneClick 及跨平台 Hiddify/Karing/Clash Mi。本页重点提醒非国区商店正规账号安全、严禁使用共享 Apple ID 锁机风险、以及各软件授权与格式差异。</p>
</div>

## 一、iOS / iPadOS 平台全部已收录客户端（11 款）

| 客户端 | 资料平台范围 | 研究方向 | 官方入口 | 详情 |
| --- | --- | --- | --- | --- |
| **Hiddify、Hiddify App** | Windows、Android、iOS/iPadOS、macOS、Linux | 跨平台多协议及配置导入 | [项目页](https://github.com/hiddify/hiddify-app) | [查看档案](/clients/hiddify/) |
| **Karing** | Windows、Android、iOS/iPadOS、macOS、Linux | 多订阅、路由规则与sing-box生态 | [项目页](https://github.com/KaringX/karing) | [查看档案](/clients/karing/) |
| **Clash Mi** | Windows、Android、iOS/iPadOS、macOS、Linux | 跨平台Mihomo与YAML配置 | [项目页](https://github.com/KaringX/clashmi) | [查看档案](/clients/clash-mi/) |
| **Shadowrocket、小火箭** | iOS/iPadOS（原资料）；其他Apple设备以商店为准 | Apple设备规则代理、订阅及购买条件 | [项目页](https://apps.apple.com/us/app/shadowrocket/id932747118) | [查看档案](/clients/shadowrocket/) |
| **Stash** | iOS/iPadOS（原资料）；Apple TV等以商店为准 | Clash风格规则、策略组与覆写 | [项目页](https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349) | [查看档案](/clients/stash/) |
| **Quantumult X、圈X、圈 X** | iOS/iPadOS（原资料）；其他Apple设备以商店为准 | 规则、请求重写、脚本与DNS | [项目页](https://apps.apple.com/us/app/quantumult-x/id1443988620) | [查看档案](/clients/quantumult-x/) |
| **Surge 5、Surge iOS** | iOS/iPadOS | 移动端网络诊断、规则与授权 | [项目页](https://apps.apple.com/us/app/surge-5/id1442620678) | [查看档案](/clients/surge-ios/) |
| **SFI、sing-box（SFI）** | iOS/iPadOS | Apple官方客户端、配置及分发状态 | [项目页](https://sing-box.sagernet.org/clients/apple/) | [查看档案](/clients/sing-box-ios/) |
| **Streisand** | iOS/iPadOS | 多协议节点及Apple端版本条件 | [项目页](https://apps.apple.com/us/app/streisand/id6450534064) | [查看档案](/clients/streisand/) |
| **Potatso** | iOS/iPadOS（原资料） | 协议兼容、产品变化及软件付费 | [项目页](https://apps.apple.com/us/app/potatso/id1239860606) | [查看档案](/clients/potatso/) |
| **OneClick** | iOS/iPadOS（原资料）；其他Apple设备以商店为准 | 轻量客户端与软件身份辨别 | [项目页](https://apps.apple.com/us/app/oneclick-safe-easy-fast/id1545555197) | [查看档案](/clients/oneclick/) |

## 二、iOS / iPadOS 场景选型分工表

| 使用需求 | 代表客户端候选 | 适用条件 | 关键提醒 |
| --- | --- | --- | --- |
| 入门与全能通用 | Shadowrocket（小火箭）、OneClick、Hiddify | 几乎所有机场都会兼容小火箭导入方式 | 付费软件需用本人正规非国区 Apple ID 购买 |
| Clash 规则生态延续 | Stash、Clash Mi、Karing | 习惯桌面 Clash 策略组与 YAML 覆写语法 | Stash 与桌面 Mihomo 个别专属字段仍有差异 |
| 脚本重写 / 高阶诊断 | Quantumult X、Surge 5、SFI | 需要请求重写、精细抓包或原生 sing-box JSON | Surge 5 iOS 授权不等于自动含 Surge Mac |

## 三、iOS / iPadOS 高频故障与避坑速查

| 常见症状 / 风险 | 典型根因 | 安全处理动作 |
| --- | --- | --- |
| 使用陌生共享 Apple ID | 在 iCloud 登录他人账号导致远程锁机勒索 | <strong>绝对严禁在系统设置 iCloud 登录他人账号</strong>；仅使用本人完全掌控的账号正版购买 |
| 以为买完小火箭自带节点 | 混淆了“空壳客户端”与“订阅服务” | 付费软件仅提供本地功能，必须另备合法配置或机场订阅 |
| 乱装 MITM 解密脚本 | 盲目信任来历不明的 CA 根证书 | 信任自签根证书等同于把 HTTPS 明文暴露给脚本源，只用看得懂来源的规则 |
| 忽视 Potatso 付费变化 | 照搬多年前“免费神器”旧教程 | SRC-04 核验显示 App Store 上 Potatso 已有月/年/一次性付费选项，以商店当前页面为准 |
| 低内存后台被杀 | 规则集过大导致 iOS NetworkExtension 超过内存上限被终止 | 精简臃肿的远程规则集，关闭非必要重写脚本 |

## 四、常见问题与直接答案

### 购买了 Shadowrocket（小火箭）后，是不是马上就能翻墙？

不能。Shadowrocket 只是本地代理客户端软件（不含任何节点和流量）。你必须另行导入合法的服务器配置或机场订阅 URL 才能建立连接。

### 可以使用网上免费的“共享 Apple ID”下载 iOS 代理客户端吗？

绝对不建议。尤其是登录系统设置里的 iCloud 存在极高远程锁机与隐私泄露风险。务必使用本人可控的正规账号自行购买正版应用。

### iOS 上 Shadowrocket、Stash 和 Quantumult X 怎么选？

追求简单兼容性强选 Shadowrocket；习惯 Clash/Mihomo YAML 与策略组生态选 Stash 或 Clash Mi；有进阶规则重写与精细脚本需求再考虑 Quantumult X 或 Surge 5。

### 买了 iOS 的 Surge 5，是不是就免费拥有 Surge Mac 桌面版了？

不能假定互通。官方明确 Surge Mac 并非通过 Mac App Store 分发，而是独立官网发布与授权，具体设备数与授权范围须逐项核对官网说明。

### 为什么 iOS 代理开着开着突然右上角 VPN 标志闪退消失？

最常见原因是 NetworkExtension 触发了系统严格的内存限制（常见于加载了超大 GeoIP/规则集或复杂重写脚本），适当精简规则即可明显改善。

### iOS 上的 Quantumult X / Stash 提示“安装并信任描述文件/根证书”安全吗？

那通常仅用于 HTTPS 抓包、重写或去广告（MITM）。普通节点代理完全不需要安装根证书。除非你完全理解并信任规则来源，否则不要轻易信任根证书。

### iPad 和 iPhone 买了同一个付费客户端，能不能共用一次购买？

同一本人 Apple ID 在商店支持通用购买（Universal Purchase）的前提下通常可在本人名下多台 iOS/iPadOS 设备下载，具体仍以商店页面标注为准。

### iOS 商店里搜索小火箭/Stash 时如何辨别仿冒山寨 App？

核对准确的英文名称、开发者名字、用户评价历史与官方链接跳转（如本站各客户端档案中的官方商店/文档入口），切勿下载图标相似但名字多字的山寨软件。

### iOS 上 SFI（sing-box）能直接粘贴机场的 Clash YAML 链接吗？

不能直接通用。SFI 读取的是 sing-box 原生 JSON 格式；如果机场只提供 Clash YAML，请改用 Stash / Clash Mi / Shadowrocket 或 Karing。

### 为什么在 iOS 上开启“iCloud 专用代理（Private Relay）”后分流不正常？

iCloud 专用代理会绕过或干扰部分本地代理与 DNS 规则，遇到部分苹果/网页流量异常时可临时关闭对照排查。

<div class="jcp-next-links">
  <a href="/clients/" class="jcp-next-card"><small>客户端总库</small>查看全部 28 份客户端档案</a>
  <a href="/tools/client-matcher/" class="jcp-next-card"><small>交互工具</small>客户端兼容性筛选器</a>
  <a href="/troubleshooting/client/" class="jcp-next-card"><small>排障指南</small>客户端与系统代理异常排查</a>
  <a href="/guide/subscription/" class="jcp-next-card"><small>使用手册</small>订阅地址与更新安全指南</a>
</div>
