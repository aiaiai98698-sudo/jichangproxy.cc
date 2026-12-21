---
title: "机场代理客户端知识库（28份档案）"
seoTitle: "机场代理客户端大全：28份档案、三大内核解析、六平台选型与安全核验"
description: "从 50 条平台收录记录归并出 28 份独立客户端档案，完整保留 6 大平台入口与 28 客户端总表，深入拆解 GUI/内核/协议/订阅/服务商五层解耦、迁移归档预警、官方源核验、订阅备份与多客户端冲突排查。"
dateModified: "2026-12-21"
dataStatus: "user_supplied"
reviewStatus: "needs_review"
sourceRef: "SRC-04 客户端知识库 V2.0"
schemaType: "CollectionPage"
wide: true
faq:
  - q: "购买 Shadowrocket（小火箭）或 Surge 后，是不是就能直接连接海外网络了？"
    a: "不是。Shadowrocket、Stash、Quantumult X、Surge 等均属于本地代理客户端软件（GUI），不附送任何机场节点或跨境流量。如果没有已有的合法服务器配置或兼容的机场服务订阅，软件本身无法提供外网连接。"
  - q: "GUI 客户端、代理内核、传输协议和订阅格式分别是什么关系？"
    a: "可以按四层理解：GUI 负责界面、权限和规则管理；代理内核（如 Mihomo、Xray、sing-box）负责实际网络转发与加密解密；传输协议（如 VLESS、Shadowsocks、Trojan）是连接服务端的数据规则；订阅格式（YAML、JSON、URI）则是服务商下发配置的文件载体。"
  - q: "为什么同一条节点在 Clash Verge Rev 能用，换到 v2rayN 或 sing-box 却报错？"
    a: "不同内核对协议参数、TLS 字段、传输层扩展和配置解析器的实现并不完全等价。例如 Clash YAML、sing-box 原生 JSON 和节点 URI 互不通用，支持某一种规则语法也不代表能无损解析其他客户端的全部覆写字段。"
  - q: "NekoBox for Android 现在还适合作为 Android 首选客户端吗？"
    a: "不宜无条件作为首选推荐。依据 SRC-04 核验记录，原仓库 MatsuriDayo/NekoBoxForAndroid 已于 2026-11-21 归档，且原资料记录了同名 Google Play 版本被第三方控制的严重警告。新装用户应优先核验仍在积极维护的 v2rayNG、CMFA、FlClash、Hiddify 或 SFA。"
  - q: "Mihomo Party 是不是停更跑路了？为什么找不到旧名称的下载？"
    a: "不能仅凭旧名称判断停更。本次核验显示原项目已更名为 Clash Party 并在 mihomo-party-org/clash-party 持续发布。查找教程时须留意对应版本号，从旧版升级或迁移前务必先备份原始订阅、偏好设置与覆写脚本。"
  - q: "FlClash 的旧 GitHub 地址还能放心下载吗？"
    a: "原仓库 chen08209/FlClash 在 2026-12-09 访问时已跳转至 concord-net/FlClash。虽然历史教程常引用旧地址，但下载安装包前必须核对目标仓库发布页、开发者身份与文件签名，切勿轻信任何来历不明的网盘或同名镜像站。"
  - q: "购买了 Surge 5（iOS）授权，是不是自动获得 Surge Mac 授权？"
    a: "不能假定互通。官方 FAQ 明确 Surge Mac 并非通过 Mac App Store 分发，而是独立官网渠道发布与授权。购买跨平台 Apple 端付费工具前，务必逐一核对官网的设备数量上限与平台授权边界。"
  - q: "路由器上安装 Nikki 或 HomeProxy 失败，最常见的原因是什么？"
    a: "通常是固件前置条件不匹配。Nikki 官方 README 明确要求 OpenWrt 不低于 24.10、Linux 内核不低于 5.13 且基于 firewall4；HomeProxy 则定位 ImmortalWrt 环境并明确 ARM64/AMD64 架构。老旧固件或 MIPS 路由器强行安装极易失败或断网。"
  - q: "可以把含 token 的订阅链接粘贴到陌生在线“订阅转换网站”吗？"
    a: "强烈不建议。订阅链接本质上等同于你的节点访问凭证与流量扣费钥匙，粘贴到不受信任的在线转换站可能导致订阅泄露、流量被盗刷甚至账号被封禁。若确需格式转换，应优先选择客户端原生兼容的订阅格式或在本地受控环境处理。"
  - q: "电脑或路由器上可以同时开启两个代理客户端吗？"
    a: "通常会导致严重冲突。桌面端两个客户端同时开启会争夺系统代理和本地监听端口（如 7890/7897/10808）；Android 系统同一时间只允许一个 VPNService 应用接管流量；路由器上同时启用 OpenClash、PassWall2、Nikki 或 HomeProxy 极易引发 DNS 53 端口死循环与全屋断网。"
---

# 机场代理客户端知识库（28 份归并档案）

<div class="jcp-answer-box">
  <div class="jcp-answer-box-title">阅读边界</div>
  <p>客户端软件（GUI）、代理内核（Mihomo / Xray / sing-box）与机场节点服务属于不同实体。购买机场不必然包含付费客户端授权，安装客户端也不代表已经拥有网络服务。本页资料核验基准日期为 <code>2026-12-09</code>，实际下载安装包与授权条件请务必在官方渠道二次核实。</p>
</div>

快速按平台和内核筛选？使用 [客户端兼容性查询工具](/tools/client-matcher/)。

## 一、按平台专题进入

- [Windows 客户端](/clients/windows/) · [Android 客户端](/clients/android/) · [iOS / iPadOS 客户端](/clients/ios/) · [macOS 客户端](/clients/macos/) · [Linux 客户端](/clients/linux/) · [路由器 / OpenWrt](/clients/router/)

本知识库由 50 条原始平台收录记录去重归并而成，共形成 **28 份独立客户端档案**。下面先完整保留总表以便快速索引，随后深入拆解生态分层、选型矩阵、迁移归档预警、供应链安全核验、订阅备份与多客户端冲突排查。

## 二、全部 28 份客户端档案总表

| # | 客户端 | 支持平台（资料记录） | 独立研究方向 | 档案入口 |
| --- | --- | --- | --- | --- |
| 01 | **Clash Verge Rev** | Windows、macOS、Linux | Mihomo、Clash YAML、系统代理与TUN | [查看档案](/clients/clash-verge-rev/) |
| 02 | **v2rayN** | Windows、macOS、Linux | 多核心、节点管理与配置格式 | [查看档案](/clients/v2rayn/) |
| 03 | **FlClash** | Windows、Android、macOS、Linux | 跨平台规则管理与Clash配置 | [查看档案](/clients/flclash/) |
| 04 | **Clash Nyanpasu** | Windows、macOS、Linux | 桌面配置增强、内核与迁移 | [查看档案](/clients/clash-nyanpasu/) |
| 05 | **Hiddify、Hiddify App** | Windows、Android、iOS/iPadOS、macOS、Linux | 跨平台多协议及配置导入 | [查看档案](/clients/hiddify/) |
| 06 | **Karing** | Windows、Android、iOS/iPadOS、macOS、Linux | 多订阅、路由规则与sing-box生态 | [查看档案](/clients/karing/) |
| 07 | **Clash Mi** | Windows、Android、iOS/iPadOS、macOS、Linux | 跨平台Mihomo与YAML配置 | [查看档案](/clients/clash-mi/) |
| 08 | **Mihomo Party、Clash Party** | Windows（原资料）；macOS、Linux安装包需按发行版核对 | 项目更名、配置迁移及覆写 | [查看档案](/clients/clash-party/) |
| 09 | **v2rayNG** | Android | Android节点管理、Xray与v2fly | [查看档案](/clients/v2rayng/) |
| 10 | **Clash Meta for Android、CMFA** | Android | Android规则配置、VPN权限及订阅 | [查看档案](/clients/clash-meta-for-android/) |
| 11 | **NekoBox for Android、NekoBox** | Android | 历史客户端、维护归档及迁移 | [查看档案](/clients/nekobox-android/) |
| 12 | **SFA、sing-box for Android** | Android | 官方图形客户端与原生配置 | [查看档案](/clients/sing-box-android/) |
| 13 | **Shadowrocket、小火箭** | iOS/iPadOS（原资料）；其他Apple设备以商店为准 | Apple设备规则代理、订阅及购买条件 | [查看档案](/clients/shadowrocket/) |
| 14 | **Stash** | iOS/iPadOS（原资料）；Apple TV等以商店为准 | Clash风格规则、策略组与覆写 | [查看档案](/clients/stash/) |
| 15 | **Quantumult X、圈X、圈 X** | iOS/iPadOS（原资料）；其他Apple设备以商店为准 | 规则、请求重写、脚本与DNS | [查看档案](/clients/quantumult-x/) |
| 16 | **Surge 5、Surge iOS** | iOS/iPadOS | 移动端网络诊断、规则与授权 | [查看档案](/clients/surge-ios/) |
| 17 | **SFI、sing-box（SFI）** | iOS/iPadOS | Apple官方客户端、配置及分发状态 | [查看档案](/clients/sing-box-ios/) |
| 18 | **Streisand** | iOS/iPadOS | 多协议节点及Apple端版本条件 | [查看档案](/clients/streisand/) |
| 19 | **Potatso** | iOS/iPadOS（原资料） | 协议兼容、产品变化及软件付费 | [查看档案](/clients/potatso/) |
| 20 | **OneClick** | iOS/iPadOS（原资料）；其他Apple设备以商店为准 | 轻量客户端与软件身份辨别 | [查看档案](/clients/oneclick/) |
| 21 | **Surge Mac** | macOS | 桌面网络调试、授权及版本迁移 | [查看档案](/clients/surge-mac/) |
| 22 | **SFM、sing-box for macOS** | macOS | Apple原生配置与独立安装包 | [查看档案](/clients/sing-box-macos/) |
| 23 | **v2rayA** | Linux、部分路由与网关（原资料）；项目亦列Windows、macOS | Web管理、Linux主机及透明代理 | [查看档案](/clients/v2raya/) |
| 24 | **sing-box for Desktop、SFW、SFL（名称按发行版核实）** | Linux（原资料）；官方目录另列Windows | 官方桌面客户端与核心程序区分 | [查看档案](/clients/sing-box-desktop/) |
| 25 | **OpenClash** | OpenWrt | 路由器规则代理与依赖核查 | [查看档案](/clients/openclash/) |
| 26 | **PassWall2、luci-app-passwall2** | OpenWrt | LuCI、多核心及访问控制 | [查看档案](/clients/passwall2/) |
| 27 | **Nikki、luci-app-nikki** | OpenWrt | Mihomo透明代理与固件前置条件 | [查看档案](/clients/nikki/) |
| 28 | **HomeProxy** | OpenWrt/ImmortalWrt环境（具体固件需核实） | sing-box路由代理、固件与架构 | [查看档案](/clients/homeproxy/) |

## 三、五层生态解耦：GUI 客户端 vs 代理内核 vs 传输协议 vs 订阅格式 vs 机场服务

新手排查“为什么导入后连不上”之所以总是原地打转，根本原因在于把五层彼此独立的组件统称为“梯子软件”。只有先在脑海里把这五层拆开，才能精准判断故障究竟出在客户端、内核、协议参数、订阅文件还是机场服务商本身。

| 生态层级 | 职责定位 | 典型代表实体 | 常见混淆误区 | 故障特征表现 |
| --- | --- | --- | --- | --- |
| 第 1 层：GUI 客户端 | 提供用户界面、系统代理/TUN/VPN 权限申请、托盘控制、订阅定时拉取、覆写脚本与日志展示 | Clash Verge Rev、FlClash、v2rayN、Shadowrocket、Surge、Karing | 把“界面好看或更新频繁”等同于“翻墙速度更快” | 软件闪退、开不了 TUN、系统代理关闭后断网、UI 提示权限不足 |
| 第 2 层：代理内核 | 真正接管流量、执行路由分流规则、解析 DNS 与加解密通信的底层可执行程序 | **Mihomo（Clash.Meta）**、**Xray-core / v2fly**、**sing-box** | 把 Mihomo 内核升级误以为是换了新机场；以为所有核心参数 100% 互通 | 报错“不支持的加密方式”“配置文件字段解析失败”“未知出站类型” |
| 第 3 层：传输协议 | 定义本地内核与远端节点服务器之间握手、加密、伪装与多路复用的通信规则 | Shadowsocks、VLESS、VMess、Trojan、Hysteria / Hysteria2、AnyTLS | 认为某一种新协议天生比旧协议快十倍，无视线路本身质量 | 部分节点测速通、某类协议节点全部超时（常因内核版本过旧） |
| 第 4 层：订阅格式 | 服务商下发节点、策略组、规则集与 DNS 参数的结构化文本载体 | Clash/Mihomo YAML、sing-box JSON、Base64 节点 URI、Stash/QX/Surge 专用配置 | 以为“支持 Clash 规则”就等于能直接吞入任意 Clash YAML 文件 | 导入时报错“格式无效”“未识别节点”“更新成功但列表为空” |
| 第 5 层：机场服务商 | 提供远端中转入口、跨境专线/普通线路、出口 IP、流量计费与订阅鉴权接口 | 光速云、暮光加速、星岛梦等 34 家档案品牌（或用户自建服务器） | 购买付费客户端（如小火箭/Surge）后以为不需要另行购买订阅服务 | 全部客户端均报 HTTP 403/404、流量耗尽、订阅到期、全节点超时 |

### 三大主流开源内核横向对比（Mihomo vs Xray vs sing-box）

28 份归并档案里，绝大多数跨平台与桌面/路由客户端都围绕三大开源内核生态展开（iOS 上另有 Shadowrocket、Stash、Quantumult X、Surge 等闭源原生实现）：

| 对比维度 | Mihomo（Clash.Meta 生态） | Xray-core / v2fly 生态 | sing-box 生态 |
| --- | --- | --- | --- |
| 原生配置载体 | YAML（支持策略组、Rule-Provider、Fake-IP DNS） | JSON 配置 / 常见于 Base64 节点 URI 列表管理 | 原生 JSON（结构严格，跨平台统一） |
| 规则分流强项 | 策略组灵活、机场原生 YAML 兼容度高、覆写社区资源丰富 | 单节点增删直观、调试单协议连接参数迅速 | 资源占用控制好、现代路由规则与 DNS 框架统一 |
| 对应代表客户端（档案编号） | Clash Verge Rev(01)、FlClash(03)、Clash Nyanpasu(04)、Clash Mi(07)、Clash Party(08)、CMFA(10)、OpenClash(25)、Nikki(27) | v2rayN(02)、v2rayNG(09)、v2rayA(23)、PassWall2(26，多核心) | Karing(06)、Hiddify(05，多核)、SFA(12)、SFI(17)、SFM(22)、SFW/SFL(24)、HomeProxy(28)、PassWall2(26，多核) |
| 最常见跨核报错 | 旧版内核无法识别新版 VLESS/传输参数，或与 Stash 专属字段冲突 | 纯 URI 订阅缺少精细化策略组与分流规则，需自行配置路由规则 | 原生配置门槛高；把 Clash YAML 直接塞入 SFA/SFI/SFM 会报错 |
| 迁移建议 | 如果机场只提供 Clash YAML 订阅，首选 Mihomo 系客户端 | 如果机场提供传统通用 URI 订阅或你想直管单节点，选 v2rayN/v2rayNG | 如果同时用多协议新特性且希望手机与电脑统一体验，重点考察 Karing/Hiddify/官方系列 |

关于常见协议的细节差异，可延伸阅读 [协议科普与传输层解析](/knowledge/protocols/)。

## 四、六大操作系统与路由器平台选型矩阵

不同设备系统的权限模型、后台保活机制、应用商店分发门槛完全不同。下表按六大平台整理出**基于档案事实的选型路线**，避免跨平台盲目照抄教程。

| 平台 | 零基础/省心倾向 | 通用规则分流主流 | 进阶调试/多核心/原生 | 分发与权限注意事项 | 平台专属高发陷阱 |
| --- | --- | --- | --- | --- | --- |
| **Windows** | FlClash、Clash Verge Rev（若使用机场通用 YAML）；部分机场提供自研登录软件 | Clash Verge Rev、FlClash、Clash Party、Clash Mi | v2rayN（多核）、Clash Nyanpasu、Karing、Hiddify、sing-box for Desktop(SFW)、v2rayA | 需留意杀软误报与管理员权限（开启 TUN 虚拟网卡通常需要提升权限） | 浏览器装了代理插件又开系统代理/TUN；强行退出导致残留 `127.0.0.1` 代理全网断线 |
| **Android** | FlClash、Hiddify、CMFA | CMFA（包名 `com.github.metacubex.clash.meta`）、FlClash、Karing、Clash Mi | v2rayNG（Xray/v2fly）、SFA（官方原生配置） | **严禁在 Google Play 误下同名第三方仿冒包（尤其是 NekoBox）**；国内 ROM 须放开后台电池白名单 | 误把归档的 NekoBox 当首选；系统省电杀后台导致锁屏断连；同时开两款 VPN 应用互斥 |
| **iOS / iPadOS** | Shadowrocket（需付费购买及对应地区商店账号）、OneClick、Hiddify | Shadowrocket、Stash（Clash 风格）、Karing、Clash Mi | Quantumult X（重写/脚本）、Surge 5（网络诊断/内购）、SFI（官方）、Streisand、Potatso（订阅制变化） | **Apple 端核心工具普遍需要非国区 App Store 账号购买/下载**；注意 Potatso 已标注月/年/一次性付费选项 | 买完小火箭以为自带节点；用共享 Apple ID 导致 iCloud 锁机风险；乱装未知重写脚本的 MITM 根证书 |
| **macOS** | FlClash、Clash Verge Rev（注意 Apple Silicon 与 Intel 架构安装包区分） | Clash Verge Rev、Clash Party（核对发行版）、FlClash、Karing、Clash Mi | Surge Mac（官网独立授权）、SFM（官方）、v2rayN、Clash Nyanpasu、Hiddify | 首次运行未公证开源安装包常触发 Gatekeeper 拦截；Surge Mac **非 Mac App Store 分发** | 混淆 Intel（x64）与 ARM64（M 系列）包；误以为 Surge 5 iOS 授权含 Mac 版；系统扩展与增强模式冲突 |
| **Linux** | FlClash、Clash Verge Rev、Hiddify | Clash Verge Rev、FlClash、Clash Mi、Karing | v2rayA（Web 管理/无头主机与网关）、sing-box for Desktop(SFL)、v2rayN、Clash Nyanpasu | 发行版包格式差异大（AppImage / deb / rpm / tar.gz）；桌面环境代理环境变量不统一 | 无图形界面服务器硬装桌面包；命令行终端未同步 `HTTP_PROXY` 导致浏览器通但 `curl/git` 不通 |
| **OpenWrt / ImmortalWrt** | （路由端无真正“零门槛”，必须先具备救砖与备份能力） | OpenClash（Mihomo/Clash）、PassWall2（LuCI 多核） | Nikki（`luci-app-nikki`，Mihomo 透明代理）、HomeProxy（ImmortalWrt + sing-box） | **必须提前核对固件版本、内核版本、防火墙框架（iptables vs firewall4）与 CPU 架构** | 多插件并存接管 DNS 53 端口；闪存空间不足安装依赖失败；错误规则把路由器自身管理 IP 代理断联 |

## 五、核心迁移、更名、归档与固件前提预警清单

代理客户端开源生态迭代极快，搜索引擎排在前列的旧教程常常还在引用已更名、已迁移、已归档甚至已被仿冒控制的项目。在 `2026-12-09` 的核验中，有 **6 个重点风险与前提项目** 必须单列警示：

| 客户端档案 | 预警类型 | 已核验客观事实（依据 `clients.json`） | 对用户的具体影响与处理方式 |
| --- | --- | --- | --- |
| [Clash Party](/clients/clash-party/) | 项目更名与配置迁移 | 原名 **Mihomo Party**，本次核验项目已统一使用 **Clash Party** 名称，仓库位于 `github.com/mihomo-party-org/clash-party`，官方发布页仍可见发布记录，旧名称保留为别名 | 搜旧教程时不要误以为“停更跑路”，但也不要从第三方搬运站找“Mihomo Party 旧版”；迁移/升级前必须单独备份订阅链接、覆写脚本与个人规则 |
| [NekoBox for Android](/clients/nekobox-android/) | **项目归档 + 商店仿冒警告** | 原仓库 `github.com/MatsuriDayo/NekoBoxForAndroid` 已于 **`2026-11-21` 归档**；原资料亦明确记录其同名 Google Play 版本被第三方控制的严重警告 | **严禁无条件作为首选推荐**；严禁继续从 Google Play 下载同名包；仍在使用的存量用户建议尽快规划迁移至 `v2rayNG`、`CMFA`、`FlClash`、`Hiddify` 或 `SFA`（注意分叉项目必须单独核验源码与签名） |
| [FlClash](/clients/flclash/) | 仓库地址跳转迁移 | 原仓库 `chen08209/FlClash` 在本次访问时自动跳转至 **`concord-net/FlClash`**；保留原地址仅用于识别历史教程 | 更新书签与版本检查地址；旧仓库跳转并不自动证明互联网上的同名镜像安装包都可信，下载前务必核对发布者与安装包完整性 |
| [Surge Mac](/clients/surge-mac/) | 非商店独立分发与授权隔离 | 官方网站 `nssurge.com/support/mac/release-notes/` 提供 Mac 版本发布说明；官方购买 FAQ 明确 **Mac 版并非 Mac App Store 分发** | 切勿在 App Store 里找同名仿冒应用；也切勿假定已购入的 Surge 5（iOS）授权可以自动激活 Mac 版本，两平台授权类型需独立核对 |
| [Nikki](/clients/nikki/) | 严格固件与内核门槛 | 项目 README（`github.com/nikkinikki-org/OpenWrt-nikki`）明确列出前置条件：**OpenWrt 不低于 `24.10`、Linux 内核不低于 `5.13` 及 `firewall4`** | 仍停留在老旧 OpenWrt 21.02/22.03 或 `iptables` 固件的路由器不得强行安装；否则大概率触发依赖报错、透明代理失效甚至断网 |
| [HomeProxy](/clients/homeproxy/) | 特定分支固件与架构限定 | 项目说明（`github.com/immortalwrt/homeproxy`）定位 **ImmortalWrt** 环境，并明确限定 **ARM64 / AMD64** 架构 | 不能将其宣传或理解为适配全部 OpenWrt 官方固件或低算力老旧 MIPS 硬路由；刷机前务必核对路由器 CPU 架构与固件分支 |

### 额外五组极易混淆的软件身份辨别

除上述 6 项核心预警外，日常排查中还经常出现以下“张冠李戴”：

1. **Clash Meta for Android（CMFA）≠ 旧 Clash for Android**：CMFA 官方仓库位于 `github.com/MetaCubeX/ClashMetaForAndroid`，包名明确为 `com.github.metacubex.clash.meta`。不要凭近似名称把历史教程的旧 APK 和 CMFA 混为同一个包。
2. **v2rayN ≠ v2rayNG**：二者虽同属 `2dust` 维护体系，但 `v2rayN` 面向 Windows/macOS/Linux 桌面，`v2rayNG` 专面向 Android 移动端，配置界面、内核管理与导入操作必须按各自平台文档核对。
3. **Karing ≠ Clash Mi**：二者虽然同属 `KaringX` 组织（`github.com/KaringX/karing` 与 `github.com/KaringX/clashmi`），但属于**完全不同的软件实体**——Karing 围绕 sing-box 生态与多订阅路由，Clash Mi 则围绕跨平台 Mihomo 与 YAML 配置。
4. **Potatso 的付费模式演变**：根据本次商店资料核对（App Store ID `1239860606`），Potatso 当前称兼容 Mihomo（Clash）并列出月订阅、年订阅或一次性购买选项，早年免费旧教程的协议描述已转为历史资料。
5. **sing-box 官方跨平台命名体系**：官方 Apple 文档已确认 `SFI`（iOS/iPadOS）、`SFM`（macOS）、`SFT`（tvOS）体系；官方桌面图形目录已列出 Windows 与 Linux 的 Desktop 入口（常被社区称为 `SFW`/`SFL`）。下载前请从官方页面 `sing-box.sagernet.org/clients/` 复核实时名称，不要把纯命令行核心程序与图形客户端搞混。

## 六、官方来源核验与供应链安全自查清单

代理客户端运行在操作系统网络栈的最核心位置，几乎所有出站流量与本地 DNS 查询都会经过它。**装错一个被投毒的盗版客户端，后果远比选错一家机场严重得多。** 安装前请严格执行以下 8 项安全检查：

| 检查项 | 具体核验动作 | 典型高危陷阱（直接放弃） |
| --- | --- | --- |
| 1. 仓库组织与拼写 | 逐字符核对 GitHub 组织名/仓库名或 App Store 开发者与 ID，如 `clash-verge-rev/clash-verge-rev`、`2dust/v2rayN`、`KaringX/karing` | 搜索引擎广告位里拼写只差一个字母的仿冒站（例如多一个连字符或换后缀域名） |
| 2. 发行包版本与资产 | 只从官方 Releases 或商店页面获取对应 CPU 架构（x64 / arm64）安装资产 | 网盘分享链、电报陌生群转发的“汉化优化版”“去限制整合包” |
| 3. 文件完整性核对 | 若发行页附带 SHA-256 校验值或签名，安装前比对本地文件哈希 | 下载大小异常偏小或偏大，或被打包成加密压缩包诱导关闭杀毒软件 |
| 4. Android 包名确认 | 安装前核对包名（如 CMFA 的 `com.github.metacubex.clash.meta`）与签名指纹一致性 | 忽略“签名不一致无法覆盖安装”的警告直接卸载原版重装未知包 |
| 5. iOS 账号与付费边界 | 使用本人可控地区的正规 Apple ID 在 App Store 正版购买 | 贪便宜登录陌生人提供的“共享 Apple ID”——存在设备被远程锁定与隐私泄露风险 |
| 6. 脚本与 MITM 证书审慎 | 使用 Quantumult X、Stash、Surge 的重写/去广告脚本时，仅启用自己看得懂源码来源的规则 | 一键导入网上来历不明的全局 HTTPS 解密模块并信任根证书，等同于交出全部加密流量明文 |
| 7. 机场专属客户端隔离 | 若必须使用某品牌的闭源专属客户端，尽量避免在存有核心私钥/网银高敏感凭证的工作主力机上赋予过高常驻权限 | 安装时要求长期关闭系统防火墙或卸载系统安全防护 |
| 8. 核验时间戳复查 | 注意本页全部客户端入口基准核验日为 `2026-12-09`，开源项目随时可能归档、改名或转移仓库 | 直接照搬三年前的视频教程地址闭眼点击下载 |

## 七、订阅导入、格式转换与配置备份矩阵

了解“软件支持什么格式”，才能提前判断机场的订阅能不能导入；了解“怎么正确备份”，才能在客户端升级、换机或更名迁移时不丢失心血配置。

### 主流订阅格式与 28 客户端解析边界

| 订阅/配置格式 | 常见特征 | 代表适配客户端（仍需按版本核对） | 不能直接假定的误区 |
| --- | --- | --- | --- |
| Clash / Mihomo YAML | `.yaml`/`.yml` 文件，含 `proxies`、`proxy-groups`、`rules` 等字段 | Clash Verge Rev、FlClash、Clash Nyanpasu、Clash Mi、Clash Party、CMFA、Stash（注意字段差异）、OpenClash、Nikki、Potatso（商店称兼容 Mihomo） | **不是所有“Clash 格式”都能在 Stash 或旧版 Clash 中无报错运行**；Mihomo 新增协议字段在老内核会解析失败 |
| 节点 URI / Base64 订阅 | 文本内含 `ss://`、`vmess://`、`vless://`、`trojan://` 等单节点链接 | v2rayN、v2rayNG、v2rayA、Shadowrocket、Streisand、OneClick、Hiddify、PassWall2 | 仅含节点列表，不包含复杂策略组与精细分流规则，导入后往往需要客户端自带规则库补充 |
| sing-box 原生 JSON | 结构化 JSON，包含 `inbounds`、`outbounds`、`route`、`dns` | SFA、SFI、SFM、sing-box for Desktop、HomeProxy、Karing（多规则）、Hiddify（部分解析）、PassWall2（多核） | 对手写与版本号变更高度敏感；不同大版本间字段可能废弃重构 |
| 专属规则/配置文件 | 如 `.conf` / 专用分流与重写语法 | Surge 5、Surge Mac、Quantumult X、Stash 覆写规则 | 不可直接跨软件互导；通常需要服务商专门下发对应格式链接 |
| 机场专属客户端登录态 | 仅账号密码登录，无明文 URL 暴露 | 各机场自研客户端（如资料中 [隐形人](/brands/invisible/) 明确仅限专属客户端；[飞猫云](/brands/flycat/)、[二猫云](/brands/ermaoyun/) 主打专属/定制） | 无法导出给上述任意开源或 App Store 客户端使用 |

### 订阅隐私保护与四层分离备份法

很多人重装系统或迁移客户端时，最容易犯两个错误：一是以为导出一份配置文件就备份了全部，结果新机器上订阅全失效；二是图省事把订阅 URL 发到公开群聊或在线转换网站求助。请按**四层分离原则**做好本地加密备份：

1. **第 1 层：原始订阅凭证**（最敏感）——把每个机场的原始订阅 URL（标注品牌、套餐到期日、重置锚点）单独存放在本地密码管理器中，**绝不上传至公开网盘、公开 GitHub 仓库或陌生在线订阅转换站**。
2. **第 2 层：应用偏好设置**——包括本地 HTTP/SOCKS 端口、局域网允许连接开关、开机自启、TUN 协议栈模式、绕过私有地址网段等。
3. **第 3 层：覆写脚本与自定义规则**——例如你专门为公司内网、NAS 或某款 AI 工具写的分流规则与域名直连列表。迁移客户端（如从 Mihomo Party 迁到 Clash Party，或换用 Clash Verge Rev）时，这一层通常需要手工对照新版本语法调整。
4. **第 4 层：客户端与核心版本快照**——记录当前稳定工作的客户端版本号与核心版本号，升级遇到问题时能迅速回退。

更多订阅导入细节与常见失败原因，见 [订阅管理与导入指南](/guide/subscription/) 与 [订阅更新失败排查](/troubleshooting/subscription/update-failed/)。

## 八、多客户端共存与冲突排查手册

在电脑、手机和路由器上同时折腾多款客户端是排查故障时的常见现象，但<strong>“安装多个备用”可以，“同时开启运行”几乎必炸</strong>。下表汇总最常见的六类冲突症状与对应排障动作：

| 冲突场景 | 典型症状 | 底层根因 | 精准解除步骤 |
| --- | --- | --- | --- |
| 桌面端监听端口被占用 | 新开客户端报错 `address already in use` 或无法启动内核 | 两款客户端（如 Clash Verge Rev 与 FlClash）争用同一混合端口（常见 `7890` / `7897` / `10808`） | 彻底退出后台托盘的另一款客户端，或在“设置 → 端口”中为备用软件指定独立端口号 |
| 系统代理残留导致断网 | 关掉代理软件后，浏览器打不开国内任何网站，提示代理服务器拒绝连接 | 软件崩溃、强杀进程或电脑异常关机，未把系统代理从 `127.0.0.1:xxxx` 恢复为直连 | 进入 Windows“设置 → 网络 → 代理”或 macOS“网络 → 代理”手动关闭手动代理开关；重启原软件并正常退出通常也可自动清理 |
| TUN 虚拟网卡与企业 VPN/WSL/Docker 冲突 | 一开 TUN 模式，公司内网、SSH、本地开发容器或局域网打印机立刻失联 | TUN 接管了全局三层路由，抢走了企业 VPN、WSL2 或 Docker 网段的默认路由 | 在 TUN 设置中添加排除网段（绕过私有地址与公司内网 CIDR），或办公时段切回“系统代理 + 浏览器分流”模式 |
| Android 多 VPN 应用抢槽位 | 开启 v2rayNG 后 CMFA 自动断开，或来回切换后流量彻底卡死 | Android 操作系统层面同一时间仅允许一个应用持有 `VPNService` 接口权限 | 切换客户端前先在旧应用内手动点击断开，等待状态栏钥匙图标消失后再启动新应用 |
| macOS 网络扩展与增强模式冲突 | Surge Mac / Clash / 公司零信任客户端并存时频繁掉线或 DNS 超时 | 多套系统扩展（Network Extension）或 `utun` 接口互相争夺默认 DNS 解析 | 逐一关闭非必要的系统代理与增强模式，排查 `scutil --dns` 中的活跃 DNS 服务器顺序 |
| 路由器多透明代理插件并存 | OpenClash 与 PassWall2 或 Nikki 同时启用后，全屋既打不开海外也打不开国内 | 多插件争抢 `dnsmasq` / `53` 端口转发与 `nftables`/`iptables` 链，形成流量死循环 | **路由器严禁同时启用两个以上透明代理插件**；切换插件前先停用旧插件、重置防火墙转发规则并重启 DNS 服务 |

### 五步快速故障隔离顺序

当你遇到“客户端显示已连接，但网页打不开”时，严禁乱改十几个参数，严格按下面五步自底向上隔离：

1. **先确认服务与额度层**：登录机场网页后台检查套餐是否到期、流量是否用完、订阅是否被封禁（参考 [套餐有效但不可用排查](/troubleshooting/quota/active-but-unavailable/)）。
2. **再确认本地直连网络**：完全关闭客户端与系统代理，确认手机/电脑自身能否正常打开国内网站。
3. **检查客户端与内核层**：查看软件日志窗口有没有出现端口占用、配置语法错误或核心崩溃（参考 [客户端常见故障排查](/troubleshooting/client/)）。
4. **检查 DNS 与分流层**：确认是否存在 Fake-IP 冲突、本地 DNS 被劫持或规则把国内/海外判断颠倒（参考 [DNS 异常排查](/troubleshooting/dns/)）。
5. **最后检查单节点与协议层**：在同一订阅内切换不同地区与不同协议的节点交叉测试（参考 [连接失败排查](/troubleshooting/connection/)）。

## 九、客户端长期维护与版本升级习惯

开源代理客户端的正确使用姿势不是“每出必追最新测试版”，而是**稳健与安全平衡**：

- **保留一台设备上的主备双内核组合**：例如主力用 Mihomo 系（Clash Verge Rev / FlClash / CMFA），同时在电脑或手机上常备一个不同内核的轻量备用客户端（如 v2rayN / v2rayNG 或 Karing）。万一机场某天升级了新协议或某款客户端新版本引入 Bug，可以立刻交叉定位是软件问题还是节点问题。
- **区分安全修复与尝鲜更新**：遇到明确的安全漏洞通告、项目归档或协议升级必需时及时升级；仅增加冷门界面皮肤的 Beta/Alpha 测试版，在工作主力机上建议观望 1–2 周。
- **跨大版本升级前固定备份习惯**：每次大版本升级前先确认本地备份完好，若新版本出现兼容性故障，能够立刻退回上一稳定版本而不中断日常使用。
- **定期清理僵尸订阅与未知脚本**：每季度配合 [订阅周期日历](/tools/subscription-calendar/) 检查一次客户端里的历史订阅列表，移除已经到期弃用的旧链接、过期覆写与不再维护的第三方规则集。

## 十、常见问题与直接答案

### 购买 Shadowrocket（小火箭）或 Surge 后，是不是就能直接连接海外网络了？

不是。Shadowrocket、Stash、Quantumult X、Surge 等均属于本地代理客户端软件（GUI），不附送任何机场节点或跨境流量。如果没有已有的合法服务器配置或兼容的机场服务订阅，软件本身无法提供外网连接。

### GUI 客户端、代理内核、传输协议和订阅格式分别是什么关系？

可以按四层理解：GUI 负责界面、权限和规则管理；代理内核（如 Mihomo、Xray、sing-box）负责实际网络转发与加密解密；传输协议（如 VLESS、Shadowsocks、Trojan）是连接服务端的数据规则；订阅格式（YAML、JSON、URI）则是服务商下发配置的文件载体。

### 为什么同一条节点在 Clash Verge Rev 能用，换到 v2rayN 或 sing-box 却报错？

不同内核对协议参数、TLS 字段、传输层扩展和配置解析器的实现并不完全等价。例如 Clash YAML、sing-box 原生 JSON 和节点 URI 互不通用，支持某一种规则语法也不代表能无损解析其他客户端的全部覆写字段。

### NekoBox for Android 现在还适合作为 Android 首选客户端吗？

不宜无条件作为首选推荐。依据 SRC-04 核验记录，原仓库 MatsuriDayo/NekoBoxForAndroid 已于 2026-11-21 归档，且原资料记录了同名 Google Play 版本被第三方控制的严重警告。新装用户应优先核验仍在积极维护的 v2rayNG、CMFA、FlClash、Hiddify 或 SFA。

### Mihomo Party 是不是停更跑路了？为什么找不到旧名称的下载？

不能仅凭旧名称判断停更。本次核验显示原项目已更名为 Clash Party 并在 mihomo-party-org/clash-party 持续发布。查找教程时须留意对应版本号，从旧版升级或迁移前务必先备份原始订阅、偏好设置与覆写脚本。

### FlClash 的旧 GitHub 地址还能放心下载吗？

原仓库 chen08209/FlClash 在 2026-12-09 访问时已跳转至 concord-net/FlClash。虽然历史教程常引用旧地址，但下载安装包前必须核对目标仓库发布页、开发者身份与文件签名，切勿轻信任何来历不明的网盘或同名镜像站。

### 购买了 Surge 5（iOS）授权，是不是自动获得 Surge Mac 授权？

不能假定互通。官方 FAQ 明确 Surge Mac 并非通过 Mac App Store 分发，而是独立官网渠道发布与授权。购买跨平台 Apple 端付费工具前，务必逐一核对官网的设备数量上限与平台授权边界。

### 路由器上安装 Nikki 或 HomeProxy 失败，最常见的原因是什么？

通常是固件前置条件不匹配。Nikki 官方 README 明确要求 OpenWrt 不低于 24.10、Linux 内核不低于 5.13 且基于 firewall4；HomeProxy 则定位 ImmortalWrt 环境并明确 ARM64/AMD64 架构。老旧固件或 MIPS 路由器强行安装极易失败或断网。

### 可以把含 token 的订阅链接粘贴到陌生在线“订阅转换网站”吗？

强烈不建议。订阅链接本质上等同于你的节点访问凭证与流量扣费钥匙，粘贴到不受信任的在线转换站可能导致订阅泄露、流量被盗刷甚至账号被封禁。若确需格式转换，应优先选择客户端原生兼容的订阅格式或在本地受控环境处理。

### 电脑或路由器上可以同时开启两个代理客户端吗？

通常会导致严重冲突。桌面端两个客户端同时开启会争夺系统代理和本地监听端口（如 7890/7897/10808）；Android 系统同一时间只允许一个 VPNService 应用接管流量；路由器上同时启用 OpenClash、PassWall2、Nikki 或 HomeProxy 极易引发 DNS 53 端口死循环与全屋断网。

<div class="jcp-next-links">
  <a href="/tools/client-matcher/" class="jcp-next-card"><small>交互工具</small>客户端兼容性查询工具</a>
  <a href="/guide/subscription/" class="jcp-next-card"><small>使用手册</small>订阅管理与导入指南</a>
  <a href="/troubleshooting/client/" class="jcp-next-card"><small>故障排查</small>客户端常见故障排查</a>
  <a href="/knowledge/protocols/" class="jcp-next-card"><small>技术基础</small>代理协议与传输层科普</a>
</div>
