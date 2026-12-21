---
title: "macOS 代理客户端索引（11款）：选型、配置与排障"
seoTitle: "macOS 机场代理客户端大全：Apple Silicon / Intel 架构与授权隔离"
description: "macOS 端收录了 Clash Verge Rev、v2rayN、FlClash、Clash Nyanpasu、Hiddify、Karing、Clash Mi、Surge Mac、SFM（sing-box for macOS）等 11 份..."
dateModified: "2026-12-21"
dataStatus: "user_supplied"
reviewStatus: "needs_review"
sourceRef: "SRC-04 客户端知识库 V2.0"
schemaType: "CollectionPage"
wide: true
faq:
  - q: "M1 / M2 / M3 / M4 芯片的 Mac 下载客户端应该选哪个架构包？"
    a: "一律优先选择标注 arm64 或 aarch64（Apple Silicon）的原生版本；Intel 老款 Mac 则选择 x64 / amd64 / x86_64。"
  - q: "macOS 打开开源代理软件时提示“无法验证开发者 / 已损坏”怎么办？"
    a: "这是未购买苹果开发者公证签名的常见 Gatekeeper 拦截。首先必须确认文件确实下载自官方 GitHub Releases，核验无误后再按官方 README 指引在“系统设置 → 隐私与安全性”中放行。"
  - q: "Surge Mac 可以在 Mac App Store 里直接搜索购买吗？"
    a: "不能。根据官方购买 FAQ 记录，Surge Mac 并非通过 Mac App Store 分发，而是由官方独立渠道发布与授权。切勿在商店下载名称近似的仿冒软件。"
  - q: "macOS 关闭客户端后国内网页全部打不开怎么 10 秒恢复？"
    a: "打开“系统设置 → 网络 → 对应 Wi-Fi/网线 → 详细信息 → 代理”，关闭网页代理（HTTP）、安全网页代理（HTTPS）与 SOCKS 代理开关即可恢复。"
  - q: "macOS 终端（Terminal / iTerm2）里 git、brew、curl 没走代理怎么办？"
    a: "macOS 的系统代理开关默认不被多数命令行工具读取。你可以在终端按需临时设置 HTTP_PROXY / HTTPS_PROXY，或使用客户端“复制终端代理命令”功能。"
  - q: "macOS 上使用 FlClash 或 Clash Verge Rev 开启 TUN 模式需要注意什么？"
    a: "首次启用通常需要授权安装辅助服务（Helper）并输入管理员密码；如电脑同时装有企业 VPN、Parallels 虚拟机或 Docker Desktop，请确认已配置私有网段绕过。"
  - q: "macOS 上 Karing 和 Clash Mi 是不是同一个软件？"
    a: "不是。两者虽同属 KaringX 组织，但是两个独立软件实体：Karing 围绕 sing-box 与多订阅管理，Clash Mi 围绕跨平台 Mihomo 与 YAML 配置。"
  - q: "Mac 休眠唤醒后节点全部超时，需要重装客户端吗？"
    a: "通常不需要。休眠期间 Wi-Fi 重连、时钟短暂偏移或旧 TCP 连接失效很常见，重启代理开关或点击一次重连/更新订阅即可恢复。"
  - q: "为什么开了代理后 macOS 隔空投送（AirDrop）或局域网共享变慢？"
    a: "开启全局或未排除局域网网段时，部分本地 mDNS/局域网发现可能受干扰。请确保客户端配置已绕过私有网段和 *.local 域名。"
  - q: "iOS 版 Stash / Shadowrocket 能在 Apple Silicon Mac 上直接运行吗？"
    a: "能否在 Mac 上运行取决于开发者是否在 App Store 开放 Mac 兼容性以及订阅/授权规则，不能默认所有 iOS 应用都在 macOS 保持完整系统代理与 TUN 功能。"
---

# macOS 代理客户端索引（11 款）

<div class="jcp-answer-box">
  <div class="jcp-answer-box-title">平台核心提示</div>
  <p>macOS 端收录了 Clash Verge Rev、v2rayN、FlClash、Clash Nyanpasu、Hiddify、Karing、Clash Mi、Surge Mac、SFM（sing-box for macOS）等 11 份跨平台或原生档案。本页重点梳理 M 系列（arm64）与 Intel（x64）安装包区分、Gatekeeper 未公证拦截、Surge Mac 非商店分发与系统扩展冲突。</p>
</div>

## 一、macOS 平台全部已收录客户端（11 款）

| 客户端 | 资料平台范围 | 研究方向 | 官方入口 | 详情 |
| --- | --- | --- | --- | --- |
| **Clash Verge Rev** | Windows、macOS、Linux | Mihomo、Clash YAML、系统代理与TUN | [项目页](https://github.com/clash-verge-rev/clash-verge-rev) | [查看档案](/clients/clash-verge-rev/) |
| **v2rayN** | Windows、macOS、Linux | 多核心、节点管理与配置格式 | [项目页](https://github.com/2dust/v2rayN) | [查看档案](/clients/v2rayn/) |
| **FlClash** | Windows、Android、macOS、Linux | 跨平台规则管理与Clash配置 | [项目页](https://github.com/concord-net/FlClash) | [查看档案](/clients/flclash/) |
| **Clash Nyanpasu** | Windows、macOS、Linux | 桌面配置增强、内核与迁移 | [项目页](https://github.com/LibNyanpasu/clash-nyanpasu) | [查看档案](/clients/clash-nyanpasu/) |
| **Hiddify、Hiddify App** | Windows、Android、iOS/iPadOS、macOS、Linux | 跨平台多协议及配置导入 | [项目页](https://github.com/hiddify/hiddify-app) | [查看档案](/clients/hiddify/) |
| **Karing** | Windows、Android、iOS/iPadOS、macOS、Linux | 多订阅、路由规则与sing-box生态 | [项目页](https://github.com/KaringX/karing) | [查看档案](/clients/karing/) |
| **Clash Mi** | Windows、Android、iOS/iPadOS、macOS、Linux | 跨平台Mihomo与YAML配置 | [项目页](https://github.com/KaringX/clashmi) | [查看档案](/clients/clash-mi/) |
| **Mihomo Party、Clash Party** | Windows（原资料）；macOS、Linux安装包需按发行版核对 | 项目更名、配置迁移及覆写 | [项目页](https://github.com/mihomo-party-org/clash-party) | [查看档案](/clients/clash-party/) |
| **Surge Mac** | macOS | 桌面网络调试、授权及版本迁移 | [项目页](https://nssurge.com/support/mac/release-notes/) | [查看档案](/clients/surge-mac/) |
| **SFM、sing-box for macOS** | macOS | Apple原生配置与独立安装包 | [项目页](https://sing-box.sagernet.org/clients/apple/) | [查看档案](/clients/sing-box-macos/) |
| **v2rayA** | Linux、部分路由与网关（原资料）；项目亦列Windows、macOS | Web管理、Linux主机及透明代理 | [项目页](https://github.com/v2rayA/v2rayA) | [查看档案](/clients/v2raya/) |

## 二、macOS 场景选型分工表

| 使用需求 | 代表客户端候选 | 适用条件 | 关键提醒 |
| --- | --- | --- | --- |
| 通用 YAML / 现代桌面体验 | Clash Verge Rev、FlClash、Clash Mi、Clash Party（核对发行版） | 服务商提供 Clash/Mihomo YAML 订阅 | 注意区分 `aarch64/arm64`（M1–M4）与 `x64`（Intel） |
| Apple 原生调试 / 专业网络工具 | Surge Mac、SFM（sing-box for macOS） | 需要强大抓包诊断、网关或原生 sing-box 生态 | **Surge Mac 非 Mac App Store 分发**，独立官网授权 |
| 多核心 / 跨平台统一 | v2rayN、Clash Nyanpasu、Karing、Hiddify | 需要多协议/多核心自由切换或与 Windows 保持一致 | macOS 版 v2rayN 需按官方说明确认运行权限 |

## 三、macOS 高频故障与避坑速查

| 常见症状 / 风险 | 典型根因 | 安全处理动作 |
| --- | --- | --- |
| M 系列 Mac 装错 Intel 包 | 能通过 Rosetta 运行但耗电变高或 helper 报错 | Apple Silicon（M1/M2/M3/M4）一律优先下载 `arm64` / `aarch64` 原生安装包 |
| 提示“已损坏，无法打开” | 开源未签名公证应用触发 macOS Gatekeeper | <strong>先核对是否来自官方 GitHub Releases</strong>，确认无误后再按官方说明在“隐私与安全性”放行 |
| 误在 App Store 买 Surge Mac | 官方 FAQ 明确 Mac 版不走 Mac App Store | 只认官方发布渠道 `nssurge.com`，防止买错或遇到仿冒 |
| 增强模式与公司零信任冲突 | 多套 Network Extension / `utun` 抢夺默认 DNS | 用 `scutil --dns` 观察 DNS 顺序，办公时关闭冲突的一方 |
| 系统代理退出后残留 | 网页打不开提示代理拒绝连接 | 打开 macOS 系统设置 → 网络 → 当前 Wi-Fi/以太网 → 详细信息 → 代理，关闭 HTTP/HTTPS/SOCKS 代理 |

## 四、常见问题与直接答案

### M1 / M2 / M3 / M4 芯片的 Mac 下载客户端应该选哪个架构包？

一律优先选择标注 arm64 或 aarch64（Apple Silicon）的原生版本；Intel 老款 Mac 则选择 x64 / amd64 / x86_64。

### macOS 打开开源代理软件时提示“无法验证开发者 / 已损坏”怎么办？

这是未购买苹果开发者公证签名的常见 Gatekeeper 拦截。首先必须确认文件确实下载自官方 GitHub Releases，核验无误后再按官方 README 指引在“系统设置 → 隐私与安全性”中放行。

### Surge Mac 可以在 Mac App Store 里直接搜索购买吗？

不能。根据官方购买 FAQ 记录，Surge Mac 并非通过 Mac App Store 分发，而是由官方独立渠道发布与授权。切勿在商店下载名称近似的仿冒软件。

### macOS 关闭客户端后国内网页全部打不开怎么 10 秒恢复？

打开“系统设置 → 网络 → 对应 Wi-Fi/网线 → 详细信息 → 代理”，关闭网页代理（HTTP）、安全网页代理（HTTPS）与 SOCKS 代理开关即可恢复。

### macOS 终端（Terminal / iTerm2）里 git、brew、curl 没走代理怎么办？

macOS 的系统代理开关默认不被多数命令行工具读取。你可以在终端按需临时设置 HTTP_PROXY / HTTPS_PROXY，或使用客户端“复制终端代理命令”功能。

### macOS 上使用 FlClash 或 Clash Verge Rev 开启 TUN 模式需要注意什么？

首次启用通常需要授权安装辅助服务（Helper）并输入管理员密码；如电脑同时装有企业 VPN、Parallels 虚拟机或 Docker Desktop，请确认已配置私有网段绕过。

### macOS 上 Karing 和 Clash Mi 是不是同一个软件？

不是。两者虽同属 KaringX 组织，但是两个独立软件实体：Karing 围绕 sing-box 与多订阅管理，Clash Mi 围绕跨平台 Mihomo 与 YAML 配置。

### Mac 休眠唤醒后节点全部超时，需要重装客户端吗？

通常不需要。休眠期间 Wi-Fi 重连、时钟短暂偏移或旧 TCP 连接失效很常见，重启代理开关或点击一次重连/更新订阅即可恢复。

### 为什么开了代理后 macOS 隔空投送（AirDrop）或局域网共享变慢？

开启全局或未排除局域网网段时，部分本地 mDNS/局域网发现可能受干扰。请确保客户端配置已绕过私有网段和 *.local 域名。

### iOS 版 Stash / Shadowrocket 能在 Apple Silicon Mac 上直接运行吗？

能否在 Mac 上运行取决于开发者是否在 App Store 开放 Mac 兼容性以及订阅/授权规则，不能默认所有 iOS 应用都在 macOS 保持完整系统代理与 TUN 功能。

<div class="jcp-next-links">
  <a href="/clients/" class="jcp-next-card"><small>客户端总库</small>查看全部 28 份客户端档案</a>
  <a href="/tools/client-matcher/" class="jcp-next-card"><small>交互工具</small>客户端兼容性筛选器</a>
  <a href="/troubleshooting/client/" class="jcp-next-card"><small>排障指南</small>客户端与系统代理异常排查</a>
  <a href="/guide/subscription/" class="jcp-next-card"><small>使用手册</small>订阅地址与更新安全指南</a>
</div>
