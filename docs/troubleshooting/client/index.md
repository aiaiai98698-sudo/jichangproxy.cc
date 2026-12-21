---
title: "客户端无法启动、系统代理失效与 TUN 冲突排查"
seoTitle: "代理客户端异常、系统代理卡死与 TUN 冲突排查指南"
description: "覆盖 Windows、macOS、Android、iOS、Linux 五类平台的客户端启动失败、退出后系统代理残留恢复、系统代理与 TUN/PAC/环境变量对比、多软件与企业 VPN 冲突、架构与内核不匹配诊断、主流客户端速查及安全迁移清单。"
dateModified: "2026-12-21"
dataStatus: "verified"
reviewStatus: "needs_review"
sourceRef: "本站原创排查手册"
faq:
  - q: "退出代理客户端后连国内网站都打不开，怎么最快恢复直连？"
    a: "这种情况通常是客户端异常退出或强制结束时，没有把操作系统里的手动代理设置清空，流量仍被送往已经关闭的本地端口。最快办法是打开系统网络设置，关闭“手动代理服务器”或取消勾选 HTTP、HTTPS、SOCKS 代理并保存；如果无法进入图形界面，可通过 Windows 注册表/PowerShell 或 macOS 的 networksetup 命令关闭对应网络服务的代理开关。"
  - q: "开启系统代理和开启 TUN 模式有什么本质区别？"
    a: "系统代理只在操作系统中登记一个本地代理地址，应用程序必须主动读取并遵循该设置，且通常只覆盖 HTTP/HTTPS 或部分 SOCKS TCP 流量；TUN 模式会创建虚拟网卡并修改路由表，在网络层接管绝大多数 TCP 与 UDP 流量，包括不遵循系统代理的命令行工具、游戏与桌面软件，但同时对权限、防火墙与多 VPN 共存更敏感。"
  - q: "Windows 下代理客户端双击没反应或提示缺少运行库怎么办？"
    a: "先核对安装包架构（x64 还是 ARM64）是否与系统一致，再检查杀毒软件是否误删了主程序或后台核心文件。如果是基于 WebView2 或桌面运行时的图形客户端，常见原因是缺失 Microsoft Edge WebView2 Runtime 或 Visual C++ 可再发行组件；从官方发行页核对系统要求并补齐对应组件后再启动，不要从第三方下载站获取单文件 DLL。"
  - q: "macOS 提示应用已损坏或无法开启网络扩展怎么办？"
    a: "未经过公证的开源客户端首次运行时常触发 Gatekeeper 拦截，应先确认安装包来源为官方发布页并核对校验信息，再决定是否在“系统设置 → 隐私与安全性”中手动放行。涉及 TUN 或增强模式的网络扩展被阻止时，需要在“登录项与扩展”或系统安全面板中允许对应开发者扩展，并避免同时安装多个同类网络过滤扩展。"
  - q: "电脑上同时安装了两个代理客户端会不会冲突？"
    a: "即使不同时点亮开关，只要两个客户端配置了相同的默认监听端口（例如常见示例端口 7890）、开启了自启动服务模式或残留了虚拟网卡规则，就会发生端口占用、代理抢占或路由表相互覆盖。排查原则是同一时刻只保留一个客户端运行并接管流量，其余客户端彻底退出进程、关闭开机自启并卸载不使用的后台服务。"
  - q: "企业 VPN 或零信任客户端与个人代理客户端能否同时开启？"
    a: "很多情况下无法直接并存，尤其是两方都启用全局 TUN 或抢占默认路由与 DNS 时，会导致内网域名无法解析、单点登录循环失败或整机断网。如果确实需要在办公环境中排查网络，应优先确认单位安全政策，切勿私自绕过管控；技术上冲突通常源自路由优先级、MTU 差异与企业防火墙的 TLS 检测机制。"
  - q: "同一个订阅节点在 Mihomo 系客户端能用，换到 Xray 或 sing-box 核心却失败是什么原因？"
    a: "客户端只是外壳，真正建立连接的是底层核心。不同核心对协议分支、TLS 指纹、传输参数、字段命名与旧版语法的兼容边界并不完全相同，某个客户端“支持某协议家族”不代表支持所有变体参数。排查时应分别核对订阅格式、核心版本与具体协议参数，并在日志中查看是配置解析报错还是握手失败。"
  - q: "为什么手机上开启 VPN 权限后，锁屏或切到后台一段时间代理就自动断开？"
    a: "Android 与 iOS 对后台常驻网络进程都有省电和内存限制。Android 侧重点检查电池优化白名单、自启动、后台锁卡与“始终开启的 VPN”设置；iOS 侧的网络扩展（Network Extension）存在严格的内存上限，规则集过于庞大、脚本过多或长期开启重度日志采集都可能触发系统回收导致断连。"
  - q: "升级或更换代理客户端前，必须备份哪些分层数据？"
    a: "不能只复制一个界面截图或整目录覆盖。应把配置拆成四层单独备份：订阅地址与认证信息（注意脱敏保存）、个人本地覆写规则与脚本、核心高级参数（DNS、端口、TUN 选项）以及客户端界面偏好。同时核对项目是否已更名或迁移仓库，避免下载到历史归档版本或同名仿冒安装包。"
  - q: "已经重装了客户端，为什么问题还是原样没有解决？"
    a: "常规卸载往往只删除程序本体，而不会清空用户配置目录、已安装的后台服务（Helper/Service）、系统代理残留以及虚拟网卡驱动。若要排除本地损坏，应先备份必要订阅信息，彻底退出并停止关联后台服务，清空系统代理与虚拟网卡残留，再用官方干净配置在单一变量下做最小化复测。"
---

# 客户端与系统代理异常排查

<div class="jcp-answer-box">
  <div class="jcp-answer-box-title">直接答案</div>
  <p>客户端层面异常最常见的四类根因是：<strong>异常退出后系统代理未清空导致整机断网</strong>、<strong>多代理软件/安全软件/企业 VPN 抢占端口或虚拟网卡</strong>、<strong>平台权限与后台回收拦截了核心进程或 TUN 扩展</strong>，以及<strong>安装包架构、核心类型或配置字段与当前订阅不匹配</strong>。先按“恢复直连 → 确认单一变量 → 核对权限与核心”顺序处理，避免一上来反复重装或盲目更换订阅。</p>
</div>

本文专注于**客户端软件本体、操作系统代理栈、虚拟网卡接管、核心兼容与迁移备份**。如果客户端运行完全正常、系统代理也能开关，但出现订阅拉取报错、套餐未到期却全节点不可用、延迟波动或只有单个应用打不开，请分别转至 [订阅更新失败分类排查](/troubleshooting/subscription/update-failed/)、[没到期为什么不能用](/troubleshooting/quota/active-but-unavailable/)、[连接超时与延迟升高](/troubleshooting/connection/) 与 [DNS 解析与部分应用失败](/troubleshooting/dns/)。

## 一、故障分层与快速定位矩阵

排查客户端故障的第一步，是区分问题发生在**操作系统层**、**客户端外壳层**、**底层核心层**还是**外部冲突层**。下面这张矩阵表用于快速定界，避免把本地端口冲突误判成“节点全部挂了”。

| 典型现象 | 最可能归属层 | 第一步核查动作 | 是否需要改订阅 |
| --- | --- | --- | --- |
| 双击无反应、闪退、报缺少运行库或架构不兼容 | 客户端外壳 / 系统环境 | 核对官方发布页的系统要求与 CPU 架构（x64 / ARM64） | 否 |
| 退出客户端后国内网站也全部打不开 | 操作系统代理残留 | 打开系统网络设置，检查手动代理服务器是否仍指向本地回环端口 | 否 |
| 界面能打开，但点击启动核心报错或端口被占用 | 端口 / 后台服务 / 防火墙 | 检查是否有重复进程或第二款客户端占用监听端口 | 否 |
| 系统代理可开，但 TUN / 增强模式启动失败 | 权限 / 网络扩展 / 驱动冲突 | 检查管理员或网络扩展权限，确认无其他 VPN 或残留虚拟网卡 | 否 |
| 浏览器能走代理，终端、Git 或桌面软件不走 | 接管模式差异 | 确认目标软件是否读取系统代理，或是否需单独设置环境变量 | 否 |
| 核心启动成功，导入某订阅时直接报语法/字段错误 | 配置格式 / 核心版本 | 区分 YAML、JSON 与 URI 列表差异，核对核心版本说明 | 可能需换格式 |
| 切换核心或客户端后原本可用的节点连不上 | 核心实现 / 传输参数兼容 | 对照节点协议参数与所选核心的能力边界，检查报错日志 | 视兼容性而定 |
| 手机端锁屏后断连，重新打开 App 又恢复 | 移动系统省电 / 内存回收 | Android 检查电池优化与后台限制；iOS 精简规则集与脚本 | 否 |

> 判断原则：只要**关闭代理后本地直连也异常**，问题一定还在操作系统代理、路由表、防火墙或 DNS 残留上；先恢复系统直连，再做后续排查。

## 二、五类系统客户端启动失败与权限拦截排查

不同操作系统对桌面程序、后台服务、网络扩展与安装包签名的管控机制差异很大。按当前设备所属平台逐项检查，通常能直接定位启动失败原因。

### 1. Windows（Windows 10 / Windows 11）

Windows 下最常见的启动异常分为三类：运行库缺失、架构不匹配与安全软件拦截。

- **架构与版本核对**：确认系统为 `x64`（AMD64）还是 `ARM64`，旧版精简系统若缺组件可能导致安装成功却无法启动。
- **WebView2 与运行库依赖**：Tauri、Electron 或 .NET 客户端在空白系统上常因缺 `Microsoft Edge WebView2 Runtime` 或 `Visual C++ Redistributable` 白屏闪退，应从微软官方补齐，勿下载散装 `.dll`。
- **安全软件隔离核心文件**：双进程客户端若仅被隔离核心（如 `mihomo.exe`、`xray.exe`、`sing-box.exe`），会出现界面正常但核心无法启动，需核查安全软件隔离区。
- **服务模式与权限**：启用 TUN 或改路由通常需安装系统服务（Service Mode）或管理员权限，报错时检查 Windows“服务”列表中对应服务是否正常运行。
- **便携版路径**：避免将便携版放在深层中文路径、OneDrive 同步目录或只读目录（如未提权的 `Program Files`），以防配置或数据库写入失败。

### 2. macOS（Intel 与 Apple Silicon）

macOS 的拦截重点在应用签名、隔离属性与系统扩展授权。

- **Gatekeeper 拦截**：未公证的开源客户端首次运行易被拦截。先确认官方来源与校验信息，再在“系统设置 → 隐私与安全性”手动放行；若仍报损坏，重查包体完整性及 `arm64` / `x64` 架构匹配。
- **切勿在 `.dmg` 内直接运行**：只读卷会阻断自动更新、提权与配置保存，必须先拖入 `/Applications` 目录。
- **网络扩展与旧残留**：TUN / 增强模式依赖 `System Extension` 或 Helper Tool，授权后需在“系统设置 → 通用 → 登录项与扩展”确认已启用；多款软件卸载后若留有失效过滤项，可在“系统设置 → 网络 → VPN 与过滤”中清理。

### 3. Android

Android 客户端的常见故障集中在安装包 ABI、VPN 槽位互斥与厂商后台策略。

- **APK 架构选错**：发行页通常提供 `arm64-v8a`、`armeabi-v7a`、`x86_64` 与 `universal`。现代手机多为 `arm64-v8a`，不确定时优先核对参数或选通用包。
- **VPN 槽位互斥**：Android 同一时间通常只允许一个 `VpnService` 隧道，广告拦截器、单位 VPN 或另一代理的“始终开启的 VPN”会顶掉新连接。
- **后台策略与私人 DNS**：关闭电池优化、允许自启动并锁定后台卡片（系统升级后需复核）；Android 9+ 若“私人 DNS”填了当前直连不可达的地址，会表现为已连上却全机断网。
- **警惕仿冒包名**：如 [NekoBox for Android](/clients/nekobox-android/) 原项目已于 `2026-11-21` 归档，且资料提示同名商店版存在第三方控制风险；[Clash Meta for Android](/clients/clash-meta-for-android/) 应认准包名 `com.github.metacubex.clash.meta`。

### 4. iOS / iPadOS

Apple 移动平台的封闭性决定了排查方向与 Android 完全不同。

- **商店区域与软件身份**：[Shadowrocket](/clients/shadowrocket/)、[Stash](/clients/stash/)、[Quantumult X](/clients/quantumult-x/) 均需通过对应地区商店获取且不含节点订阅，下载前核对开发者与产品 ID。
- **Network Extension 内存上限**：iOS 扩展内存远低于主应用，规则集过大、脚本过多或重度日志易触发系统回收闪退；应先精简规则、停用非必要脚本并降回常规日志。
- **VPN 配置与授权误区**：在“设置 → 通用 → VPN 与设备管理 → VPN”排查多余描述文件或“按需连接”。iOS 版授权与 [Surge Mac](/clients/surge-mac/) 等桌面版不可默认视作通用。

### 5. Linux（桌面环境与无桌面服务器）

Linux 生态发行版众多，启动异常往往来自打包格式、权限模型与桌面依赖。

- **AppImage 与托盘**：新版发行版若缺 `libfuse2`，AppImage 会启动报错，需补齐依赖或改用 `.deb`/`.rpm` 并赋予可执行权限；GNOME 缺托盘或 Wayland 异常时先查进程与端口，区分渲染问题与核心崩溃。
- **TUN 权限与服务器环境**：非 root 创建 TUN 宜通过服务单元或最小权限（`cap_net_admin`）实现，勿长期以 root 运行 GUI；服务器需核对 `glibc`/`musl`，无桌面环境优先考虑 [v2rayA](/clients/v2raya/)。

## 三、客户端退出或崩溃后“系统代理卡死”全平台恢复路径

这是新手最容易慌乱的故障：客户端已经关掉甚至卸载，但浏览器和聊天软件全部打不开网页，误以为“宽带坏了”或“电脑中毒”。本质原因很简单：**客户端之前把系统代理指向了 `127.0.0.1:<端口>`（例如常见默认示例 `127.0.0.1:7890`），崩溃或被强制结束后没人负责把开关改回关闭状态**。

### 各平台精确恢复步骤

| 平台 | 图形界面恢复路径 | 命令行 / 快速核查方式 | 备注 |
| --- | --- | --- | --- |
| Windows 11 | 设置 → 网络和 Internet → 代理 → 手动设置代理 → 编辑 → 关闭“使用代理服务器”并保存 | 在 PowerShell 检查注册表 `HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings` 下的 `ProxyEnable` 是否为 `0` | 同时检查上方“自动设置代理”里的“使用设置脚本（PAC）”是否残留 |
| Windows 10 | 设置 → 网络和 Internet → 代理 → 关闭“使用代理服务器” | 可在控制面板“Internet 选项 → 连接 → 局域网设置”核查复选框 | 旧版应用常读取 Internet 选项中的代理与 PAC 地址 |
| macOS | 系统设置 → 网络 → 选中当前 Wi-Fi 或以太网 → 详细信息 → 代理 → 逐项关闭网页代理、安全网页代理、SOCKS 代理与自动代理配置 → 好 | 终端运行 `networksetup -listallnetworkservices` 查看服务名，再用 `networksetup -getwebproxy "<服务名>"` 核查，确认残留后用对应 `-set*proxystate "<服务名>" off` 关闭 | 有线网卡、Wi-Fi 和扩展坞网卡的代理设置相互独立，必须检查当前联网的那一个 |
| Linux（GNOME） | 设置 → 网络 → 网络代理 → 切换为“已禁用” | `gsettings get org.gnome.system.proxy mode`（应为 `'none'`） | 同时检查当前终端环境变量 `env \| grep -i proxy` |
| Linux（KDE） | 系统设置 → 网络 → 设置 → 代理 → 选择“无代理”并应用 | 检查 `~/.config/kioslaverc` 与 shell 配置文件 | 环境变量改动需重开终端或重新登录生效 |
| Android / iOS | 系统设置 → Wi-Fi → 当前网络详情 → HTTP 代理改为“关闭”；并在系统 VPN 设置中确认无残留连接 | 移动端一般不开放终端命令修改系统 VPN | 路由器端若开启了透明代理，则需回到路由器管理页排查 |

### 命令行排查与清理示例

如果你熟悉命令行，可以先确认本地是否有进程还在监听代理端口，再决定是否清理系统代理。以下命令仅作只读核查，不涉及破坏性操作：

```bash
# macOS / Linux：检查常见示例端口 7890 是否仍有进程监听（请替换为客户端实际端口）
lsof -nP -iTCP:7890 -sTCP:LISTEN

# macOS：只读查看 Wi-Fi 当前代理状态（网卡服务名以实际列表为准）
networksetup -getwebproxy "Wi-Fi"
networksetup -getsecurewebproxy "Wi-Fi"
networksetup -getsocksfirewallproxy "Wi-Fi"
```

```powershell
# Windows PowerShell：只读查看当前用户系统代理开关与地址
Get-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" |
  Select-Object ProxyEnable, ProxyServer, AutoConfigURL
```

若确认是 `ProxyEnable` 残留为 `1` 且客户端已退出，最安全的做法仍是在系统图形设置中关闭开关，以确保浏览器与系统网络服务即时收到状态变更通知；若是 macOS，可通过对应 `networksetup -setwebproxystate "Wi-Fi" off`、`networksetup -setsecurewebproxystate "Wi-Fi" off` 与 `networksetup -setsocksfirewallproxystate "Wi-Fi" off` 逐项恢复。

### 路由端与 shell 环境变量残留补充

除了图形系统代理外，还有两类隐蔽残留容易被忽略：

1. **Shell 静态环境变量**：曾在 `~/.zshrc`、`~/.bashrc` 或 Windows 用户变量写死 `HTTP_PROXY` / `ALL_PROXY` 时，客户端退出后终端工具仍报连接拒绝。注释对应行并重开终端执行 `env | grep -i proxy` 复核。
2. **OpenWrt 透明代理残留**：[OpenClash](/clients/openclash/)、[PassWall2](/clients/passwall2/)、[Nikki](/clients/nikki/) 或 [HomeProxy](/clients/homeproxy/) 非正常停用可能残留防火墙重定向或 `dnsmasq` 劫持。先在插件内规范执行“停用并清理”，仍异常时再检查防火墙与 DNS，提前保留离线恢复方式。

## 四、代理接管模式深度对比：系统代理、TUN、PAC 与环境变量

很多“为什么这个软件能走代理、那个软件不能”的疑惑，根本不是节点问题，而是接管模式选错了。下表按真实工程机制对比四种常见接管方式。

| 对比维度 | 系统代理（System Proxy） | TUN / 增强模式 | PAC 自动代理脚本 | 环境变量（CLI 代理） |
| --- | --- | --- | --- | --- |
| 工作层级 | 应用层（登记本地端口，应用自愿读取） | 网络层（虚拟网卡 + 路由表接管） | 应用层（JS 脚本按 URL 动态返回直连或代理） | 进程层（子进程读取变量决定出口） |
| 覆盖范围 | 浏览器与遵循系统代理的桌面软件 | 绝大多数 TCP/UDP 应用、终端、容器宿主机等 | 支持 PAC 解析的浏览器与部分桌面程序 | 仅当前终端会话及显式支持的 CLI/SDK 工具 |
| UDP 支持 | 通常不支持（取决于应用与 SOCKS5 实现） | 支持，适合语音/游戏/QUIC 等场景 | 不支持 | 视工具实现而定，绝大多数仅 HTTP/HTTPS |
| 权限要求 | 普通用户即可 | 需管理员、特权服务或系统网络扩展 | 普通用户即可 | 普通用户即可 |
| 冲突与断网风险 | 退出未清空易导致浏览器断网 | 易与企业 VPN、安全软件、双开客户端冲突 | 缓存滞后或本地脚本服务停止会引发超时 | 忘记取消会导致终端长期连不上网 |
| 常见排查要点 | 核对端口、忽略列表（Bypass/No Proxy） | 核对虚拟网卡、MTU、DNS 接管与路由排除 | 检查 `AutoConfigURL` 与脚本可达性 | 核对大小写变量名与 `NO_PROXY` 格式 |
| 推荐适用场景 | 日常网页浏览、办公轻度使用 | 明确有不遵循系统代理的应用或 UDP 需求 | 历史环境兼容、简单域名白名单场景 | 开发者按需给单一命令行或构建任务指定代理 |

### 四种模式的关键使用边界

1. **不要把“系统代理”和“TUN”混为一谈**：开启系统代理并不等于开启 TUN。部分客户端支持同时开启两者，但这在多数日常场景下并非必需，反而增加双重排查复杂度；若已稳定启用 TUN 且确认系统路由接管正常，通常无需强依赖系统代理；反之，若仅使用浏览器，单独开启系统代理开销更低、出错更容易恢复。
2. **注意 `NO_PROXY` / 系统代理忽略列表**：内网地址（如 `localhost`、`127.0.0.1`、`::1`、`10.0.0.0/8`、`172.16.0.0/12`、`192.168.0.0/16` 与 `*.local`）如果未加入忽略列表，可能出现路由器后台打不开、本地开发服务器 `localhost:3000` 报错或打印机脱机。
3. **环境变量的大小写与协议差异**：不同编程语言和工具对大小写敏感度不同——有的只认小写 `http_proxy` / `https_proxy` / `all_proxy` / `no_proxy`，有的只认大写。`ALL_PROXY` 常用 `socks5://` 或 `socks5h://`（其中 `socks5h` 表示域名解析也交给代理侧完成，可减少本地 DNS 误差）。不要随手把 `HTTP_PROXY` 填成 `socks5://`，否则大量 HTTP 客户端会直接报错。
4. **“应用自己不遵循代理” ≠ “节点坏了”**：关于单个 CLI、Electron 或沙盒桌面应用在规则/DNS 层面的深入排查，可继续对照 [DNS 解析与部分应用失败](/troubleshooting/dns/) 中的专章。

## 五、多客户端共存、安全软件与企业 VPN 冲突排查

在实际排障中，超过一半的“玄学断网”都源于多个接管网络栈的软件同时存在。建议按下面四类冲突源逐一隔离。

### 1. 多代理客户端共存冲突

常见问题包括：

- **默认端口撞车**：多款客户端共用示例端口（如 `7890`、`9090`），后启动者可能报错 `address already in use` 或静默换口导致指向错乱。
- **后台服务与控制口混用**：关闭窗口不等于退出；启用过 Service Mode 的旧客户端仍会抢占代理或虚拟网卡，第三方面板连错控制口也会造成切换失效。

**隔离动作**：从托盘选择彻底退出（Quit），并在任务管理器 / 活动监视器确认无残留 `mihomo`、`xray`、`sing-box`、`v2ray`、`clash` 进程。

### 2. 杀毒软件、防火墙与 SSL/TLS 检测

安全软件对代理客户端的干扰有三种典型形态：

- **隔离或拦截核心可执行文件**：表现为核心状态一直是“未运行”或“启动超时”。先查安全软件隔离区与拦截日志，再确认安装包来源可靠。
- **入站/出站防火墙阻断本地回环或局域网共享**：开启“允许局域网连接”后本机正常但手机/平板连不上，多半是 Windows 防火墙或 macOS 防火墙拦截了对应端口的局域网入站流量。
- **企业或第三方 HTTPS 扫描（MITM 根证书注入）**：部分安全软件会改写系统证书链或劫持 443 端口流量，导致客户端拉取订阅时提示 SSL/TLS 握手异常，或节点连接频繁断流。若身处受控办公设备，应先遵守单位 IT 安全规范，不要强行卸载安全代理。

### 3. 企业 VPN、零信任客户端与组网工具

当设备上同时运行公司 VPN（如 SSL VPN、IPsec、Zero Trust 客户端）或虚拟组网工具（如 WireGuard / Tailscale 风格组网）时，冲突点通常非常明确：

- **默认路由争抢**：双虚拟网卡下发 `0.0.0.0/0` 或分片路由时会相互覆盖，导致全网不通或单侧断链。
- **DNS 相互覆盖**：代理客户端接管 53 端口会导致公司内部域名解析失败，反之亦然。
- **MTU 叠加损耗**：隧道嵌套易丢弃大包，表现为能打开纯文本网页却无法上传或开会。

**安全原则**：受控办公设备先遵守单位 IT 策略；个人设备排查时坚持“一次只开一套隧道”。

### 4. 容器、虚拟机与 WSL2 虚拟网卡干扰

Windows 上的 `WSL2`、`Hyper-V`、`Docker Desktop` 以及各类虚拟机软件都会生成虚拟交换机网卡（例如 `vEthernet`），并在重启或休眠后变动网卡跃点数（Metric）。如果代理客户端的 TUN 接口未正确排除虚拟网段，或者网卡绑定选到了错误的出站物理网卡，就会出现宿主机能上网但容器/WSL2 断网，或者反过来。排查时确认客户端里的“出站接口绑定 / 自动检测接口”状态，并留意系统路由表中虚拟网卡与真实 Wi-Fi/以太网的优先级。

## 六、CPU 架构、权限与内核不匹配诊断

很多用户把“下载了同名软件”误当成“装对了版本”，忽略了**硬件架构、底层核心和配置语法**三者必须同时匹配。

### 1. 常见架构错配清单

| 平台 | 常见 CPU 架构 | 典型错配后果 | 核对建议 |
| --- | --- | --- | --- |
| Windows | `x64`（AMD64）、`ARM64` | 无法安装、启动闪退，或 ARM64 机器运行 x64 模拟导致异常占用 | 在“设置 → 系统 → 系统信息”查看“系统类型” |
| macOS | `arm64`（Apple Silicon）、`x64`（Intel） | 若未装 Rosetta 或核心与界面架构不一致，可能报退出或性能偏低 | 点击左上角苹果菜单“关于本机”查看芯片型号 |
| Android | `arm64-v8a`、`armeabi-v7a`、`x86_64` | 安装提示“与当前设备不兼容”或直接闪退 | 不确定时核对官方发布的架构说明或通用包 |
| Linux | `x86_64`、`aarch64`、`armv7` | 终端提示 `Exec format error` 或找不到动态链接库 | 运行 `uname -m` 与 `ldd --version` 核对 |
| 路由器（OpenWrt） | `x86_64`、`aarch64`、`mips`/`mipsel` 等 | 能装界面插件但核心报错退出，甚至闪存空间不足 | 核对固件分支、内核版本与依赖包列表 |

### 2. 三大主流底层核心的能力与故障特征对比

目前本站档案中覆盖最多的三大核心系为 **Mihomo（Clash Meta 系）**、**Xray / v2fly 系** 与 **sing-box 系**。不同核心的配置文件结构与报错风格完全不同：

| 核心生态 | 常见配置形态 | 典型客户端示例 | 常见兼容/启动报错方向 |
| --- | --- | --- | --- |
| Mihomo / ClashMeta | YAML（节点、策略组、分流规则、DNS 段） | [Clash Verge Rev](/clients/clash-verge-rev/)、[FlClash](/clients/flclash/)、[Clash Mi](/clients/clash-mi/)、[Clash Party](/clients/clash-party/)、[OpenClash](/clients/openclash/)、[Nikki](/clients/nikki/) | 旧版 Clash 字段弃用、GeoIP/GeoSite 数据库缺失、覆写脚本语法错误、TUN 栈参数不兼容 |
| Xray / v2fly | JSON 或客户端内部节点库 + URI 订阅 | [v2rayN](/clients/v2rayn/)、[v2rayNG](/clients/v2rayng/)、[v2rayA](/clients/v2raya/) | 协议传输参数/TLS 配置不匹配、多核心切换后行为变化、旧版路由规则格式报错 |
| sing-box | JSON 原生结构化配置 | [SFA](/clients/sing-box-android/)、[SFI](/clients/sing-box-ios/)、[SFM](/clients/sing-box-macos/)、[sing-box for Desktop](/clients/sing-box-desktop/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/)、[HomeProxy](/clients/homeproxy/) | 版本间配置 schema 变更导致老配置解析失败、不能直接照搬未经转换的 Clash YAML |

> 关键提醒：即使在 [v2rayN](/clients/v2rayn/)、[Clash Nyanpasu](/clients/clash-nyanpasu/) 或 [Hiddify](/clients/hiddify/) 这类支持多核心的客户端里，**同一个节点换核心后连接失败并不罕见**。不要仅凭“都在同一个软件下拉菜单里”就认为所有核心对协议变体、TLS 参数和传输层的实现完全一致；一旦换核心后失效，应先切回原核心验证，再对比日志里的解析或握手报错。

### 3. 路由与固件前置条件核查

路由器客户端对固件依赖尤其敏感。根据本站已核对的客户端档案：

- [Nikki](/clients/nikki/) 官方 README 明确要求 OpenWrt 不低于 `24.10`、Linux 内核不低于 `5.13` 且使用 `firewall4`。不能把当前版本直接套用到 OpenWrt `23.05` 或旧版 `iptables` 固件上。
- [HomeProxy](/clients/homeproxy/) 定位在 ImmortalWrt 环境，官方说明明确聚焦 `ARM64` / `AMD64`，不能泛化为适配全部 OpenWrt 设备。
- [PassWall2](/clients/passwall2/) 与旧名称 PassWall 不是同一个安装包，依赖包与界面选项不可混用。
- [OpenClash](/clients/openclash/) 安装成功不代表核心与依赖全部就绪，必须同时核对核心文件、CPU 架构、防火墙后端与 DNS 配置。

## 七、常见主流客户端排查速查表（基于本站档案）

以下速查表仅聚焦**客户端自身的已知特征与高频排障点**，全部来自本站 [客户端资料库](/clients/) 已核对档案；各软件的官方入口与完整说明请点击对应档案页查阅，安装前请自行核验发布者身份与文件完整性。

| 客户端 | 适用平台（档案记录） | 核心 / 配置焦点 | 高频排障重点 |
| --- | --- | --- | --- |
| [Clash Verge Rev](/clients/clash-verge-rev/) | Windows、macOS、Linux | Mihomo、Clash YAML、系统代理与 TUN | 开启系统代理不等于开启 TUN；异常退出需检查代理残留；TUN 失败重点查服务模式、权限与冲突虚拟网卡 |
| [v2rayN](/clients/v2rayn/) | Windows、macOS、Linux | Xray、sing-box 等多核心与节点管理 | 切核心后节点失效优先核对协议/TLS/传输参数差异；排查缺失运行库、安全软件隔离核心及端口占用 |
| [FlClash](/clients/flclash/) | Windows、Android、macOS、Linux | ClashMeta 跨平台规则管理 | 原仓库曾迁移（历史教程链接需复核新发布页与签名）；移动端注意后台省电与 VPN 互斥 |
| [Clash Party](/clients/clash-party/) | Windows（macOS/Linux 按发行版核对） | 原名 Mihomo Party，覆写与配置迁移 | 不能仅凭旧名判定停更；从旧名称版本升级迁移前先独立备份配置与覆写脚本 |
| [Clash Nyanpasu](/clients/clash-nyanpasu/) | Windows、macOS、Linux | 桌面配置增强与多内核 | 不能假设可无损复用其他 Clash 客户端的全部设置；订阅、偏好、覆写与内核参数需分层核对 |
| [Hiddify](/clients/hiddify/) | Windows、Android、iOS/iPadOS、macOS、Linux | sing-box、Xray 与跨平台多协议 | 自动节点选择依赖即时探测，不代表长期最优；多平台发行版功能边界略有差异 |
| [Karing](/clients/karing/) | Windows、Android、iOS/iPadOS、macOS、Linux | sing-box 系生态、多订阅与路由规则 | 支持 Clash 规则不等同于所有 Clash YAML 可直接无损使用；导入异常需分别查规则、配置解析与协议兼容 |
| [Clash Mi](/clients/clash-mi/) | Windows、Android、iOS/iPadOS、macOS、Linux | 跨平台 Mihomo 与 YAML | 与 Karing 是两个独立软件实体，不要混用教程、配置路径或排障结论 |
| [v2rayNG](/clients/v2rayng/) | Android | Xray 与 v2fly 核心 | 不要与桌面端 v2rayN 混为一谈；重点排查 APK 架构、VPN 槽位冲突与厂商后台冻结 |
| [Clash Meta for Android](/clients/clash-meta-for-android/) | Android | Mihomo/Meta 规则隧道 | 认准包名 `com.github.metacubex.clash.meta`；不要与旧 Clash for Android 混为一谈 |
| [NekoBox for Android](/clients/nekobox-android/) | Android（历史归档） | 历史维护状态提示 | 原项目已于 `2026-11-21` 归档，且资料记录同名商店版本风险警告；不建议无条件作为新装首选 |
| [sing-box（SFA/SFI/SFM/Desktop）](/clients/sing-box-android/) | Android / iOS / macOS / Windows / Linux | 官方图形客户端与原生 JSON | 图形客户端（[SFI](/clients/sing-box-ios/)、[SFM](/clients/sing-box-macos/)、[Desktop](/clients/sing-box-desktop/)）与命令行核心交付形态不同，不可混用安装命令；原生 JSON 与通用订阅格式需区分 |
| [Shadowrocket](/clients/shadowrocket/) | iOS/iPadOS | Apple 端规则代理与订阅 | 软件工具本身不含服务与节点；关注商店区域与开发者身份，排除后台扩展内存回收问题 |
| [Stash](/clients/stash/) | iOS/iPadOS（Apple TV 等以商店为准） | Clash 风格规则、策略组与覆写 | 支持 Clash 风格不等于完全兼容 Mihomo 全部字段；出现配置告警时逐项对照官方字段说明 |
| [Quantumult X](/clients/quantumult-x/) | iOS/iPadOS | 规则、请求重写、脚本与 DNS | 专用配置格式不能直接当作 Clash 订阅通用；审慎审核第三方重写脚本与证书，避免过多脚本触发内存回收 |
| [Surge Mac](/clients/surge-mac/) | macOS | 桌面网络调试与规则 | 官方说明非 Mac App Store 分发，须从官网核对；授权与 [Surge 5（iOS）](/clients/surge-ios/) 不可默认视作通用 |
| [v2rayA](/clients/v2raya/) | Linux、部分路由与网关（亦列 Win/macOS） | Web 管理、Xray 系与透明代理 | 无桌面环境部署需重点检查服务运行状态、管理端口访问范围、防火墙规则与透明代理回滚方案 |
| [OpenClash](/clients/openclash/) | OpenWrt | Mihomo/Clash 透明代理 | 插件、核心、架构、固件、防火墙与 DNS 六者相互独立影响；报错先看日志，避免盲改防火墙 |

想根据自己的设备和订阅格式重新核对是否选对了软件，可直接使用本站 [客户端兼容性筛选器](/tools/client-matcher/)，或前往 [Windows](/clients/windows/)、[macOS](/clients/macos/)、[Android](/clients/android/)、[iOS](/clients/ios/)、[Linux](/clients/linux/) 与 [路由器](/clients/router/) 平台分区查看。

## 八、客户端安全升级、迁移与备份核对清单

大版本更新或跨客户端迁移是故障高发期。按下面五步顺序操作，可以在出现异常时几分钟内回退到可工作状态。

### 第一步：升级前完成“四层备份”

1. **订阅与凭据层**：记录订阅 URL（当作密码保护，详见 [机场订阅安全保存](/guide/subscription/)）与后台入口。
2. **规则与覆写层**：导出本地分流规则、策略组覆写、脚本与忽略列表。
3. **核心参数层**：记录监听端口、TUN/增强模式、DNS 模式、IPv6 与出站绑定。
4. **版本基线层**：记下旧版本号及官方仓库，保留旧包便于回退。

### 第二步：核对项目状态与来源

- 检查是否更名、迁移或归档（如 `FlClash` 迁移、`Mihomo Party → Clash Party`、`NekoBox for Android` 归档警告）。
- 仅从官方发布页或正版商店获取，核对架构与 SHA-256 校验值，拒绝不明网盘包或魔改版。

### 第三步：干净退出后再切换

先关闭旧版系统代理与 TUN 并确认直连正常；彻底退出主程序与核心进程，停用旧版开机自启与服务模式，但暂留旧配置目录作为回退基线。

### 第四步：单变量验证

先只导入一条可用订阅并保持默认设置，先后验证系统代理与按需开启的 TUN；正常后再逐条恢复覆写规则，便于定位不兼容字段。

### 第五步：回退触发条件

一旦遇到核心持续崩溃、解析报错且无官方迁移说明、开启 TUN 引发系统或办公软件异常，或新版不可逆改写旧配置，立即停止试错并回退旧版。

## 九、提交脱敏反馈前应采集的最小排障信息

如果按照上述步骤仍无法解决，准备向客户端项目 Issue 或服务商客服反馈时，请务必先脱敏。下表列出“该提供什么”和“绝对不能泄露什么”。

| 建议采集并提供的信息 | 绝对不要截图或粘贴的敏感信息 |
| --- | --- |
| 操作系统与具体版本号（如 Windows 11 23H2、macOS 具体大版本、Android/iOS 版本） | 完整订阅 URL、Token、UUID、节点密码或私钥 |
| CPU 架构（x64 / ARM64 / Apple Silicon）与客户端具体版本号 | 服务商后台登录邮箱、账单截图、支付订单号与个人手机号 |
| 当前使用核心类型及版本（如 Mihomo / Xray / sing-box） | 未打码的公网真实 IP、公司内网域名、办公 OA 地址 |
| 接管模式（系统代理 / TUN / PAC / 环境变量）及是否与其他 VPN 并存 | 包含鉴权头的完整请求日志或抓包 `.har` 原始文件 |
| 复现步骤与关键报错原文（截取报错行即可，去除节点与地址） | 来源不明的在线诊断脚本输出或完整环境变量导出 |

提交前可以用本站 [脱敏问题反馈清单](/tools/feedback-checklist/) 自动检查是否漏掉关键字段或误贴隐私内容。

## 十、常见问题与直接答案

### 退出代理客户端后连国内网站都打不开，怎么最快恢复直连？

这种情况通常是客户端异常退出或强制结束时，没有把操作系统里的手动代理设置清空，流量仍被送往已经关闭的本地端口。最快办法是打开系统网络设置，关闭“手动代理服务器”或取消勾选 HTTP、HTTPS、SOCKS 代理并保存；如果无法进入图形界面，可通过 Windows 注册表/PowerShell 或 macOS 的 `networksetup` 命令关闭对应网络服务的代理开关。

### 开启系统代理和开启 TUN 模式有什么本质区别？

系统代理只在操作系统中登记一个本地代理地址，应用程序必须主动读取并遵循该设置，且通常只覆盖 HTTP/HTTPS 或部分 SOCKS TCP 流量；TUN 模式会创建虚拟网卡并修改路由表，在网络层接管绝大多数 TCP 与 UDP 流量，包括不遵循系统代理的命令行工具、游戏与桌面软件，但同时对权限、防火墙与多 VPN 共存更敏感。

### Windows 下代理客户端双击没反应或提示缺少运行库怎么办？

先核对安装包架构（x64 还是 ARM64）是否与系统一致，再检查杀毒软件是否误删了主程序或后台核心文件。如果是基于 WebView2 或桌面运行时的图形客户端，常见原因是缺失 Microsoft Edge WebView2 Runtime 或 Visual C++ 可再发行组件；从官方发行页核对系统要求并补齐对应组件后再启动，不要从第三方下载站获取单文件 DLL。

### macOS 提示应用已损坏或无法开启网络扩展怎么办？

未经过公证的开源客户端首次运行时常触发 Gatekeeper 拦截，应先确认安装包来源为官方发布页并核对校验信息，再决定是否在“系统设置 → 隐私与安全性”中手动放行。涉及 TUN 或增强模式的网络扩展被阻止时，需要在“登录项与扩展”或系统安全面板中允许对应开发者扩展，并避免同时安装多个同类网络过滤扩展。

### 电脑上同时安装了两个代理客户端会不会冲突？

即使不同时点亮开关，只要两个客户端配置了相同的默认监听端口（例如常见示例端口 7890）、开启了自启动服务模式或残留了虚拟网卡规则，就会发生端口占用、代理抢占或路由表相互覆盖。排查原则是同一时刻只保留一个客户端运行并接管流量，其余客户端彻底退出进程、关闭开机自启并卸载不使用的后台服务。

### 企业 VPN 或零信任客户端与个人代理客户端能否同时开启？

很多情况下无法直接并存，尤其是两方都启用全局 TUN 或抢占默认路由与 DNS 时，会导致内网域名无法解析、单点登录循环失败或整机断网。如果确实需要在办公环境中排查网络，应优先确认单位安全政策，切勿私自绕过管控；技术上冲突通常源自路由优先级、MTU 差异与企业防火墙的 TLS 检测机制。

### 同一个订阅节点在 Mihomo 系客户端能用，换到 Xray 或 sing-box 核心却失败是什么原因？

客户端只是外壳，真正建立连接的是底层核心。不同核心对协议分支、TLS 指纹、传输参数、字段命名与旧版语法的兼容边界并不完全相同，某个客户端“支持某协议家族”不代表支持所有变体参数。排查时应分别核对订阅格式、核心版本与具体协议参数，并在日志中查看是配置解析报错还是握手失败。

### 为什么手机上开启 VPN 权限后，锁屏或切到后台一段时间代理就自动断开？

Android 与 iOS 对后台常驻网络进程都有省电和内存限制。Android 侧重点检查电池优化白名单、自启动、后台锁卡与“始终开启的 VPN”设置；iOS 侧的网络扩展（Network Extension）存在严格的内存上限，规则集过于庞大、脚本过多或长期开启重度日志采集都可能触发系统回收导致断连。

### 升级或更换代理客户端前，必须备份哪些分层数据？

不能只复制一个界面截图或整目录覆盖。应把配置拆成四层单独备份：订阅地址与认证信息（注意脱敏保存）、个人本地覆写规则与脚本、核心高级参数（DNS、端口、TUN 选项）以及客户端界面偏好。同时核对项目是否已更名或迁移仓库，避免下载到历史归档版本或同名仿冒安装包。

### 已经重装了客户端，为什么问题还是原样没有解决？

常规卸载往往只删除程序本体，而不会清空用户配置目录、已安装的后台服务（Helper/Service）、系统代理残留以及虚拟网卡驱动。若要排除本地损坏，应先备份必要订阅信息，彻底退出并停止关联后台服务，清空系统代理与虚拟网卡残留，再用官方干净配置在单一变量下做最小化复测。

<div class="jcp-next-links">
  <a href="/clients/" class="jcp-next-card"><small>资料库</small>28 份客户端档案与入口核对</a>
  <a href="/tools/client-matcher/" class="jcp-next-card"><small>工具</small>客户端兼容性筛选器</a>
  <a href="/troubleshooting/dns/" class="jcp-next-card"><small>进阶排查</small>DNS 解析与部分应用失败</a>
  <a href="/tools/feedback-checklist/" class="jcp-next-card"><small>提交前</small>生成脱敏问题反馈清单</a>
</div>
