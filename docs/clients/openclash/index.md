---
title: "OpenClash 深度档案：OpenWrt 依赖核查、防断网旁路由与插件互斥"
seoTitle: "OpenClash 官方入口、OpenWrt 闪存依赖、透明代理与防冲突指南"
description: "围绕 vernesong/OpenClash 整理 OpenWrt 安装前置依赖、闪存空间检查、与 PassWall2 / Nikki / HomeProxy 严禁并存原则、旁路由故障回退及家庭流量防漏策略。"
dateModified: "2026-12-21"
dataStatus: "user_supplied"
reviewStatus: "needs_review"
sourceRef: "SRC-04 客户端知识库 V2.0"
schemaType: "TechArticle"
wide: true
faq:
  - q: "安装 OpenClash 前最容易忽视的硬件前提是什么？"
    a: "可用闪存（overlay）空间与 CPU 架构。插件本体、Mihomo/Clash 核心及 GeoIP/GeoSite 数据库合计需要数十 MB 空间，16MB/32MB 小闪存老硬路由强装极易撑爆失控。"
  - q: "可以把 OpenClash 和 PassWall2 或 Nikki 同时开启吗？"
    a: "绝对不要。多个透明代理插件同时接管 dnsmasq 53 端口与防火墙链会引发死循环和全屋断网。切换前务必停用旧插件并清理残留。"
  - q: "为什么买了某些机场套餐却无法导入 OpenClash？"
    a: "因为 OpenClash 需要标准的第三方通用 Clash/Mihomo YAML 订阅链接。明确不提供订阅链接（如隐形人）或仅专属客户端登录的套餐无法直接使用。"
  - q: "OpenClash 配置出错导致全家断网怎么 30 秒恢复？"
    a: "若采用旁路由隔离方案，立刻把主路由 DHCP 网关/DNS 改回主路由本身即可恢复；若部署在主路由上，需先通过物理网线直连后台停用 OpenClash 并恢复防火墙/DNS。"
---

# OpenClash：OpenWrt 规则与透明代理档案

<div class="jcp-answer-box">
  <div class="jcp-answer-box-title">定位结论</div>
  <p><strong>OpenClash</strong>（官方入口：[GitHub 仓库](https://github.com/vernesong/OpenClash)）是 OpenWrt 生态中教程最丰富的 Clash / Mihomo 规则代理插件。在动手之前先守住三条红线：<strong>备份原厂配置</strong>、<strong>严禁与其他透明代理插件并存</strong>、<strong>先确认机场允许导出通用 YAML 订阅</strong>。</p>
</div>

## 与另外三款路由插件怎么分工

| 插件 | 固件前提 | 核心生态 | 一句话区分 |
| --- | --- | --- | --- |
| **OpenClash** | 通用 OpenWrt（核对 firewall 与依赖） | Mihomo / Clash | 生态与教程最丰富，依赖体积相对大 |
| [PassWall2](/clients/passwall2/) | 通用 OpenWrt | 多核心 | LuCI 访问控制与分设备管理直观 |
| [Nikki](/clients/nikki/) | **OpenWrt ≥ 24.10 / 内核 ≥ 5.13 / firewall4** | Mihomo | 现代 nftables 架构，老固件禁用 |
| [HomeProxy](/clients/homeproxy/) | **ImmortalWrt（ARM64 / AMD64）** | sing-box | 面向 ImmortalWrt 原生生态 |

## 常见问题与直接答案

### 安装 OpenClash 前最容易忽视的硬件前提是什么？

可用闪存（overlay）空间与 CPU 架构。插件本体、Mihomo/Clash 核心及 GeoIP/GeoSite 数据库合计需要数十 MB 空间，16MB/32MB 小闪存老硬路由强装极易撑爆失控。

### 可以把 OpenClash 和 PassWall2 或 Nikki 同时开启吗？

绝对不要。多个透明代理插件同时接管 dnsmasq 53 端口与防火墙链会引发死循环和全屋断网。切换前务必停用旧插件并清理残留。

### 为什么买了某些机场套餐却无法导入 OpenClash？

因为 OpenClash 需要标准的第三方通用 Clash/Mihomo YAML 订阅链接。明确不提供订阅链接（如隐形人）或仅专属客户端登录的套餐无法直接使用。

### OpenClash 配置出错导致全家断网怎么 30 秒恢复？

若采用旁路由隔离方案，立刻把主路由 DHCP 网关/DNS 改回主路由本身即可恢复；若部署在主路由上，需先通过物理网线直连后台停用 OpenClash 并恢复防火墙/DNS。

<div class="jcp-next-links">
  <a href="/clients/router/" class="jcp-next-card"><small>平台索引</small>路由器 / OpenWrt 专题</a>
  <a href="/scenarios/multi-device/" class="jcp-next-card"><small>家庭部署</small>家庭与多设备共用指南</a>
  <a href="/troubleshooting/client/" class="jcp-next-card"><small>排障指南</small>客户端与透明代理异常</a>
  <a href="/clients/" class="jcp-next-card"><small>返回</small>全部 28 份客户端档案</a>
</div>
