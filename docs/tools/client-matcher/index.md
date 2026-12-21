---
title: "客户端兼容性查询工具"
seoTitle: "代理客户端兼容性查询：28 份多平台客户端档案筛选"
description: "按 Windows、Android、iOS、macOS、Linux、OpenWrt 平台与内核关键词筛选 28 份已归档客户端资料与官方入口。"
dateModified: "2026-12-21"
dataStatus: "verified"
reviewStatus: "needs_review"
sourceRef: "SRC-04 客户端知识库 V2.0"
schemaType: "WebApplication"
wide: true
faq:
  - q: "软件支持某个平台或内核，是否意味着能使用所有机场套餐？"
    a: "不是。客户端本身只是网络配置与连接管理工具，最终能否正常导入和使用，必须同时核对四个维度：服务商是否允许第三方订阅、订阅链接格式是否匹配、节点协议与传输参数是否被当前内核支持，以及软件版本是否满足要求。"
  - q: "为什么同一份平台档案数量相加大于 28？"
    a: "因为许多客户端是跨平台的，会同时拥有多个 `platformSlugs` 标签。例如 Hiddify、Karing、Clash Mi 同时覆盖 windows、android、ios、macos、linux 五个标签，v2rayA 同时覆盖四大桌面/系统平台与 router。28 份档案按平台计数分别是 Windows 10、macOS 11、Linux 10、Android 8、iOS 11、OpenWrt/路由 5。"
  - q: "查询工具的关键词搜索会匹配哪些字段？"
    a: "在 `ClientMatcher.vue` 中，输入关键词时会忽略大小写并同时检索四个字段：客户端名称（`name`）、研究重点（`researchFocus`）、核心特征（`features`）以及平台原文（`platformsRaw`），然后与选中的平台芯片取逻辑交集。"
  - q: "搜索栏输入 Mihomo、sing-box 或 Xray 能筛选出全部兼容软件吗？"
    a: "只能筛选出档案文本中显式提及对应关键词的记录。部分客户端可能通过多核心或新版本补充支持某内核，如果原档案未写明对应词就不会被匹配。因此搜索结果应作为核查起点，实际支持能力以官方发布页与当前版本说明为准。"
  - q: "为什么必须核对官方入口而不要随便搜索下载镜像？"
    a: "代理客户端属于高权限网络工具，往往需要系统代理、VPN 接口或管理员权限。来历不明的第三方打包镜像可能存在篡改、广告植入或冒名风险。档案中如 NekoBox for Android 已特别记录原项目于 2026-11-21 归档、以及同名商店应用被第三方控制的警告，下载前务必核验发布者身份。"
  - q: "Clash Verge Rev 和 Clash Party 是同一款软件吗？"
    a: "不是同一款软件，而是不同维护团队的项目。但两者均围绕 Mihomo 内核与桌面规则代理生态。此外档案特别注明：Mihomo Party 已更名为 Clash Party，原项目文档仍保留旧名称作为别名；FlClash 原仓库路径跳转至 `concord-net/FlClash`。"
  - q: "开启系统代理与开启 TUN 模式有什么本质区别？"
    a: "系统代理依赖应用程序主动遵循操作系统的代理设置，部分命令行工具、游戏或桌面应用会绕过它；TUN 模式通过创建虚拟网卡接管更底层的网络流量，通常需要更高权限（如管理员或 Root），路由规则与 DNS 行为也取决于具体客户端与系统版本。"
  - q: "如果机场只提供自研客户端，还能用本表里的第三方客户端吗？"
    a: "取决于服务商条款与订阅接口。只有明确提供第三方订阅链接（且格式与客户端匹配）时，才能在 Clash Verge Rev、Shadowrocket、v2rayN 等工具中导入。如果套餐仅允许使用自研客户端，强行抓取或寻找非官方转换接口不仅可能违反条款，还会导致无法更新或账号异常。"
  - q: "iOS 平台列表里有 11 款档案，该怎么先缩小选择范围？"
    a: "可以先按生态与需求分成三组：需要 Clash 风格 YAML 规则与策略组的看 Stash 或 Clash Mi；看重多订阅、跨平台统一配置与 sing-box 生态的看 Karing、Hiddify 或 SFI（sing-box）；需要轻量规则管理、脚本重写或成熟 Apple 端生态的再对比 Shadowrocket、Quantumult X、Surge 5 与 Streisand，同时留意商店地区与付费授权条件。"
  - q: "更换新客户端或迁移到新设备前最重要的一步是什么？"
    a: "先备份现有配置文件与自定义规则，并保留原客户端的可用状态，不要直接覆盖或卸载。完成新客户端导入和基础连通验证后再停用旧端；涉及订阅链接复制时，注意不要把链接粘贴到公开群聊或不可信的在线订阅转换网站。"
---

# 客户端兼容性查询

<div class="jcp-answer-box">
  <div class="jcp-answer-box-title">兼容判断提示</div>
  <p>软件支持某个平台或内核，不代表所有机场套餐都一定提供兼容订阅。导入前仍需核对服务商是否允许第三方订阅以及对应协议格式。</p>
</div>

<ClientMatcher />

## 一、为什么“软件支持某协议”不等于“任意机场套餐都能用”

在排查“为什么订阅导不进去”或“导入后全部超时”时，最常见的误区是把**客户端能力**与**套餐权益**混为一谈。很多用户看到某款软件介绍里写着“支持 VLESS、Mihomo、sing-box、多协议”，就以为买完任何一家机场都能直接扫进去用。

实际上，一次成功的连接必须同时跨过 **五层兼容性闸门**，任意一层断开都会表现为“导入失败”或“连不上”：

| 层级 | 检查对象 | 决定因素 | 典型失败表现 | 核查位置 |
| --- | --- | --- | --- | --- |
| 第 1 层：平台与架构 | 操作系统与 CPU 架构 | Windows / macOS（Intel 或 Apple Silicon）/ Linux / Android / iOS / OpenWrt 固件与架构 | 安装包闪退、无法安装、商店提示地区不可用 | 客户端官方 Releases 或商店页 |
| 第 2 层：授权与第三方策略 | 机场服务商规则 | 是否开放第三方订阅、是否锁定自研客户端、是否限制单类 UA 拉取 | 后台找不到订阅链接、拉取返回空内容或提示不支持客户端 | 机场后台教程与服务条款 |
| 第 3 层：订阅与配置格式 | 配置文本语法 | Clash YAML（含 Mihomo 扩展字段）、sing-box JSON、SIP008、Base64 节点列表、自定义 URI | 导入时提示 YAML 解析错误、JSON 结构异常、未知字段 | 客户端报错日志与机场导出选项 |
| 第 4 层：内核与传输协议 | 核心实现与参数 | Xray、Mihomo、sing-box 对特定传输层、TLS、Reality、uTLS、Mux 的实现差异 | 订阅成功更新、节点列表可见，但全部节点延迟超时 | 客户端内核版本与节点协议详情 |
| 第 5 层：系统权限与网络接管 | OS 运行环境 | 系统代理 vs TUN 虚拟网卡、Android VPN 权限、macOS 系统扩展、OpenWrt 透明代理依赖 | 浏览器能通但命令行/游戏不通，或代理开启后本地 DNS 失效 | 客户端运行权限与路由设置 |

本页面工具读取的是 `src/data/generated/clients.json` 中的 **28 份已归档客户端资料**（来源为 SRC-04 客户端知识库 V2.0，证据状态标记为 `user_supplied` / 资料归档）。它的职责是帮你快速锁定候选平台与官方入口，而不是替服务商承诺兼容关系。

## 二、28 份客户端档案的全景结构与检索机制

为了避免重复踩坑，先看清楚工具的匹配规则与整个数据集的平台分布。

### 1. 工具检索逻辑（匹配 `ClientMatcher.vue`）

查询框在前端本地执行纯文本过滤，规则非常透明：

- **平台筛选芯片**：共 7 个按钮，分别是 `全部平台`（`all`）、`Windows`（`windows`）、`Android`（`android`）、`iOS / iPadOS`（`ios`）、`macOS`（`macos`）、`Linux`（`linux`）、`OpenWrt / 路由`（`router`）。只有客户端的 `platformSlugs` 数组包含所选值才会通过。
- **关键词匹配**：把输入内容去除首尾空格并转小写（`keyword.trim().toLowerCase()`），只要 `name`、`researchFocus`、`features` 或 `platformsRaw` 四个字段中有任意一个包含该子串，即视为命中。
- **组合关系**：平台标签与关键词之间是<strong>逻辑与（AND）</strong>关系。例如选择 `OpenWrt / 路由` 并输入 `Mihomo`，会精准筛选出资料中记录 Mihomo 透明代理特征的路由端档案。

### 2. 六大平台档案数量与代表生态

由于大量客户端支持多平台，28 份档案按 `platformSlugs` 统计共产生 55 个平台归属标签，分布如下：

| 平台标签 | 命中档案数 | 常见内核 / 生态主线 | 本站收录代表档案 |
| --- | --- | --- | --- |
| Windows | 10 | Mihomo、Xray、sing-box、Web 管理 | [Clash Verge Rev](/clients/clash-verge-rev/)、[v2rayN](/clients/v2rayn/)、[FlClash](/clients/flclash/)、Clash Nyanpasu、Clash Party、Hiddify、Karing、Clash Mi、v2rayA、sing-box for Desktop |
| macOS | 11 | Mihomo、Xray、sing-box、Apple 原生调试 | [Clash Verge Rev](/clients/clash-verge-rev/)、[v2rayN](/clients/v2rayn/)、[FlClash](/clients/flclash/)、Surge Mac、SFM（sing-box for macOS）、Clash Nyanpasu、Clash Party、Hiddify、Karing、Clash Mi、v2rayA |
| Linux | 10 | Mihomo、Xray、sing-box、透明代理/Web UI | [Clash Verge Rev](/clients/clash-verge-rev/)、[v2rayN](/clients/v2rayn/)、[FlClash](/clients/flclash/)、Clash Nyanpasu、Clash Party、Hiddify、Karing、Clash Mi、[v2rayA](/clients/v2raya/)、sing-box for Desktop |
| Android | 8 | Xray/v2fly、ClashMeta/Mihomo、sing-box | v2rayNG、Clash Meta for Android（CMFA）、[FlClash](/clients/flclash/)、Hiddify、Karing、Clash Mi、SFA（sing-box for Android）、[NekoBox for Android](/clients/nekobox-android/)（已归档警示） |
| iOS / iPadOS | 11 | Apple 生态规则代理、Clash YAML、sing-box | [Shadowrocket](/clients/shadowrocket/)、[Stash](/clients/stash/)、[Quantumult X](/clients/quantumult-x/)、[Surge 5](/clients/surge-ios/)、SFI（sing-box）、Streisand、Potatso、OneClick、Hiddify、Karing、Clash Mi |
| OpenWrt / 路由 | 5 | LuCI 插件、Mihomo、sing-box、透明代理 | [OpenClash](/clients/openclash/)、[PassWall2](/clients/passwall2/)、[Nikki](/clients/nikki/)、[HomeProxy](/clients/homeproxy/)、[v2rayA](/clients/v2raya/) |

## 三、按内核与配置格式理解差异（避开术语混淆）

搜索“Mihomo / sing-box / Xray”时，很多新手容易把<strong>图形界面外壳（GUI）</strong>和<strong>底层网络核心（Kernel）</strong>当成一回事。实际上，真正决定节点协议能不能握手、规则怎么分流的是内核，而客户端负责提供图形界面、订阅拉取、系统权限接管与配置生成。

### 1. Mihomo（原 ClashMeta）生态

代表档案包括 Clash Verge Rev、FlClash、Clash Nyanpasu、Clash Party、Clash Mi、Clash Meta for Android、Stash（Clash 风格规则兼容）以及路由端的 OpenClash 与 Nikki。

- **配置格式特征**：主要围绕 Clash YAML 配置文件，包含 `proxies`、`proxy-groups`、`rules` 等核心段以及覆写（Override）/脚本能力。
- **使用优势**：规则组与策略组可视化成熟，国内机场普遍提供直接兼容的 Clash/Mihomo 订阅格式。
- **容易踩坑的点**：旧版 Clash 原版内核语法与新版 Mihomo 存在差异；部分机场订阅若使用了旧格式参数，或反之客户端版本太旧不支持新协议字段（如某些 VLESS / Reality / Hysteria 参数），导入时会出现字段报错。

### 2. sing-box 生态

代表档案包括官方客户端家族 SFA（Android）、SFI（iOS）、SFM（macOS）、sing-box for Desktop（Windows / Linux），以及多生态/兼容客户端 Karing、Hiddify、v2rayN（可选核心）、HomeProxy、PassWall2。

- **配置格式特征**：原生采用结构化 JSON 配置，对路由规则、DNS 分流、Inbound/Outbound 抽象严格。
- **使用优势**：官方跨平台覆盖面广，内存与性能优化口碑突出，在多协议组合与新版路由规则上灵活性很高。
- **容易踩坑的点**：官方客户端强调原生配置格式，不能直接假定任意 Clash YAML 链接丢进去就能解析；如果是多平台混用，需核对服务商是否原生提供 sing-box 订阅，还是需要通过客户端内置兼容解析。

### 3. Xray / v2fly 与多核心生态

代表档案包括 v2rayN（桌面多核心）、v2rayNG（Android）、v2rayA（Web 管理与透明代理）、PassWall2（路由多核心）。

- **配置格式特征**：常见为 Base64 编码的节点 URI 列表或核心原生 JSON 配置。
- **使用优势**：对单一协议节点管理直观，切换核心版本灵活。
- **容易踩坑的点**：同一条节点切换不同核心后可能出现连接失败，原因在于各核心对传输层参数、TLS 指纹与超时选项的实现并不完全一致。

### 4. Apple 端专用规则客户端生态

代表档案包括 Shadowrocket（小火箭）、Quantumult X（圈 X）、Surge 5（iOS）、Surge Mac、Stash、Streisand、Potatso、OneClick。

- **独特前置条件**：iOS 端涉及 App Store 地区分发、付费买断或订阅授权条件（具体售价与版本策略以官方商店实时信息为准），不同软件对脚本、重写、DNS 分流与策略组的侧重差别很大。
- **协议核对提示**：例如 OneClick 档案中记录了 Shadowsocks、Trojan、VMess 等支持信息，使用前务必对照你购买套餐的实际协议（例如若套餐仅提供 VLESS 节点，则需先确认目标版本是否支持）。

## 四、官方入口核验与三大高危项目变更提示

代理客户端需要接触你的全部网络流量或系统代理配置，因此“从哪里下载”本身就是安全问题。使用本表点击 `官方项目 ↗` 时，请同时养成下面四条核验习惯：

1. **看发布者与组织路径，不看搜索广告位**：在 GitHub 或应用商店中，优先核对仓库所属组织名与官方域名，不要点击搜索引擎竞价结果里的“高速下载站”或“中文破解版”。
2. **区分“正式稳定版”与“预发布/测试版”**：日常使用优先选择 Releases 中标注为 Latest 的正式版本，避免盲目拉取刚推送几小时的预发布构建。
3. **关注更名、迁移与归档状态**：以下是本次档案整理中（2026-12-09 核对记录）已确认的三项重要变更警示：
   - **[FlClash](/clients/flclash/)**：原仓库地址 `chen08209/FlClash` 访问时跳转至 `concord-net/FlClash`，资料保留原地址仅供识别历史旧教程，下载时务必认准跳转后的当前官方仓库。
   - **Mihomo Party → Clash Party**：项目已更名为 `Clash Party`（`mihomo-party-org/clash-party`），旧名称仅作历史别名保留，搜索旧名时谨防冒名打包站。
   - **[NekoBox for Android](/clients/nekobox-android/)**：原项目已于 **2026-11-21** 归档停止维护，且原资料记录了“同名 Google Play 版本被第三方控制”的安全警告。新装机用户建议优先评估仍在活跃维护的 Android 候选（如 v2rayNG、FlClash、CMFA、SFA、Hiddify、Karing 或 Clash Mi）。
4. **注意“资料核对日期 ≠ 永久有效”**：档案中的 `checkNote` 记录的是 `2026-12-09` 的入口查阅状态；具体安装包签名、校验哈希、商店下架情况及付费授权条款，均应在安装前再次自行核验。

## 五、桌面、移动端与 OpenWrt 的选型启发式决策法

面对 28 份档案不需要每一款都装一遍。按你的主力使用场景，可以参考下面的工程化筛选路径（不含主观打分，仅列维度权衡）：

### 1. 桌面端（Windows / macOS / Linux）

- **看重规则订阅兼容性与日常省心**：优先从 Mihomo 生态的 [Clash Verge Rev](/clients/clash-verge-rev/)、[FlClash](/clients/flclash/)、Clash Party 或 Clash Nyanpasu 中挑一款。它们对 YAML 订阅、系统代理开关和 TUN 模式支持直观。
- **看重多核心切换与单节点精细管理**：优先查看 [v2rayN](/clients/v2rayn/)；若同时有 Linux 无桌面环境或局域网共享代理需求，可以对照 [v2rayA](/clients/v2raya/)。
- **希望电脑和手机用同一套交互逻辑**：优先看覆盖桌面与移动全平台的 [Karing](/clients/karing/)、[Hiddify](/clients/hiddify/)、FlClash 或 Clash Mi。
- **macOS 上有深度抓包、网络诊断或规则调试需求**：可将 Surge Mac 与原生 SFM 纳入评估，但需先核实 Surge Mac 的商业授权成本与版本迁移规则。

### 2. 移动端（Android / iOS）

- **Android 端**：优先避开已归档的 NekoBox for Android。习惯节点 URI 列表的看 v2rayNG；习惯 Clash 规则策略组的看 CMFA、FlClash 或 Clash Mi；偏好 sing-box 生态的看 SFA、Karing 或 Hiddify。导入后记得检查系统电池优化与 VPN 常驻权限，避免息屏断连。
- **iOS / iPadOS 端**：先确认是否拥有相应地区 App Store 账号与购买意愿。需要直接导入 Clash YAML 且熟悉策略组的用户常在 Stash 与 Clash Mi 间权衡；需要多协议轻量接入的可看 Shadowrocket、Streisand 或 Karing/Hiddify；有重写与脚本需求的用户再进一步对比 Quantumult X 与 Surge 5。

### 3. OpenWrt / 路由器端

路由器透明代理的试错成本远高于个人电脑——一旦配置冲突，影响的是全屋设备断网。安装前必须确认 **四项前置条件**：

1. **路由器 CPU 架构与可用闪存/内存空间**：`x86_64`、`aarch64`、`mips` 等不同架构对应的包完全不同，小闪存硬路由极易因空间不足导致安装中断。
2. **固件分支与依赖包匹配**：例如 [HomeProxy](/clients/homeproxy/) 深度关联 ImmortalWrt 与 sing-box 体系，[Nikki](/clients/nikki/) 基于 Mihomo 且依赖特定固件前置条件，[OpenClash](/clients/openclash/) 与 [PassWall2](/clients/passwall2/) 也各有内核与依赖包要求。
3. **防火墙后端差异（fw3 iptables vs fw4 nftables）**：老版本 OpenWrt 与新版 22.03+/23.05+ 的防火墙机制不同，装错兼容版本会直接造成透明代理不转发流量或本地局域网失联。
4. **先在单机验证订阅，再上路由**：绝不要把从未在电脑/手机上验证通过的新订阅直接灌进路由器。

## 六、品牌套餐兼容性与客户端迁移检查清单

以本站归档的主推品牌 [光速云](/brands/guangsuyun/) 资料为例：其资料列明提供“自研客户端”，同时也列明支持 `Clash（第三方订阅）` 与 `Shadowrocket（第三方订阅）`，且协议标注为 `VLESS`。这恰好说明了一套完整的核查示范：

- 如果你选的是“光速云 + Clash Verge Rev”，要核实：订阅格式是否含 Mihomo 兼容字段？当前客户端内核版本是否支持 VLESS？是否需要开系统代理还是 TUN？
- 如果你换到另一个未列出第三方订阅的品牌，在未看到“支持第三方订阅”书面说明之前，**不应假定**它能放进 Shadowrocket 或 OpenClash。

当你决定从旧客户端迁移到新客户端（例如从已归档的 NekoBox 迁移到 SFA/v2rayNG，或从旧版 Clash 迁移到 Clash Verge Rev）时，请严格执行以下 7 步迁移清单：

1. **导出并离线备份**：先在旧客户端导出原始订阅链接清单、自建分流规则、本地覆写脚本与 DNS 设置，存放在本地安全位置（切勿上传公开云盘或发到群聊）。
2. **记录当前基线状态**：记下旧客户端在哪些节点、哪种代理模式（系统代理/TUN/全局/规则）下能正常访问目标站点，作为新端对比参照。
3. **关闭旧客户端的系统代理/TUN 后再启动新端**：同时运行两个代理客户端争夺系统代理或虚拟网卡端口，是最常见的人为故障源。
4. **逐项导入而非一次性搬空**：先导入一条已确认有效的订阅并拉取节点列表，确认无报错、节点数与旧端接近。
5. **先做基础连通与 DNS 检查**：测试常见网页直连与代理分流是否正常，检查时间同步与 DNS 解析是否出现异常回环。
6. **观察期并行保留 3 至 7 天**：确认晚高峰、休眠唤醒、Wi-Fi/蜂窝切换都没有异常后，再考虑卸载旧客户端。
7. **若遇失败，用脱敏方式排查**：不要截图完整订阅地址求助，使用 [脱敏问题反馈清单生成器](/tools/feedback-checklist/) 和 [故障诊断工具](/tools/diagnosis/) 按步骤定位。

## 七、常见问题与直接答案

### 软件支持某个平台或内核，是否意味着能使用所有机场套餐？

不是。客户端本身只是网络配置与连接管理工具，最终能否正常导入和使用，必须同时核对四个维度：服务商是否允许第三方订阅、订阅链接格式是否匹配、节点协议与传输参数是否被当前内核支持，以及软件版本是否满足要求。

### 为什么同一份平台档案数量相加大于 28？

因为许多客户端是跨平台的，会同时拥有多个 `platformSlugs` 标签。例如 Hiddify、Karing、Clash Mi 同时覆盖 windows、android、ios、macos、linux 五个标签，v2rayA 同时覆盖四大桌面/系统平台与 router。28 份档案按平台计数分别是 Windows 10、macOS 11、Linux 10、Android 8、iOS 11、OpenWrt/路由 5。

### 查询工具的关键词搜索会匹配哪些字段？

在 `ClientMatcher.vue` 中，输入关键词时会忽略大小写并同时检索四个字段：客户端名称（`name`）、研究重点（`researchFocus`）、核心特征（`features`）以及平台原文（`platformsRaw`），然后与选中的平台芯片取逻辑交集。

### 搜索栏输入 Mihomo、sing-box 或 Xray 能筛选出全部兼容软件吗？

只能筛选出档案文本中显式提及对应关键词的记录。部分客户端可能通过多核心或新版本补充支持某内核，如果原档案未写明对应词就不会被匹配。因此搜索结果应作为核查起点，实际支持能力以官方发布页与当前版本说明为准。

### 为什么必须核对官方入口而不要随便搜索下载镜像？

代理客户端属于高权限网络工具，往往需要系统代理、VPN 接口或管理员权限。来历不明的第三方打包镜像可能存在篡改、广告植入或冒名风险。档案中如 NekoBox for Android 已特别记录原项目于 2026-11-21 归档、以及同名商店应用被第三方控制的警告，下载前务必核验发布者身份。

### Clash Verge Rev 和 Clash Party 是同一款软件吗？

不是同一款软件，而是不同维护团队的项目。但两者均围绕 Mihomo 内核与桌面规则代理生态。此外档案特别注明：Mihomo Party 已更名为 Clash Party，原项目文档仍保留旧名称作为别名；FlClash 原仓库路径跳转至 `concord-net/FlClash`。

### 开启系统代理与开启 TUN 模式有什么本质区别？

系统代理依赖应用程序主动遵循操作系统的代理设置，部分命令行工具、游戏或桌面应用会绕过它；TUN 模式通过创建虚拟网卡接管更底层的网络流量，通常需要更高权限（如管理员或 Root），路由规则与 DNS 行为也取决于具体客户端与系统版本。

### 如果机场只提供自研客户端，还能用本表里的第三方客户端吗？

取决于服务商条款与订阅接口。只有明确提供第三方订阅链接（且格式与客户端匹配）时，才能在 Clash Verge Rev、Shadowrocket、v2rayN 等工具中导入。如果套餐仅允许使用自研客户端，强行抓取或寻找非官方转换接口不仅可能违反条款，还会导致无法更新或账号异常。

### iOS 平台列表里有 11 款档案，该怎么先缩小选择范围？

可以先按生态与需求分成三组：需要 Clash 风格 YAML 规则与策略组的看 Stash 或 Clash Mi；看重多订阅、跨平台统一配置与 sing-box 生态的看 Karing、Hiddify 或 SFI（sing-box）；需要轻量规则管理、脚本重写或成熟 Apple 端生态的再对比 Shadowrocket、Quantumult X、Surge 5 与 Streisand，同时留意商店地区与付费授权条件。

### 更换新客户端或迁移到新设备前最重要的一步是什么？

先备份现有配置文件与自定义规则，并保留原客户端的可用状态，不要直接覆盖或卸载。完成新客户端导入和基础连通验证后再停用旧端；涉及订阅链接复制时，注意不要把链接粘贴到公开群聊或不可信的在线订阅转换网站。

<div class="jcp-next-links">
  <a href="/clients/" class="jcp-next-card"><small>完整索引</small>28 份客户端档案大全</a>
  <a href="/troubleshooting/subscription/update-failed/" class="jcp-next-card"><small>故障排查</small>订阅更新失败怎么查</a>
  <a href="/knowledge/protocols/" class="jcp-next-card"><small>基础知识</small>常见代理协议说明</a>
  <a href="/tools/feedback-checklist/" class="jcp-next-card"><small>安全求助</small>脱敏问题反馈清单</a>
</div>
