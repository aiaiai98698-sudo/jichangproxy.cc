---
title: "路由器 / OpenWrt 代理客户端索引（5款）：选型、配置与排障"
seoTitle: "OpenWrt / ImmortalWrt 路由器代理插件大全：OpenClash、PassWall2、Nikki 与 HomeProxy"
description: "路由器端覆盖 OpenClash、PassWall2、Nikki 与 HomeProxy 四大透明代理插件（另注 v2rayA 亦支持部分网关）。路由端没有任何“零门槛一键省心”，在刷机或装插件前必须逐一核对固件分支（OpenWrt vs ..."
dateModified: "2026-12-21"
dataStatus: "user_supplied"
reviewStatus: "needs_review"
sourceRef: "SRC-04 客户端知识库 V2.0"
schemaType: "CollectionPage"
wide: true
faq:
  - q: "OpenWrt 上装 Nikki 为什么报错或无法启动？"
    a: "依据 SRC-04 核验的官方 README 前置条件，Nikki 明确要求 OpenWrt 不低于 24.10、Linux 内核不低于 5.13 且基于 firewall4（nftables）。旧版固件强装必然失败。"
  - q: "HomeProxy 可以装在任意官方 OpenWrt 或老旧 MIPS 路由器上吗？"
    a: "不能默认适配。HomeProxy 官方定位为 ImmortalWrt 环境并明确 ARM64 / AMD64 架构，安装前务必先核对固件分支与 CPU 架构。"
  - q: "可以在同一台软路由里同时启用 OpenClash 和 PassWall2 吗？"
    a: "绝对不要。两个透明代理插件同时接管 dnsmasq 53 端口与防火墙转发规则会直接造成 DNS 死循环和全屋断网。"
  - q: "路由器透明代理为什么一定要先备份原厂配置？"
    a: "因为改错网关、DHCP、DNS 或防火墙规则后可能连路由器管理后台都登不上去。提前备份配置并掌握主路由直连回退路径是底线。"
  - q: "新手家庭应该选主路由透明代理还是旁路由方案？"
    a: "优先旁路由（或者直接各设备安装客户端）。旁路由出故障时，只需把对应设备网关改回主路由即可秒恢复全家正常上网。"
  - q: "路由器安装 OpenClash 前为什么要特别看可用闪存（overlay）空间？"
    a: "因为插件本身、代理核心与 GeoIP / GeoSite 规则库体积合计可达数十 MB 以上，闪存仅 16MB/32MB 的老旧硬路由极易撑爆导致配置丢失或变砖。"
  - q: "路由器端怎么避免游戏机和国内电视软件把流量全部走掉？"
    a: "务必开启大陆 IP / 域名绕过直连规则，并善用访问控制（ACL）仅对确实需要的海外目标设备启用透明代理。"
  - q: "如果我的机场只提供专属客户端登录、不给订阅链接，能刷进 OpenClash 吗？"
    a: "不能。OpenClash、Nikki、PassWall2 与 HomeProxy 均需要标准的第三方通用订阅（YAML/JSON/节点 URI）。下单前务必先核实订阅导出政策。"
  - q: "路由器突然全屋断网，30 秒内怎么应急恢复？"
    a: "立即把主路由 DHCP 分配的默认网关与 DNS 恢复为主路由自身，让受影响设备重连 Wi-Fi（或先用手机 5G 流量应急登录后台排查）。"
  - q: "路由器上可以跑批量测速功能吗？"
    a: "强烈不建议在路由端频繁开启全量下载测速，不仅严重消耗套餐流量、占满路由器弱 CPU，还可能造成全家视频/会议同时卡顿。"
---

# 路由器 / OpenWrt 代理客户端索引（5 款）

<div class="jcp-answer-box">
  <div class="jcp-answer-box-title">平台核心提示</div>
  <p>路由器端覆盖 OpenClash、PassWall2、Nikki 与 HomeProxy 四大透明代理插件（另注 v2rayA 亦支持部分网关）。路由端没有任何“零门槛一键省心”，在刷机或装插件前必须逐一核对固件分支（OpenWrt vs ImmortalWrt）、内核版本、防火墙框架（iptables vs firewall4）、CPU 架构与闪存剩余空间。</p>
</div>

## 一、路由器 / OpenWrt 平台全部已收录客户端（5 款）

| 客户端 | 资料平台范围 | 研究方向 | 官方入口 | 详情 |
| --- | --- | --- | --- | --- |
| **v2rayA** | Linux、部分路由与网关（原资料）；项目亦列Windows、macOS | Web管理、Linux主机及透明代理 | [项目页](https://github.com/v2rayA/v2rayA) | [查看档案](/clients/v2raya/) |
| **OpenClash** | OpenWrt | 路由器规则代理与依赖核查 | [项目页](https://github.com/vernesong/OpenClash) | [查看档案](/clients/openclash/) |
| **PassWall2、luci-app-passwall2** | OpenWrt | LuCI、多核心及访问控制 | [项目页](https://github.com/Openwrt-Passwall/openwrt-passwall2) | [查看档案](/clients/passwall2/) |
| **Nikki、luci-app-nikki** | OpenWrt | Mihomo透明代理与固件前置条件 | [项目页](https://github.com/nikkinikki-org/OpenWrt-nikki) | [查看档案](/clients/nikki/) |
| **HomeProxy** | OpenWrt/ImmortalWrt环境（具体固件需核实） | sing-box路由代理、固件与架构 | [项目页](https://github.com/immortalwrt/homeproxy) | [查看档案](/clients/homeproxy/) |

## 二、路由器 / OpenWrt 场景选型分工表

| 使用需求 | 代表客户端候选 | 适用条件 | 关键提醒 |
| --- | --- | --- | --- |
| OpenClash | OpenWrt（通用） | Mihomo / Clash YAML | 生态与教程最丰富，但依赖包体积相对较大，需预留充足闪存 |
| PassWall2 | OpenWrt（通用） | 多核心（Xray / sing-box 等） | LuCI 访问控制直观，适合按局域网设备精细分流 |
| Nikki（`luci-app-nikki`） | **OpenWrt ≥ 24.10** | Mihomo 透明代理 | 明确要求 **Linux 内核 ≥ 5.13 + `firewall4`**，老固件禁用 |
| HomeProxy | **ImmortalWrt** | sing-box 原生 | 明确限定 **ARM64 / AMD64** 架构，老旧 MIPS 勿强装 |

## 三、路由器 / OpenWrt 高频故障与避坑速查

| 常见症状 / 风险 | 典型根因 | 安全处理动作 |
| --- | --- | --- |
| 多透明代理插件并存 | OpenClash + PassWall2 + Nikki 同时启用 | 争抢 `dnsmasq` 53 端口与防火墙链造成死循环，<strong>全屋瞬间断网</strong> |
| 老旧固件强装 Nikki | OpenWrt 21.02 / 22.03 或 `iptables` 环境安装失败 | 严格核对 ≥ 24.10、内核 ≥ 5.13 与 `firewall4` |
| 闪存爆满导致无法保存配置 | 小闪存硬路由硬塞 Mihomo/GeoIP 数据库 | 安装前先检查可用 overlay 空间，不达标请改用逐端客户端 |
| 机场本身不支持通用订阅 | 买了专属客户端机场才发现没有 YAML/JSON | <strong>下单前先书面确认支持第三方通用订阅导出</strong> |
| 无备份直接改主路由网关 | 一旦规则出错全家老人孩子与智能家居全断线 | 优先采用<strong>旁路由</strong>隔离方案，保留主路由一键切回直连 |

## 四、常见问题与直接答案

### OpenWrt 上装 Nikki 为什么报错或无法启动？

依据 SRC-04 核验的官方 README 前置条件，Nikki 明确要求 OpenWrt 不低于 24.10、Linux 内核不低于 5.13 且基于 firewall4（nftables）。旧版固件强装必然失败。

### HomeProxy 可以装在任意官方 OpenWrt 或老旧 MIPS 路由器上吗？

不能默认适配。HomeProxy 官方定位为 ImmortalWrt 环境并明确 ARM64 / AMD64 架构，安装前务必先核对固件分支与 CPU 架构。

### 可以在同一台软路由里同时启用 OpenClash 和 PassWall2 吗？

绝对不要。两个透明代理插件同时接管 dnsmasq 53 端口与防火墙转发规则会直接造成 DNS 死循环和全屋断网。

### 路由器透明代理为什么一定要先备份原厂配置？

因为改错网关、DHCP、DNS 或防火墙规则后可能连路由器管理后台都登不上去。提前备份配置并掌握主路由直连回退路径是底线。

### 新手家庭应该选主路由透明代理还是旁路由方案？

优先旁路由（或者直接各设备安装客户端）。旁路由出故障时，只需把对应设备网关改回主路由即可秒恢复全家正常上网。

### 路由器安装 OpenClash 前为什么要特别看可用闪存（overlay）空间？

因为插件本身、代理核心与 GeoIP / GeoSite 规则库体积合计可达数十 MB 以上，闪存仅 16MB/32MB 的老旧硬路由极易撑爆导致配置丢失或变砖。

### 路由器端怎么避免游戏机和国内电视软件把流量全部走掉？

务必开启大陆 IP / 域名绕过直连规则，并善用访问控制（ACL）仅对确实需要的海外目标设备启用透明代理。

### 如果我的机场只提供专属客户端登录、不给订阅链接，能刷进 OpenClash 吗？

不能。OpenClash、Nikki、PassWall2 与 HomeProxy 均需要标准的第三方通用订阅（YAML/JSON/节点 URI）。下单前务必先核实订阅导出政策。

### 路由器突然全屋断网，30 秒内怎么应急恢复？

立即把主路由 DHCP 分配的默认网关与 DNS 恢复为主路由自身，让受影响设备重连 Wi-Fi（或先用手机 5G 流量应急登录后台排查）。

### 路由器上可以跑批量测速功能吗？

强烈不建议在路由端频繁开启全量下载测速，不仅严重消耗套餐流量、占满路由器弱 CPU，还可能造成全家视频/会议同时卡顿。

<div class="jcp-next-links">
  <a href="/clients/" class="jcp-next-card"><small>客户端总库</small>查看全部 28 份客户端档案</a>
  <a href="/tools/client-matcher/" class="jcp-next-card"><small>交互工具</small>客户端兼容性筛选器</a>
  <a href="/troubleshooting/client/" class="jcp-next-card"><small>排障指南</small>客户端与系统代理异常排查</a>
  <a href="/guide/subscription/" class="jcp-next-card"><small>使用手册</small>订阅地址与更新安全指南</a>
</div>
