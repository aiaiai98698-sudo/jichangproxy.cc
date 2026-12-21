---
title: "Shadowrocket（小火箭）深度档案：正版购买边界、订阅导入与安全提醒"
seoTitle: "Shadowrocket 小火箭官方入口、iOS 订阅导入与防共享 ID 风险指南"
description: "梳理 iOS/iPadOS 主流工具 Shadowrocket（App Store ID 932747118）的正规购买方式、严禁共享 Apple ID 锁机风险、基础配置与规则分流模式及与 Stash/QX 的选型边界。"
dateModified: "2026-12-21"
dataStatus: "user_supplied"
reviewStatus: "needs_review"
sourceRef: "SRC-04 客户端知识库 V2.0"
schemaType: "TechArticle"
wide: true
faq:
  - q: "买了 Shadowrocket 小火箭是不是就已经包含了机场节点和流量？"
    a: "绝对不是。Shadowrocket 是一次性付费的网络代理工具软件，不包含任何服务器节点或流量。你必须另行购买或拥有合法的节点订阅地址并导入后才能连接。"
  - q: "Shadowrocket 的官方 App Store 链接和 ID 是什么？"
    a: "核验的产品页 ID 为 932747118（apps.apple.com/us/app/shadowrocket/id932747118）。注意辨别商店里名称相似的山寨仿冒应用。"
  - q: "为了省钱借用陌生人的“共享 Apple ID”下载小火箭安全吗？"
    a: "极其危险。绝不能在系统设置（iCloud）登录他人账号，否则面临远程锁机勒索与私人相册/通讯录外泄风险。务必使用本人可控的正规账号购买。"
  - q: "小火箭里“配置”和“全局路由”怎么选才不会耗光流量？"
    a: "日常推荐把全局路由设为“配置（Config）”并配合维护良好的分流规则，确保国内 App、银行与视频直连；仅在排查单应用分流异常时才临时切到“代理”对照测试。"
---

# Shadowrocket（小火箭）：iOS 通用订阅导入与安全档案

<div class="jcp-answer-box">
  <div class="jcp-answer-box-title">定位结论</div>
  <p><strong>Shadowrocket（小火箭）</strong>（[App Store 官方产品页](https://apps.apple.com/us/app/shadowrocket/id932747118)）是 iOS / iPadOS 上协议跟进快、通用订阅兼容性极强的付费工具。请牢记两点：<strong>软件不含节点</strong>、<strong>严禁使用陌生共享 Apple ID 登录 iCloud</strong>。</p>
</div>

## 订阅维护与常见误区

- **导入更新**：复制机场提供的订阅 URL → 首页右上角 `+` → 类型选 `Subscribe` → 粘贴保存并开启适当更新间隔。
- **防泄漏原则**：不要在群聊里截含订阅 URL 的长图；不要把订阅丢到陌生在线规则转换站。
- **与 Stash / QX 对比**：只需稳定省心导入多协议选 Shadowrocket；习惯完整 Clash YAML 策略组选 [Stash](/clients/stash/)；需要复杂请求重写脚本再考察 [Quantumult X](/clients/quantumult-x/)。

## 常见问题与直接答案

### 买了 Shadowrocket 小火箭是不是就已经包含了机场节点和流量？

绝对不是。Shadowrocket 是一次性付费的网络代理工具软件，不包含任何服务器节点或流量。你必须另行购买或拥有合法的节点订阅地址并导入后才能连接。

### Shadowrocket 的官方 App Store 链接和 ID 是什么？

核验的产品页 ID 为 932747118（apps.apple.com/us/app/shadowrocket/id932747118）。注意辨别商店里名称相似的山寨仿冒应用。

### 为了省钱借用陌生人的“共享 Apple ID”下载小火箭安全吗？

极其危险。绝不能在系统设置（iCloud）登录他人账号，否则面临远程锁机勒索与私人相册/通讯录外泄风险。务必使用本人可控的正规账号购买。

### 小火箭里“配置”和“全局路由”怎么选才不会耗光流量？

日常推荐把全局路由设为“配置（Config）”并配合维护良好的分流规则，确保国内 App、银行与视频直连；仅在排查单应用分流异常时才临时切到“代理”对照测试。

<div class="jcp-next-links">
  <a href="/clients/stash/" class="jcp-next-card"><small>同类对比</small>Stash Clash 风格档案</a>
  <a href="/clients/ios/" class="jcp-next-card"><small>平台索引</small>iOS / iPadOS 客户端专题</a>
  <a href="/risk/" class="jcp-next-card"><small>安全底线</small>风险与防骗核查手册</a>
  <a href="/clients/" class="jcp-next-card"><small>返回</small>全部 28 份客户端档案</a>
</div>
