---
title: "隐私说明"
seoTitle: "隐私说明与本地工具数据处理原则"
description: "说明 jichangproxy.cc 全部交互工具的浏览器本地运行机制、不采集敏感凭据承诺、LocalStorage 可清除控制与第三方外链隐私边界。"
dateModified: "2026-12-21"
dataStatus: "verified"
reviewStatus: "needs_review"
sourceRef: "本站工具源码与静态部署配置"
---

# 隐私说明

<div class="jcp-answer-box">
  <div class="jcp-answer-box-title">直接答案</div>
  <p><strong>机场代理（<code>jichangproxy.cc</code>）</strong>为静态内容站点，<strong>不设立账号体系、不收集订阅链接、节点密码、Token、支付凭证或订单隐私</strong>。全部 8 款实用工具均在你的浏览器本地执行，只有你主动点击“保存到本地”时，脱敏配置才会写入当前浏览器的 <code>localStorage</code>。</p>
</div>

## 一、我们不收集的数据

- 不收集机场订阅 URL、节点配置文本、UUID/密码、Cookie 或 API 密钥。
- 不收集姓名、手机号、邮箱、身份证件、付款截图或真实订单号。
- 默认不上传你的流量账本、日历提醒或诊断树选择结果到任何后台服务器。

## 二、浏览器本地存储与控制

当你主动在 [订阅日历](/tools/subscription-calendar/) 等工具点击保存或切换推广链接开关时，仅以下键名会留在你的浏览器本地：

| 本地存储键名 | 用途 | 如何清除 |
| --- | --- | --- |
| `jcp_sub_calendar_v1` | 保存你填写的订阅日期与提醒偏好 | 在订阅日历页点击「清除记录」，或清理浏览器站点数据 |
| `jcp_affiliate_enabled` | 记录本地是否关闭推广入口展示 | 在浏览器控制台或站点存储设置中移除 |

> 提示：导入/导出的 JSON 与 ICS 文件仅保存在你本机设备，建议不要把真实订阅令牌填入自定义套餐名称字段。

## 三、外部链接与第三方服务

- 点击本站指向第三方服务商、客户端官方仓库或 Telegram（`@XXFF555333`）的外部链接后，将进入第三方网站，其隐私处理受对应平台自身政策约束。
- 含推广性质的链接均已明确标记 `rel="nofollow sponsored noopener"` 并附相邻佣金披露，详情见 [商业合作与推广链接披露](/disclosure/)。
- 本站未在公开页面嵌入隐藏采集脚本；若未来接入统计或云搜索服务，将同步更新本页面并标注生效日期。

## 四、联系与撤回说明

如对本站隐私边界或公开发布内容中的脱敏疏漏有疑问，请通过站长 Telegram（[@XXFF555333](https://t.me/XXFF555333)）联系，**请勿发送任何未打码的订阅地址或账户凭证**。
