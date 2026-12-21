---
title: "HomeProxy客户端档案与订阅兼容说明"
seoTitle: "HomeProxy使用指南：平台支持、订阅管理与常见问题"
description: "HomeProxy是面向OpenWrt/ImmortalWrt环境（具体固件需核实）的网络配置与连接管理软件档案。本文重点研究sing-box路由代理、固件与架构，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目说明定位ImmortalWrt，明确ARM64/AMD64；不能将其描述为适配全部OpenWrt设备。"
dateModified: "2026-12-21"
dataStatus: "user_supplied"
reviewStatus: "needs_review"
sourceRef: "通用机场代理客户端大全与SEO_GEO_AEO知识库_V2.0.txt (L812-838)"
schemaType: "TechArticle"
faq:
  - q: "所有OpenWrt路由器都支持HomeProxy吗？"
    a: "不能保证。应检查固件分支、CPU架构、依赖包及项目支持范围，先备份再进行合法网络管理。"
  - q: "HomeProxy官方下载入口在哪里？"
    a: "本次核对的项目或产品页为`https://github.com/immortalwrt/homeproxy`。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。"
  - q: "HomeProxy能使用所有机场套餐吗？"
    a: "不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及HomeProxy当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。"
---

# HomeProxy：订阅管理、平台支持与兼容性档案

<div class="jcp-answer-box">
  <div class="jcp-answer-box-title">直接结论</div>
  <p>HomeProxy是面向OpenWrt/ImmortalWrt环境（具体固件需核实）的网络配置与连接管理软件档案。本文重点研究sing-box路由代理、固件与架构，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目说明定位ImmortalWrt，明确ARM64/AMD64；不能将其描述为适配全部OpenWrt设备。</p>
</div>

## 基础信息与官方入口

| 属性 | 资料记录 |
| --- | --- |
| 实体 ID | `homeproxy` |
| 平台范围 | OpenWrt/ImmortalWrt环境（具体固件需核实） |
| 独立研究方向 | sing-box路由代理、固件与架构 |
| 核心特征 | 项目说明定位ImmortalWrt，明确ARM64/AMD64；不能将其描述为适配全部OpenWrt设备。 |
| 官方项目入口 | [访问官方项目页](https://github.com/immortalwrt/homeproxy) |
| 资料检查说明 | 2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。 |

> 重要区分：第三方通用客户端是本地配置与连接管理软件，与机场服务本身互相独立。安装客户端不代表已获得网络服务，购买机场也不必然包含收费客户端授权。

## 订阅导入与维护建议

1. 导入订阅前先核对机场服务商是否明确提供该客户端或内核兼容的订阅格式。
2. 每次手动更新订阅或更换核心版本前，建议先在本地备份现有配置文件与自定义分流规则。
3. 切勿将包含令牌的订阅链接粘贴到来源不明的“在线订阅转换”网站或公开群聊。
4. 遇到单应用无法连接时，优先区分系统代理、TUN 模式和规则分流日志，不要直接重装软件。

所属平台专题：[路由器 / OpenWrt 客户端索引](/clients/router/)

## 常见问题与直接答案

### 所有OpenWrt路由器都支持HomeProxy吗？

不能保证。应检查固件分支、CPU架构、依赖包及项目支持范围，先备份再进行合法网络管理。

### HomeProxy官方下载入口在哪里？

本次核对的项目或产品页为`https://github.com/immortalwrt/homeproxy`。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

### HomeProxy能使用所有机场套餐吗？

不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及HomeProxy当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。


## 相关工具与文档

<div class="jcp-next-links">
  <a href="/tools/client-matcher/" class="jcp-next-card"><small>工具</small>客户端兼容性筛选器</a>
  <a href="/guide/subscription/" class="jcp-next-card"><small>手册</small>订阅地址与更新机制</a>
  <a href="/troubleshooting/client/" class="jcp-next-card"><small>排查</small>客户端与系统代理异常</a>
  <a href="/clients/" class="jcp-next-card"><small>返回</small>全部 28 份客户端档案</a>
</div>
