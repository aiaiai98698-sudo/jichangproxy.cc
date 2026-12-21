#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Lossless source ingestion script for jichangproxy.cc.
Reads the 9 authorized TXT knowledge files + speedtest evidence pack + Guangsuyun screenshots.
Never modifies original source files; never embeds machine-local absolute paths in repo outputs.

Usage:
  SOURCE_BRANDS_DIR=/path/to/brands \
  SOURCE_SPEEDTEST_DIR=/path/to/speedtest \
  SOURCE_GSY_DIR=/path/to/gsy \
  python3 scripts/ingest/parse_sources.py
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import shutil
import struct
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

REPO_ROOT = Path(__file__).resolve().parents[2]
OUT_DIR = REPO_ROOT / "src" / "data" / "generated"
PUBLIC_EVIDENCE_DIR = REPO_ROOT / "docs" / "public" / "evidence"
REPORTS_DIR = REPO_ROOT / "reports"

COMMERCIAL_ORDER = [
    "光速云", "暮光加速", "飞猫云", "微风网络", "大佬云",
    "星岛梦", "极连云", "速界", "隐形人", "U1S1",
    "唯兔云", "光年梯", "快狸", "二猫云", "Roxi",
]

HISTORICAL_BRANDS = {"宇宙云", "灵动云", "浪网", "边缘节点"}

SPEEDTEST_SLUGS = {
    "SOGO云": "sogoyun",
    "U1S1": "u1s1",
    "二猫云": "ermaoyun",
    "飞猫云": "feimaoyun",
    "光年梯": "guangnianti",
    "光速云": "guangsuyun",
    "极连云": "jilianyun",
    "可信云": "kexinyun",
    "快狸": "kuaili",
    "灵猫网络": "lingmao",
    "全球云": "quanqiuyun",
    "速界": "sujie",
    "唯兔云": "weituyun",
    "星岛梦": "xingdaomeng",
    "一翻云": "yifanyun",
    "宇宙云": "yuzhouyun",
}

def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()

def image_dimensions(path: Path) -> tuple[int | None, int | None]:
    """Read PNG/JPEG width and height without external libraries."""
    data = path.read_bytes()
    if data[:8] == b"\x89PNG\r\n\x1a\n" and len(data) >= 24:
        w, h = struct.unpack(">II", data[16:24])
        return int(w), int(h)
    if data[:2] == b"\xff\xd8":
        i = 2
        while i < len(data) - 9:
            if data[i] != 0xFF:
                i += 1
                continue
            marker = data[i + 1]
            if marker in (0xC0, 0xC1, 0xC2):
                h, w = struct.unpack(">HH", data[i + 5:i + 9])
                return int(w), int(h)
            if marker in (0xD8, 0xD9) or 0xD0 <= marker <= 0xD7:
                i += 2
            else:
                seg_len = struct.unpack(">H", data[i + 2:i + 4])[0]
                i += 2 + seg_len
    return None, None

def find_file_by_keyword(directory: Path, keywords: list[str]) -> Path | None:
    for f in sorted(directory.iterdir()):
        if not f.is_file() or f.name.startswith("."):
            continue
        if all(k in f.name for k in keywords):
            return f
    return None

def clean_md(text: str) -> str:
    return re.sub(r"\s+", " ", text.strip())

def parse_price_value(raw: str) -> tuple[float | None, str]:
    s = raw.strip()
    currency = "CNY"
    if "$" in s or "USD" in s.upper():
        currency = "USD"
    m = re.search(r"(\d+(?:\.\d+)?)", s)
    return (float(m.group(1)) if m else None), currency

def parse_quota_value(raw: str) -> tuple[float | None, str | None, str | None]:
    """Return (amount, unit, embeddedPeriodNote)."""
    s = raw.strip()
    if not s or s in ("每月", "每年", "365天", "一次性", "-", "未知"):
        return None, None, s if s in ("每月", "每年", "365天", "一次性") else None
    embedded = None
    if "/月" in s or "每月" in s:
        embedded = "每月"
    elif "/年" in s or "每年" in s:
        embedded = "每年"
    m = re.search(r"(\d+(?:\.\d+)?)\s*(TB|TiB|GB|GiB|MB|G|T)\b", s, re.I)
    if not m:
        return None, None, embedded
    val = float(m.group(1))
    unit = m.group(2).upper()
    if unit == "G":
        unit = "GB"
    elif unit == "T":
        unit = "TB"
    return val, unit, embedded

def normalize_billing_period(raw: str) -> str:
    s = raw.strip()
    mapping = {
        "月付": "monthly",
        "季付": "quarterly",
        "半年付": "semi_annual",
        "年付": "annual",
        "1年": "one_year_raw",
        "两年付": "biennial",
        "三年付": "triennial",
        "一次性付费": "one_time",
        "一次性": "one_time",
    }
    return mapping.get(s, "unknown")

def normalize_quota_period(quota_raw: str, period_raw: str, billing_raw: str) -> tuple[str, str]:
    """Return (quotaPeriodNormalized, quotaResetMode)."""
    pr = period_raw.strip()
    qr = quota_raw.strip()
    if "原文未注明" in pr or not pr:
        return "unspecified", "unknown"
    if "一次性" in pr or "不过期" in pr:
        return "one_time_total", "none_one_time"
    if pr in ("每月", "每月重置"):
        if "/月" in qr:
            return "monthly", "periodic_unknown_anchor"
        return "monthly", "periodic_unknown_anchor"
    if pr == "365天":
        if "/月" in qr:
            return "conflict_monthly_vs_365d", "conflict"
        return "365_days_total", "fixed_365d"
    if pr == "1年":
        return "one_year_total", "none_fixed_year"
    if "每日" in pr:
        return "daily", "daily_unknown_anchor"
    return "unspecified", "unknown"

def parse_guangsuyun_special(path: Path) -> dict[str, Any]:
    lines = path.read_text(encoding="utf-8").splitlines()
    raw_text = "\n".join(lines)
    reg_m = re.search(r"https://sahude\.gsyvipaff\.com/#/\?code=keqgvT5Y", raw_text)
    coupon_m = re.search(r"优惠码[：:\s`*]+([A-Z0-9]+)", raw_text)
    plans = [
        {
            "planId": "gsy-special-snooker147",
            "name": "致敬斯诺克147永久套餐",
            "billingRaw": "一次性付费",
            "billingPeriod": "one_time",
            "billingAmount": 147,
            "currency": "CNY",
            "quotaAmount": 247,
            "quotaUnit": "GB",
            "quotaPeriodRaw": "247GB永久版（一次性）",
            "quotaPeriodNormalized": "one_time_total",
            "quotaResetMode": "none_one_time",
            "isOneTime": True,
            "isUnlimitedDuration": True,
            "discountPolicy": "不打折",
            "deviceLimit": "不限设备（品牌资料）",
            "lineNote": "原生稳定节点、单节点最高2.5Gbps（品牌资料标称）",
            "sourceFile": path.name,
            "sourceLines": "14-22",
            "status": "user_supplied",
        },
        {
            "planId": "gsy-special-lite",
            "name": "轻量版",
            "billingRaw": "年付",
            "billingPeriod": "annual",
            "billingAmount": 99,
            "currency": "CNY",
            "monthlyEquivalentNote": "99 ÷ 12 = 8.25 元/月（仅折算，需一次性年付99元）",
            "quotaAmount": 69,
            "quotaUnit": "GB",
            "quotaPeriodRaw": "每月",
            "quotaPeriodNormalized": "monthly",
            "quotaResetMode": "periodic_unknown_anchor",
            "isOneTime": False,
            "isUnlimitedDuration": False,
            "discountPolicy": "不打折",
            "deviceLimit": "不限设备（品牌资料）",
            "lineNote": "原生稳定节点（品牌资料）",
            "sourceFile": path.name,
            "sourceLines": "24-32",
            "status": "user_supplied",
        },
        {
            "planId": "gsy-special-speed",
            "name": "极速版",
            "billingRaw": "月付",
            "billingPeriod": "monthly",
            "billingAmount": 25,
            "currency": "CNY",
            "quotaAmount": 168,
            "quotaUnit": "GB",
            "quotaPeriodRaw": "每月",
            "quotaPeriodNormalized": "monthly",
            "quotaResetMode": "periodic_unknown_anchor",
            "isOneTime": False,
            "isUnlimitedDuration": False,
            "trafficMultiplier": "全节点 ×1（品牌资料）",
            "discountPolicy": "半年9折 / 年付8折 / 两年75折 / 三年7折（适用性以结算页核实为准）",
            "deviceLimit": "不限设备（品牌资料）",
            "lineNote": "全球IPLC、单节点最高2.5Gbps（品牌资料标称）；7×24运维",
            "sourceFile": path.name,
            "sourceLines": "34-43",
            "status": "user_supplied",
        },
        {
            "planId": "gsy-special-custom",
            "name": "定制版",
            "billingRaw": "月付",
            "billingPeriod": "monthly",
            "billingAmount": 680,
            "currency": "CNY",
            "quotaAmount": 500,
            "quotaUnit": "GB",
            "quotaPeriodRaw": "每月",
            "quotaPeriodNormalized": "monthly",
            "quotaResetMode": "periodic_unknown_anchor",
            "isOneTime": False,
            "isUnlimitedDuration": False,
            "discountPolicy": "半年9折 / 年付8折 / 两年75折 / 三年7折（需一对一确认）",
            "deviceLimit": "不限客户端数量，多端同时在线无门槛（品牌资料）",
            "lineNote": "按需独立部署、全IPLC专线接入、独享原生IP/独立带宽（需线下确认需求）",
            "sourceFile": path.name,
            "sourceLines": "45-55",
            "status": "user_supplied",
        },
    ]
    return {
        "brandId": "guangsuyun",
        "brandName": "光速云",
        "sourceFile": path.name,
        "lineCount": len(lines),
        "foundedYear": 2020,
        "foundedStatus": "vendor_reported",
        "couponCode": coupon_m.group(1) if coupon_m else "AMM",
        "couponConditions": "新人优惠券，具体折扣、适用套餐与有效期以实际结算核验为准（轻量版与致敬斯诺克147永久套餐注明不打折）",
        "paymentMethods": ["支付宝", "微信", "USDT"],
        "originalAffiliateUrl": reg_m.group(0) if reg_m else "https://sahude.gsyvipaff.com/#/?code=keqgvT5Y",
        "nodeCoverageRaw": "香港×20、台湾×5、日本×10、新加坡×10、美国×10、马来西亚×2、英国、法国、德国、土耳其、泰国、巴西等",
        "protocolsVendor": ["VLESS"],
        "routesVendor": ["IEPL专线", "企业级内网专线", "部分套餐IPLC"],
        "clientsVendor": ["自研客户端", "Clash（第三方订阅）", "Shadowrocket（第三方订阅）"],
        "specialPlans": plans,
        "historicalTextSpeedtest": {
            "observedDate": "2026-10-19",
            "timeSlot": "非晚高峰（原文标注）",
            "status": "historical",
            "verificationNote": "仅用户提供文字记录，无原始截图与完整测试环境，不得冒充本站独立实测或长期稳定性证明。",
            "rows": [
                {"region": "香港", "latencyMs": 22, "downloadMbps": 529},
                {"region": "台湾", "latencyMs": 41, "downloadMbps": 114},
                {"region": "新加坡", "latencyMs": 46, "downloadMbps": 387},
                {"region": "日本", "latencyMs": 57, "downloadMbps": 135},
                {"region": "美国", "latencyMs": 143, "downloadMbps": 18},
            ],
        },
        "tags": ["2020年运营", "IEPL专线", "VLESS", "年付低价", "AI工具", "流媒体", "自研客户端"],
    }

def parse_brands_file(path: Path) -> tuple[list[dict[str, Any]], list[dict[str, Any]], dict[str, Any]]:
    lines = path.read_text(encoding="utf-8").splitlines()
    brands: list[dict[str, Any]] = []
    raw_plans: list[dict[str, Any]] = []
    slug_map: dict[str, str] = {}

    # Parse top index table for canonical slug suggestions
    for line in lines[:77]:
        m = re.match(r"^\|\s*(\d+)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*`?(/brands/[^/`]+/?)`?\s*\|", line.strip())
        if m:
            name = m.group(2).strip()
            url = m.group(4).strip().strip("/")
            slug = url.split("/")[-1]
            slug_map[name] = slug

    # Split brand sections between ## 01｜ and ## 附录 A
    brand_starts: list[tuple[int, int, str, str]] = []
    appendix_start = len(lines)
    for idx, line in enumerate(lines):
        if line.startswith("## 附录 A"):
            appendix_start = idx
            break
        m = re.match(r"^##\s+(\d+)｜(.+?)\s*·\s*(.+?)\s*$", line.strip())
        if m:
            brand_starts.append((idx, int(m.group(1)), m.group(2).strip(), m.group(3).strip()))

    total_keywords = 0
    total_qas = 0
    conflict_rows: list[dict[str, Any]] = []

    for bi, (start_idx, num, name, tier_label) in enumerate(brand_starts):
        end_idx = brand_starts[bi + 1][0] if bi + 1 < len(brand_starts) else appendix_start
        chunk = lines[start_idx:end_idx]
        text = "\n".join(chunk)

        eid_m = re.search(r"\*\*实体 ID[：:]\*\*\s*`([^`]+)`", text)
        entity_id = eid_m.group(1).strip() if eid_m else slug_map.get(name, f"brand-{num}")
        slug = slug_map.get(name, entity_id)
        is_historical = name in HISTORICAL_BRANDS or "历史档案" in tier_label or "历史" in (chunk[2] if len(chunk) > 2 else "")
        commercial_rank = COMMERCIAL_ORDER.index(name) + 1 if name in COMMERCIAL_ORDER else None

        # Extract meta candidates
        def pick_line(prefix: str) -> str:
            for l in chunk:
                if prefix in l:
                    return clean_md(re.sub(r"^-\s*\*\*[^*]+\*\*\s*", "", l))
            return ""

        title_cand = pick_line("Title 候选：")
        h1_cand = pick_line("H1 候选：")
        desc_cand = pick_line("Meta Description 候选：")
        intent_cand = pick_line("核心搜索意图：")
        gain_cand = pick_line("信息增量：")

        # Section B Answer-First intro
        b_lines: list[str] = []
        in_sec = None
        for l in chunk:
            s = l.strip()
            if s.startswith("### "):
                in_sec = s[4:6].strip()
                continue
            if in_sec == "B." and s:
                b_lines.append(s)
        answer_first = "\n\n".join(b_lines)

        # Section C facts
        facts: list[dict[str, str]] = []
        in_c = False
        for l in chunk:
            s = l.strip()
            if s.startswith("### C."):
                in_c = True
                continue
            if s.startswith("### ") and in_c:
                in_c = False
            if in_c and s.startswith("|") and not s.startswith("|---") and not s.startswith("| 事实 ID"):
                cols = [c.strip() for c in s.strip("|").split("|")]
                if len(cols) >= 4:
                    facts.append({
                        "factId": cols[0].strip("`"),
                        "relation": cols[1],
                        "value": cols[2],
                        "status": cols[3],
                    })

        # Section D keywords (count comma-separated candidate keywords)
        kw_items: list[dict[str, str]] = []
        in_d = False
        for l in chunk:
            s = l.strip()
            if s.startswith("### D."):
                in_d = True
                continue
            if s.startswith("### ") and in_d:
                in_d = False
            if in_d and s.startswith("|") and not s.startswith("|---") and not s.startswith("| 搜索意图"):
                cols = [c.strip() for c in s.strip("|").split("|")]
                if len(cols) >= 3:
                    for kw in re.split(r"[、，,;；]+", cols[1]):
                        kw_clean = kw.strip()
                        if kw_clean:
                            kw_items.append({
                                "intent": cols[0],
                                "keyword": kw_clean,
                                "target": cols[2].strip("`"),
                            })
        total_keywords += len(kw_items)

        # Section F QAs
        qas: list[dict[str, str]] = []
        in_f = False
        cur_q: str | None = None
        cur_a_parts: list[str] = []
        for l in chunk:
            s = l.strip()
            if s.startswith("### F."):
                in_f = True
                continue
            if s.startswith("### ") and in_f:
                if cur_q:
                    qas.append({"question": cur_q, "answer": " ".join(cur_a_parts).strip()})
                cur_q = None
                cur_a_parts = []
                in_f = False
            if in_f:
                qm = re.match(r"^\*\*Q\d+\.\s*(.+?)\*\*$", s)
                if qm:
                    if cur_q:
                        qas.append({"question": cur_q, "answer": " ".join(cur_a_parts).strip()})
                    cur_q = qm.group(1).strip()
                    cur_a_parts = []
                elif cur_q and s:
                    cur_a_parts.append(s)
        if cur_q:
            qas.append({"question": cur_q, "answer": " ".join(cur_a_parts).strip()})
        total_qas += len(qas)

        # Section E price examples
        price_examples: list[str] = []
        in_e = False
        for l in chunk:
            s = l.strip()
            if s.startswith("### E."):
                in_e = True
                continue
            if s.startswith("### ") and in_e:
                in_e = False
            if in_e and s.startswith("- "):
                price_examples.append(s[2:].strip())

        # Extract registration URLs & coupons from Section C or H
        reg_urls = []
        for l in chunk:
            if "注册链接" in l or "邀请链接" in l or "入口" in l:
                for u in re.findall(r"https?://[^\s`）)，。；;>]+", l):
                    if u not in reg_urls:
                        reg_urls.append(u)
        primary_url = reg_urls[0] if reg_urls else None
        # Also pull explicit `注册链接` from Section H
        reg_line_m = re.search(r"\*\*注册链接[：:]\*\*\s*`?([^`\n]+)`?", text)
        if reg_line_m:
            raw_reg = reg_line_m.group(1).strip()
            if raw_reg.startswith("http"):
                primary_url = raw_reg

        coupon_m = re.search(r"优惠码[：:\s`*]*([A-Za-z0-9_-]{2,20})", text)
        coupon = coupon_m.group(1) if coupon_m and coupon_m.group(1).lower() not in ("未核实", "无") else None

        # Extract raw price table rows inside this brand (exact ¥/￥ check)
        brand_plan_ids: list[str] = []
        p_idx = 0
        for offset, l in enumerate(chunk):
            s = l.strip()
            line_no = start_idx + offset + 1
            if s.startswith("|") and ("¥" in s or "￥" in s):
                p_idx += 1
                cols = [c.strip() for c in s.strip("|").split("|")]
                plan_name = cols[0] if len(cols) > 0 else ""
                billing_raw = cols[1] if len(cols) > 1 else ""
                price_raw = cols[2] if len(cols) > 2 else ""

                # Handle malformed 4-column rows (e.g., missing quota column in 灵动云 / 浪网)
                is_malformed = len(cols) < 5
                if is_malformed:
                    quota_raw = ""
                    period_raw = cols[3] if len(cols) > 3 else ""
                else:
                    quota_raw = cols[3]
                    period_raw = cols[4]

                amount, currency = parse_price_value(price_raw)
                q_amount, q_unit, q_embedded = parse_quota_value(quota_raw)
                billing_norm = normalize_billing_period(billing_raw)
                qp_norm, reset_mode = normalize_quota_period(quota_raw, period_raw, billing_raw)

                conflict_note = None
                if is_malformed:
                    conflict_note = f"原始表格仅{len(cols)}列，缺失流量额度字段，已保留原行待人工复核"
                elif qp_norm == "conflict_monthly_vs_365d":
                    conflict_note = f"流量字段({quota_raw})与周期字段({period_raw})存在口径冲突（按月vs365天），不可自动推断"
                elif billing_raw == "年付" and qp_norm == "unspecified":
                    conflict_note = f"年付套餐未注明流量重置周期({period_raw})，不得推断为每月重置"
                elif billing_raw == "1年":
                    conflict_note = "原始计费方式写作“1年”，单独归类核对，不自动混入41条“年付”记录"

                plan_id = f"{entity_id}-plan-{p_idx:02d}"
                brand_plan_ids.append(plan_id)
                plan_obj = {
                    "planId": plan_id,
                    "brandId": entity_id,
                    "brandName": name,
                    "brandRank": num,
                    "commercialRank": commercial_rank,
                    "isHistorical": is_historical,
                    "name": plan_name,
                    "billingRaw": billing_raw,
                    "billingPeriod": billing_norm,
                    "priceRaw": price_raw,
                    "billingAmount": amount,
                    "currency": currency,
                    "quotaRaw": quota_raw if not is_malformed else None,
                    "quotaAmount": q_amount,
                    "quotaUnit": q_unit,
                    "quotaEmbeddedPeriod": q_embedded,
                    "quotaPeriodRaw": period_raw or None,
                    "quotaPeriodNormalized": qp_norm,
                    "quotaResetMode": reset_mode,
                    "isOneTime": billing_norm == "one_time",
                    "isMalformed": is_malformed,
                    "rawColumnCount": len(cols),
                    "rawRow": s,
                    "conflictNote": conflict_note,
                    "sourceFile": path.name,
                    "sourceLine": line_no,
                    "status": "conflict" if conflict_note else ("historical" if is_historical else "user_supplied"),
                }
                raw_plans.append(plan_obj)
                if conflict_note:
                    conflict_rows.append({
                        "planId": plan_id,
                        "brandName": name,
                        "line": line_no,
                        "reason": conflict_note,
                        "rawRow": s,
                    })

        # Extract Section H extra network / ai / intro notes
        def get_fact(fid_suffix: str) -> str:
            for f in facts:
                if f["factId"].endswith(fid_suffix):
                    return f["value"]
            return ""

        brands.append({
            "brandId": entity_id,
            "slug": slug,
            "name": name,
            "archiveIndex": num,
            "tierLabel": tier_label,
            "commercialRank": commercial_rank,
            "isFeatured": commercial_rank == 1,
            "isRecommended": commercial_rank is not None,
            "isHistorical": is_historical,
            "canonicalUrl": f"/brands/{slug}/",
            "titleCandidate": title_cand.replace("{{SITE_NAME}}", "机场代理"),
            "h1Candidate": h1_cand,
            "metaDescriptionCandidate": desc_cand,
            "coreIntent": intent_cand,
            "informationGain": gain_cand,
            "answerFirst": answer_first,
            "plansSummary": get_fact("-plans"),
            "networkSummary": get_fact("-network"),
            "clientSummary": get_fact("-client"),
            "scenarioSummary": get_fact("-scenario"),
            "compareSummary": get_fact("-compare"),
            "limitsSummary": get_fact("-limits"),
            "offerSummary": get_fact("-offer"),
            "performanceSummary": get_fact("-performance"),
            "availabilitySummary": get_fact("-availability"),
            "primaryUrl": primary_url,
            "allCandidateUrls": reg_urls,
            "couponCode": coupon,
            "priceExamples": price_examples,
            "planIds": brand_plan_ids,
            "planCount": len(brand_plan_ids),
            "facts": facts,
            "keywords": kw_items,
            "qas": qas,
            "sourceFile": path.name,
            "sourceLines": f"{start_idx + 1}-{end_idx}",
            "dataStatus": "historical" if is_historical else "user_supplied",
            "reviewStatus": "needs_review",
        })

    # Compute audit stats
    bc_counter = Counter(p["billingRaw"] for p in raw_plans)
    annual_rows = [p for p in raw_plans if p["billingRaw"] == "年付"]
    annual_period_counter = Counter(p["quotaPeriodRaw"] for p in annual_rows)
    malformed_rows = [p for p in raw_plans if p["isMalformed"]]
    one_year_rows = [p for p in raw_plans if p["billingRaw"] == "1年"]

    audit = {
        "sourceFile": path.name,
        "generatedAt": datetime.now(timezone.utc).isoformat()[:10],
        "brandCount": len(brands),
        "commercialRecommendedCount": sum(1 for b in brands if b["isRecommended"]),
        "historicalBrandCount": sum(1 for b in brands if b["isHistorical"]),
        "rawPriceRowCount": len(raw_plans),
        "keywordCandidateCount": total_keywords,
        "qaCount": total_qas,
        "billingCycleBreakdown": dict(bc_counter),
        "annualStrictCount": len(annual_rows),
        "annualQuotaPeriodBreakdown": {str(k): v for k, v in annual_period_counter.items()},
        "oneYearSeparateCount": len(one_year_rows),
        "malformedRowCount": len(malformed_rows),
        "conflictRowCount": len(conflict_rows),
        "conflicts": conflict_rows,
        "referenceCheck": {
            "expectedBrands": 34,
            "actualBrands": len(brands),
            "expectedCommercial": 15,
            "actualCommercial": sum(1 for b in brands if b["isRecommended"]),
            "expectedRawPriceRows": 231,
            "actualRawPriceRows": len(raw_plans),
            "expectedAnnualStrict": 41,
            "actualAnnualStrict": len(annual_rows),
            "expectedKeywords": 816,
            "actualKeywords": total_keywords,
            "expectedQAs": 204,
            "actualQAs": total_qas,
        },
    }
    return brands, raw_plans, audit

def parse_clients_file(path: Path) -> list[dict[str, Any]]:
    lines = path.read_text(encoding="utf-8").splitlines()
    clients: list[dict[str, Any]] = []
    block_starts: list[int] = []
    end_idx = len(lines)
    for i, l in enumerate(lines):
        if re.match(r"^05｜", l.strip()):
            end_idx = i
            break
        if re.match(r"^04\.\d+｜", l.strip()):
            block_starts.append(i)

    for bi, st in enumerate(block_starts):
        en = block_starts[bi + 1] if bi + 1 < len(block_starts) else end_idx
        chunk = lines[st:en]
        def field(prefix: str) -> str:
            for l in chunk:
                s = l.strip()
                if s.startswith(prefix):
                    return s[len(prefix):].strip()
            return ""
        cid = field("客户端ID：")
        name = field("名称/别名：")
        platforms_raw = field("平台范围：")
        url = field("官方项目/产品入口：")
        check_note = field("资料检查：")
        features = field("功能事实与更新：")
        research_focus = field("独立研究方向：")
        answer_first = field("Answer-First介绍：")
        keywords_raw = field("搜索关键词（12组候选）：")
        intent = field("搜索意图：")
        canonical = f"/clients/{cid}/" if cid else "/clients/"
        qas = []
        for idx, l in enumerate(chunk):
            s = l.strip()
            if s.startswith("AEO问答"):
                q = re.sub(r"^AEO问答[^：:]*[：:]\s*", "", s)
                a = chunk[idx + 1].strip() if idx + 1 < len(chunk) else ""
                a = re.sub(r"^答[：:]\s*", "", a)
                qas.append({"question": q, "answer": a})
        platforms = []
        for p_key, p_label in [
            ("Windows", "windows"), ("Android", "android"), ("iOS", "ios"),
            ("macOS", "macos"), ("Linux", "linux"), ("OpenWrt", "router"),
            ("路由", "router"),
        ]:
            if p_key.lower() in platforms_raw.lower() and p_label not in platforms:
                platforms.append(p_label)
        clients.append({
            "clientId": cid,
            "name": name,
            "platformsRaw": platforms_raw,
            "platformSlugs": platforms,
            "officialUrl": url,
            "checkNote": check_note,
            "features": features,
            "researchFocus": research_focus,
            "answerFirst": answer_first,
            "keywords": [k.strip() for k in re.split(r"[；;]+", keywords_raw) if k.strip()],
            "searchIntent": intent,
            "qas": qas,
            "canonicalUrl": canonical,
            "sourceFile": path.name,
            "sourceLines": f"{st + 1}-{en}",
            "status": "user_supplied",
        })
    return clients

def parse_ai_tools_file(path: Path) -> list[dict[str, Any]]:
    lines = path.read_text(encoding="utf-8").splitlines()
    starts = [i for i, l in enumerate(lines) if re.match(r"^=====\s*AI-\d+｜", l.strip())]
    tools: list[dict[str, Any]] = []
    for bi, st in enumerate(starts):
        en = starts[bi + 1] if bi + 1 < len(starts) else len(lines)
        head = lines[st].strip()
        m = re.match(r"^=====\s*(AI-\d+)｜(.+?)\s*=====$", head)
        code = m.group(1) if m else f"AI-{bi+1:03d}"
        name = m.group(2).strip() if m else head
        chunk = lines[st:en]
        def fval(prefix: str) -> str:
            for l in chunk:
                s = l.strip()
                if s.startswith(prefix):
                    return s[len(prefix):].strip()
            return ""
        eid = fval("实体ID：")
        category = fval("分类：")
        provider = fval("提供方：")
        entry = fval("入口：")
        status_note = fval("状态：")
        desc = fval("Description：")
        keywords_raw = fval("关键词候选（12组）：")
        limits = fval("实际限制：")
        tools.append({
            "code": code,
            "entityId": eid or code.lower(),
            "name": name,
            "category": category,
            "provider": provider,
            "officialUrl": entry,
            "statusNote": status_note,
            "summary": desc,
            "limits": limits,
            "keywords": [k.strip() for k in re.split(r"[、，,;；]+", keywords_raw) if k.strip()],
            "isHistorical": "历史" in name or "历史" in status_note,
            "sourceFile": path.name,
            "sourceLines": f"{st + 1}-{en}",
        })
    return tools

def parse_free_resources_file(path: Path) -> list[dict[str, Any]]:
    lines = path.read_text(encoding="utf-8").splitlines()
    starts = [i for i, l in enumerate(lines) if re.match(r"^###\s+FR-\d+｜", l.strip())]
    resources: list[dict[str, Any]] = []
    for bi, st in enumerate(starts):
        en = starts[bi + 1] if bi + 1 < len(starts) else len(lines)
        head = lines[st].strip()
        m = re.match(r"^###\s+(FR-\d+)｜(.+?)$", head)
        code = m.group(1) if m else f"FR-{bi+1:03d}"
        name = m.group(2).strip() if m else head
        chunk = lines[st:en]
        def fval(prefix: str) -> str:
            for l in chunk:
                s = l.strip()
                if s.startswith(prefix):
                    return s[len(prefix):].strip()
            return ""
        meta = fval("资源ID：")
        rid_m = re.search(r"^([^；]+)", meta)
        prov_m = re.search(r"提供方：([^；]+)", meta)
        cat_m = re.search(r"所属分类：([^；]+)", meta)
        plat_m = re.search(r"访问平台：([^；。]+)", meta)
        resources.append({
            "code": code,
            "resourceId": rid_m.group(1).strip() if rid_m else code.lower(),
            "name": name,
            "provider": prov_m.group(1).strip() if prov_m else "",
            "category": cat_m.group(1).strip() if cat_m else "",
            "platform": plat_m.group(1).strip() if plat_m else "",
            "officialUrl": fval("官方入口："),
            "freeType": fval("免费类型：").rstrip("。"),
            "summary": fval("Answer-First介绍："),
            "limits": fval("使用条件与限制："),
            "sourceFile": path.name,
            "sourceLines": f"{st + 1}-{en}",
        })
    return resources

def parse_short_drama_file(path: Path) -> list[dict[str, Any]]:
    lines = path.read_text(encoding="utf-8").splitlines()
    starts = [i for i, l in enumerate(lines) if re.match(r"^SD-\d+｜", l.strip())]
    tools: list[dict[str, Any]] = []
    for bi, st in enumerate(starts):
        en = starts[bi + 1] if bi + 1 < len(starts) else len(lines)
        head = lines[st].strip()
        m = re.match(r"^(SD-\d+)｜(.+?)$", head)
        code = m.group(1) if m else f"SD-{bi+1:03d}"
        name = m.group(2).strip() if m else head
        chunk = lines[st:en]
        def fval(prefix: str) -> str:
            for l in chunk:
                s = l.strip()
                if s.startswith(prefix):
                    return s[len(prefix):].strip()
            return ""
        meta = fval("分类：")
        cat = meta.split("；")[0].strip() if meta else ""
        ptype = meta.split("产品类型：")[1].strip() if "产品类型：" in meta else ""
        status_line = fval("资料状态：")
        src_status = status_line.split("；")[0].strip() if status_line else "unknown"
        tools.append({
            "code": code,
            "name": name,
            "category": cat,
            "productType": ptype,
            "officialUrl": fval("官方或候选入口："),
            "sourceStatus": src_status,
            "summary": fval("核心定位："),
            "limits": fval("使用条件与限制："),
            "sourceFile": path.name,
            "sourceLines": f"{st + 1}-{en}",
        })
    return tools

def build_cross_entity_map(
    ai_tools: list[dict[str, Any]],
    free_resources: list[dict[str, Any]],
    short_drama: list[dict[str, Any]],
) -> dict[str, Any]:
    def norm(s: str) -> str:
        s = re.sub(r"\s+", "", s.lower())
        s = re.sub(r"(free|ai|kling|hailuo|wan|短剧工作室)$", "", s)
        return s

    ai_by_norm = {norm(t["name"]): t for t in ai_tools}
    overlaps = []
    for sd in short_drama:
        key = norm(sd["name"])
        if key in ai_by_norm:
            overlaps.append({
                "canonicalEntityId": ai_by_norm[key]["entityId"],
                "primaryName": ai_by_norm[key]["name"],
                "primarySource": ai_by_norm[key]["code"],
                "mappedFrom": sd["code"],
                "mappedName": sd["name"],
                "relation": "short_drama_role",
            })
    fr_overlaps = []
    for fr in free_resources:
        key = norm(fr["name"])
        if key in ai_by_norm:
            fr_overlaps.append({
                "canonicalEntityId": ai_by_norm[key]["entityId"],
                "primaryName": ai_by_norm[key]["name"],
                "primarySource": ai_by_norm[key]["code"],
                "mappedFrom": fr["code"],
                "mappedName": fr["name"],
                "relation": "free_entry_ref",
            })
    return {
        "aiToolCount": len(ai_tools),
        "freeResourceCount": len(free_resources),
        "shortDramaToolCount": len(short_drama),
        "aiToShortDramaOverlaps": overlaps,
        "aiToFreeResourceOverlaps": fr_overlaps,
        "dedupRule": "产品、模型、工作室、API与软件版本分别建模；即梦≠Seedance、Flow≠Veo、剪映≠CapCut权益。仅同一产品复用主实体ID。",
    }

def ingest_images(speedtest_dir: Path | None, gsy_dir: Path | None) -> dict[str, Any]:
    result: dict[str, Any] = {
        "schemaVersion": "1.0",
        "batchId": "speedtest-2026-08-11-cst",
        "measurementDate": "2026-08-11",
        "measurementTimezone": "Asia/Shanghai",
        "dataStatus": "measured",
        "reviewStatus": "review-required",
        "commonLimitations": [
            "单日快照，不同品牌测试时间不同",
            "不是受控条件下的跨品牌横向排名",
            "不包含 AI 或流媒体解锁测试",
            "不能证明长期稳定性或晚高峰持续表现",
            "未附带原始机器可读 CSV/JSON 数值",
        ],
        "speedtestAssets": [],
        "extraSpeedtestAssets": [],
        "guangsuyunScreenshots": [],
    }

    if speedtest_dir and speedtest_dir.is_dir():
        dest = PUBLIC_EVIDENCE_DIR / "speedtest-2026-08-11"
        dest.mkdir(parents=True, exist_ok=True)
        manifest_path = speedtest_dir / "speedtest-manifest.json"
        if manifest_path.is_file():
            manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
            for item in manifest.get("assets", []):
                src = speedtest_dir / item["file"]
                if not src.is_file():
                    continue
                slug = SPEEDTEST_SLUGS.get(item["brand"], "brand")
                out_name = f"{slug}-2026-08-11.png"
                shutil.copy2(src, dest / out_name)
                w, h = image_dimensions(src)
                result["speedtestAssets"].append({
                    "brand": item["brand"],
                    "brandSlug": slug,
                    "originalFile": item["file"],
                    "publicUrl": f"/evidence/speedtest-2026-08-11/{out_name}",
                    "testedAt": item["testedAt"],
                    "protocolDisplayed": item["protocolDisplayed"],
                    "toolFamily": item["toolFamily"],
                    "dateConfidence": item["dateConfidence"],
                    "reviewNote": item.get("reviewNote"),
                    "width": w,
                    "height": h,
                    "sizeBytes": src.stat().st_size,
                    "sha256": sha256_file(src),
                    "dataStatus": "measured",
                    "reviewStatus": "review-required",
                })
        # Copy extra wuyoulink JPGs cleanly
        for idx, extra_name in enumerate(["无忧链接.jpg", "无忧链接2.jpg"], 1):
            src = speedtest_dir / extra_name
            if src.is_file():
                out_name = f"wuyoulink-extra-{idx}.jpg"
                shutil.copy2(src, dest / out_name)
                w, h = image_dimensions(src)
                result["extraSpeedtestAssets"].append({
                    "brand": "无忧链接",
                    "originalFile": extra_name,
                    "publicUrl": f"/evidence/speedtest-2026-08-11/{out_name}",
                    "width": w,
                    "height": h,
                    "sizeBytes": src.stat().st_size,
                    "sha256": sha256_file(src),
                    "note": "资料包附带补充截图，未列入16家主 manifest，待人工核对日期与环境。",
                    "reviewStatus": "review-required",
                })

    if gsy_dir and gsy_dir.is_dir():
        dest = PUBLIC_EVIDENCE_DIR / "guangsuyun"
        dest.mkdir(parents=True, exist_ok=True)
        files = sorted(f for f in gsy_dir.iterdir() if f.is_file() and f.suffix.lower() in (".jpg", ".jpeg", ".png"))
        captions = {
            "photo_2026-08-19_12-13-01.jpg": "光速云节点测速与流媒体/AI检测截图（Shadowsocks，62节点；原图页脚标注 喵速=SC-2.3.1 长沙电信@2Gbps）",
            "photo_2026-08-19_12-13-50.jpg": "光速云补充测试截图 2（原始文件归档，待人工逐项核对测试条件）",
            "photo_2026-08-19_12-13-58.jpg": "光速云补充测试截图 3（原始文件归档，待人工逐项核对测试条件）",
            "photo_2026-08-19_12-18-40.jpg": "光速云基础流媒体与AI检测截图（VLESS / AnyTLS，70节点；原图页脚标注 喵速=4.7.0 珠海联通9Gbps单线程）",
            "photo_2026-08-19_12-20-10.jpg": "光速云补充测试截图 5（原始文件归档，待人工逐项核对测试条件）",
        }
        for idx, src in enumerate(files, 1):
            out_name = f"guangsuyun-test-{idx:02d}{src.suffix.lower()}"
            shutil.copy2(src, dest / out_name)
            w, h = image_dimensions(src)
            result["guangsuyunScreenshots"].append({
                "id": f"gsy-img-{idx:02d}",
                "originalFile": src.name,
                "publicUrl": f"/evidence/guangsuyun/{out_name}",
                "caption": captions.get(src.name, f"光速云补充测试图 {idx}（待人工复核）"),
                "width": w,
                "height": h,
                "sizeBytes": src.stat().st_size,
                "sha256": sha256_file(src),
                "dataStatus": "user_supplied",
                "reviewStatus": "review-required",
                "note": "原图含第三方测速工具水印，未改变原图数值与署名；非本站独立实测，仅作特定时间点证据参考。",
            })
    return result

def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--brands-dir", default=os.environ.get("SOURCE_BRANDS_DIR", ""))
    parser.add_argument("--speedtest-dir", default=os.environ.get("SOURCE_SPEEDTEST_DIR", ""))
    parser.add_argument("--gsy-dir", default=os.environ.get("SOURCE_GSY_DIR", ""))
    args = parser.parse_args()

    if not args.brands_dir:
        raise SystemExit("Please pass --brands-dir or set SOURCE_BRANDS_DIR")

    brands_dir = Path(args.brands_dir)
    speedtest_dir = Path(args.speedtest_dir) if args.speedtest_dir else None
    gsy_dir = Path(args.gsy_dir) if args.gsy_dir else None

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    REPORTS_DIR.mkdir(parents=True, exist_ok=True)

    f_gsy = find_file_by_keyword(brands_dir, ["光速云"])
    f_brands = find_file_by_keyword(brands_dir, ["推广机场品牌清单"])
    f_charts = find_file_by_keyword(brands_dir, ["图表样式"])
    f_clients = find_file_by_keyword(brands_dir, ["客户端大全"])
    f_ai = find_file_by_keyword(brands_dir, ["通用AI工具大全"])
    f_free = find_file_by_keyword(brands_dir, ["免费资源分享大全"])
    f_short = find_file_by_keyword(brands_dir, ["AI短剧与AI漫剧"])
    f_matrix = find_file_by_keyword(brands_dir, ["内容矩阵生产系统"])
    f_fusion = find_file_by_keyword(brands_dir, ["融合补充指令"])

    source_files = [
        ("SRC-01", "光速云主推专项资料", "V1", "brand_featured", f_gsy, "2026-11-30", "部分可公开（需商业披露与状态标注）", "user_supplied"),
        ("SRC-02", "推广机场品牌清单增强版", "V2.2", "brand_database", f_brands, "2026-12-09", "结构化公开（原始H节归档与内部模板不公开）", "user_supplied"),
        ("SRC-03", "机场品牌图表样式规范", "V2.0", "visual_spec", f_charts, "2026-12-09", "仅内部执行规范，不直接全文公开", "editorial_spec"),
        ("SRC-04", "通用机场代理客户端知识库", "V2.0", "client_database", f_clients, "2026-12-09", "结构化公开（原始备份与模板不公开）", "user_supplied"),
        ("SRC-05", "通用AI工具知识库", "V1.0", "ai_database", f_ai, "2026-12-09", "实体底座入库，按需关联公开", "user_supplied"),
        ("SRC-06", "通用免费资源分享知识库", "V1.0", "resource_database", f_free, "2026-12-09", "实体底座入库，按需关联公开", "user_supplied"),
        ("SRC-07", "通用AI短剧与AI漫剧知识库", "V1.0", "short_drama_database", f_short, "2026-12-11", "实体底座入库，按专题边界公开", "user_supplied"),
        ("SRC-08", "通用全站内容矩阵生产系统", "V3.0", "content_spec", f_matrix, "2026-12-11", "仅内部执行规范，不直接全文公开", "editorial_spec"),
        ("SRC-09", "八份知识资料融合补充指令", "V2.0", "fusion_spec", f_fusion, "2026-12-11", "仅内部执行规范，不直接全文公开", "editorial_spec"),
    ]

    assert f_gsy and f_brands and f_clients and f_ai and f_free and f_short, "Missing one or more required source TXT files"

    gsy_data = parse_guangsuyun_special(f_gsy)
    brands, raw_plans, plan_audit = parse_brands_file(f_brands)
    clients = parse_clients_file(f_clients)
    ai_tools = parse_ai_tools_file(f_ai)
    free_resources = parse_free_resources_file(f_free)
    short_drama = parse_short_drama_file(f_short)
    entity_map = build_cross_entity_map(ai_tools, free_resources, short_drama)
    evidence = ingest_images(speedtest_dir, gsy_dir)

    manifest_entries = []
    entity_counts = {
        "SRC-01": 4,
        "SRC-02": len(brands),
        "SRC-03": 12,
        "SRC-04": len(clients),
        "SRC-05": len(ai_tools),
        "SRC-06": len(free_resources),
        "SRC-07": len(short_drama),
        "SRC-08": 1,
        "SRC-09": 1,
    }
    for sid, label, ver, cat, fp, doc_date, pub_scope, ev_level in source_files:
        if fp and fp.is_file():
            lc = len(fp.read_text(encoding="utf-8").splitlines())
            manifest_entries.append({
                "sourceId": sid,
                "label": label,
                "fileName": fp.name,
                "version": ver,
                "category": cat,
                "sizeBytes": fp.stat().st_size,
                "lineCount": lc,
                "sha256": sha256_file(fp),
                "sourceDate": doc_date,
                "extractStatus": "extracted",
                "entityCount": entity_counts.get(sid, 0),
                "publicScope": pub_scope,
                "evidenceLevel": ev_level,
                "lastProcessedAt": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
            })

    source_manifest = {
        "processedAt": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
        "note": "仅记录文件名、版本、校验摘要与提取统计，不保存本机绝对路径，原始TXT保持只读未改动。",
        "sources": manifest_entries,
        "evidencePack": {
            "speedtestAssetCount": len(evidence["speedtestAssets"]),
            "extraSpeedtestCount": len(evidence["extraSpeedtestAssets"]),
            "guangsuyunScreenshotCount": len(evidence["guangsuyunScreenshots"]),
        },
        "reconciliation": plan_audit["referenceCheck"],
        "extraCounts": {
            "clients": len(clients),
            "aiTools": len(ai_tools),
            "freeResources": len(free_resources),
            "shortDramaTools": len(short_drama),
        },
    }

    def write_json(name: str, data: Any) -> None:
        (OUT_DIR / name).write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")

    write_json("source-manifest.json", source_manifest)
    write_json("guangsuyun.json", gsy_data)
    write_json("brands.json", brands)
    write_json("raw-plans.json", raw_plans)
    write_json("plan-audit.json", plan_audit)
    write_json("clients.json", clients)
    write_json("ai-tools.json", ai_tools)
    write_json("free-resources.json", free_resources)
    write_json("short-drama-tools.json", short_drama)
    write_json("entity-map.json", entity_map)
    write_json("speedtest-evidence.json", evidence)

    print("Ingestion complete!")
    print(f"  Brands: {len(brands)} (recommended: {plan_audit['commercialRecommendedCount']}, historical: {plan_audit['historicalBrandCount']})")
    print(f"  Raw price rows: {len(raw_plans)} | annual strict: {plan_audit['annualStrictCount']} | 1年: {plan_audit['oneYearSeparateCount']} | malformed: {plan_audit['malformedRowCount']}")
    print(f"  Keywords: {plan_audit['keywordCandidateCount']} | QAs: {plan_audit['qaCount']}")
    print(f"  Clients: {len(clients)} | AI tools: {len(ai_tools)} | Free resources: {len(free_resources)} | Short drama: {len(short_drama)}")
    print(f"  Overlaps AI->ShortDrama: {len(entity_map['aiToShortDramaOverlaps'])} | AI->FreeRes: {len(entity_map['aiToFreeResourceOverlaps'])}")
    print(f"  Speedtest PNGs: {len(evidence['speedtestAssets'])} | Extra: {len(evidence['extraSpeedtestAssets'])} | GSY shots: {len(evidence['guangsuyunScreenshots'])}")

if __name__ == "__main__":
    main()
