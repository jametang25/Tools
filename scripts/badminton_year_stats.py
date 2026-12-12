#!/usr/bin/env python3
"""Parse 高手羽毛球 WeChat relay export → attendance, squad, schedules."""

from __future__ import annotations

import json
import re
from collections import Counter, defaultdict
from pathlib import Path

SRC = Path("/home/ubuntu/.cursor/projects/workspace/uploads/gourpchat_d018.txt")
OUT_JSON = Path("/workspace/data/badminton_year_stats.json")
OUT_PARSED = Path("/workspace/data/badminton_parsed.json")

FEMALE_HINTS = {"晶晶", "花花", "英子", "敏敏", "曹慧", "橙子", "陈小纯"}

DATE_RE = re.compile(r"【时间】\s*([0-9]{1,2})-([0-9]{1,2})")
SESSION_RE = re.compile(r"第\s*(\d+)\s*场")
NAME_LINE_RE = re.compile(r"^(\d+)\.\s*(.*)$")


def canon_name(s: str) -> str:
    t = re.sub(r"\s+", " ", s).strip()
    key = re.sub(r"[🌸💕💖🌟🏸❤❤️️\u200d♀♂️🔔]+", "", t)
    key = re.sub(r"\s+", " ", key).strip()
    key = re.sub(r"^Apple\s*", "", key, flags=re.I).strip()
    low = key.lower()
    # Tim Huang / TIM / 深南大盗(道) / 伟哥 → Tim
    if (
        low in ("tim",)
        or re.fullmatch(r"tim\s*huang", low)
        or key in ("深南大盗", "深南大道", "伟哥")
        or "深南大盗" in key
        or "深南大道" in key
    ):
        return "Tim"
    # 黄超 / 超哥
    if key in ("超哥", "黄超") or key.endswith("超哥"):
        return "黄超"
    # 陈 / 陈迎
    if key in ("陈", "陈迎"):
        return "陈迎"
    if "花花" in key:
        return "花花"
    if key.startswith("英子"):
        return "英子"
    if key.startswith("敏敏"):
        return "敏敏"
    if "斯丘雅" in key or "丘斯雅" in key:
        return "斯丘雅"
    if key in ("老唐", "唐力", "唐立"):
        return "唐立"
    if key in ("良玉",):
        return "玉良"
    if key == "山":
        return "曾山"
    return key


def parse_entry(raw: str) -> tuple[str | None, int]:
    s = raw.strip()
    if not s:
        return None, 0
    guests = 0
    # +1 / ＋1 / 加 1 / 加1
    m = re.search(r"(?:[+＋]|加)\s*(\d+)\s*$", s)
    if m:
        guests = int(m.group(1))
        s = s[: m.start()].strip()
    if not s or s in {".", "-", "—"}:
        return None, guests
    return canon_name(s), guests


def extract_names(body: str) -> tuple[list[str], dict[str, int]]:
    lists: list[tuple[list[str], Counter]] = []
    current: list[str] = []
    current_guests: Counter = Counter()
    prev_num: int | None = None

    def flush():
        nonlocal current, current_guests, prev_num
        if current:
            lists.append((current, current_guests))
        current = []
        current_guests = Counter()
        prev_num = None

    for line in body.splitlines():
        line = line.strip()
        m = NAME_LINE_RE.match(line)
        if m:
            num = int(m.group(1))
            if num == 1 and current and prev_num is not None:
                flush()
                current = []
                current_guests = Counter()
            prev_num = num
            name, guests = parse_entry(m.group(2))
            if name:
                if name not in current:
                    current.append(name)
                if guests:
                    current_guests[name] += guests
        else:
            if current and (
                line.startswith("【")
                or line.startswith("#")
                or (line.endswith(":") and len(line) < 40)
            ):
                flush()
    flush()
    if not lists:
        return [], {}
    best_names, best_guests = max(lists, key=lambda x: len(x[0]))
    return best_names, dict(best_guests)


def split_messages(text: str) -> list[tuple[int, str, str]]:
    lines = text.splitlines()
    starts: list[int] = []
    for i, line in enumerate(lines):
        if (
            re.match(r"^.+:\s*$", line)
            and not line.strip().startswith("#")
            and "【" not in line
            and not re.match(r"^\d+\.", line.strip())
        ):
            name = line.rsplit(":", 1)[0].strip()
            if name and len(name) < 40 and not name.startswith("【"):
                starts.append(i)
    messages = []
    for idx, start in enumerate(starts):
        end = starts[idx + 1] if idx + 1 < len(starts) else len(lines)
        body = "\n".join(lines[start + 1 : end]).strip()
        speaker = lines[start].rsplit(":", 1)[0].strip()
        messages.append((start, speaker, body))
    return messages


def snake_teams(seeds: list[str]) -> tuple[list[str], list[str]]:
    """Standard snake: 1,4,5,8,9,12,13,16 → red; rest → blue."""
    red_idx = {0, 3, 4, 7, 8, 11, 12, 15}
    red, blue = [], []
    for i, p in enumerate(seeds):
        (red if i in red_idx else blue).append(p)
    return red, blue


def five_doubles_lineup(team: list[str], female: set[str]) -> list[tuple[str, str]]:
    """8 players → 5 doubles. Everyone plays ≥1; two players play twice (决胜场).

    Pairing: high+low for balance. XD-capable pairs preferred in slots 3–4.
    """
    t = list(team)
    assert len(t) >= 8, f"need 8 players, got {len(t)}: {t}"
    t = t[:8]
    base = [(t[0], t[7]), (t[1], t[6]), (t[2], t[5]), (t[3], t[4])]
    # Decider remix: strongest + third-high with mid partners unused together
    decider = (t[0], t[2])

    def mix_score(pair: tuple[str, str]) -> int:
        return 1 if sum(x in female for x in pair) == 1 else 0

    non = [p for p in base if mix_score(p) == 0]
    mix = [p for p in base if mix_score(p) == 1]
    ordered: list[tuple[str, str]] = []
    # slots 0,1: prefer non-mix
    for _ in range(2):
        ordered.append(non.pop(0) if non else mix.pop(0))
    # slots 2,3: prefer mix
    for _ in range(2):
        ordered.append(mix.pop(0) if mix else non.pop(0))
    ordered.append(decider)
    return ordered


def build_matchups(
    red: list[str],
    blue: list[str],
    female: set[str],
    label: str,
) -> dict:
    ra = five_doubles_lineup(red, female)
    ba = five_doubles_lineup(blue, female)

    def doubles_label(a: str, b: str, c: str, d: str) -> str:
        left_f = sum(x in female for x in (a, b))
        right_f = sum(x in female for x in (c, d))
        if left_f == 1 and right_f == 1:
            return "混双"
        if left_f == 2 and right_f == 2:
            return "女双"
        return "男双"

    matches = []
    titles = ["第1场", "第2场", "第3场", "第4场", "第5场（决胜）"]
    for i in range(5):
        a, b = ra[i]
        c, d = ba[i]
        kind = doubles_label(a, b, c, d)
        if i in (2, 3) and kind == "男双":
            event = "男双（原混双位）"
        else:
            event = kind
        matches.append(
            {
                "slot": titles[i],
                "event": event,
                "red": f"{a} / {b}",
                "blue": f"{c} / {d}",
                "red_players": [a, b],
                "blue_players": [c, d],
            }
        )
    return {
        "label": label,
        "red": red,
        "blue": blue,
        "matches": matches,
        "venue": "待定 · 建议大沙河文体 / 龙珠羽毛球馆 · 周日上午",
    }


def main() -> None:
    raw = SRC.read_text(encoding="utf-8")
    text = raw.replace("\xa0", " ").replace("\u2009", " ").replace("\u200b", "")
    messages = split_messages(text)

    by_date: dict[str, dict] = {}
    conflicts: dict[int, set[str]] = defaultdict(set)

    for order, (_start, speaker, body) in enumerate(messages):
        if "【时间】" not in body:
            continue
        dm = DATE_RE.search(body)
        if not dm:
            continue
        month, day = int(dm.group(1)), int(dm.group(2))
        date_key = f"2026-{month:02d}-{day:02d}"
        sm = SESSION_RE.search(body)
        sess = int(sm.group(1)) if sm else None
        if sess is not None:
            conflicts[sess].add(date_key)
        names, guests = extract_names(body)
        rec = {
            "order": order,
            "date": date_key,
            "session": sess,
            "names": names,
            "count": len(names),
            "guests": guests,
            "speaker": speaker,
        }
        prev = by_date.get(date_key)
        if prev is None or rec["count"] > prev["count"] or (
            rec["count"] == prev["count"] and rec["order"] < prev["order"]
        ):
            by_date[date_key] = rec

    empty_dates = sorted(d for d, r in by_date.items() if r["count"] == 0)
    valid = {d: r for d, r in by_date.items() if r["count"] >= 1}
    dates_sorted = sorted(valid)

    attendance: Counter = Counter()
    guest_total: Counter = Counter()
    recent_att: Counter = Counter()
    matrix: dict[str, set[str]] = defaultdict(set)
    recent_cut = "2026-10-01"

    for d, r in valid.items():
        for n in r["names"]:
            attendance[n] += 1
            matrix[n].add(d)
            if d >= recent_cut:
                recent_att[n] += 1
        for n, g in r["guests"].items():
            guest_total[n] += g

    players = sorted(
        attendance.keys(),
        key=lambda p: (-attendance[p], -recent_att[p], p),
    )
    player_rows = []
    for p in players:
        player_rows.append(
            {
                "name": p,
                "attendance": attendance[p],
                "recent": recent_att[p],
                "guests": guest_total[p],
                "rate": round(attendance[p] / len(dates_sorted), 3),
                "dates": sorted(matrix[p]),
                "female_hint": p in FEMALE_HINTS,
            }
        )

    # --- Squad: 14 qualified + 2 wildcards ---
    qualified = players[:14]
    rest = players[14:]
    rest_sorted = sorted(rest, key=lambda p: (-recent_att[p], -attendance[p], p))
    wildcards = rest_sorted[:2]
    # If fewer than 16 total players, remaining WC slots open
    open_wc_slots = max(0, 16 - (len(qualified) + len(wildcards)))
    squad = qualified + wildcards
    # pad open slots as placeholders
    while len(squad) < 16:
        squad.append(f"外卡待报名{len(squad) - 13}")

    substitutes = rest_sorted[2:6]  # next up to 4

    female = {p["name"] for p in player_rows if p["female_hint"]}

    # Seed order = squad order (qualified by attendance, WC at end)
    seeds1 = list(squad)
    # Rotate seeds for match 2: start from index 4
    seeds2 = seeds1[4:] + seeds1[:4]

    red1, blue1 = snake_teams(seeds1)
    red2, blue2 = snake_teams(seeds2)
    match1 = build_matchups(red1, blue1, female, "比赛 1")
    match2 = build_matchups(red2, blue2, female, "比赛 2")

    # Monthly heat
    month_counts = Counter(d[5:7] for d in dates_sorted)

    # Matrix rows for canvas: players by attendance, dates as columns
    matrix_rows = []
    for p in players:
        row = {
            "name": p,
            "total": attendance[p],
            "cells": {d: (d in matrix[p]) for d in dates_sorted},
        }
        matrix_rows.append(row)

    prizes = {
        "first": {
            "name": "一等奖",
            "who": "冠军队伍（8人）",
            "rule": "两场团体胜场合计更多的一方；若1:1则比较两场合计胜局数；仍平则该队成员全年出勤总和更高者",
            "gift": "冠军队人均礼品（球拍配件 / 球鞋券 / 品牌周边，档位最高）",
        },
        "second": {
            "name": "二等奖",
            "who": "亚军队伍（8人）",
            "rule": "另一队全体",
            "gift": "亚军队人均轻量礼品（羽毛球筒 / 运动毛巾等）",
        },
        "third": {
            "name": "三等奖",
            "who": "个人 × 3",
            "rule": "全年出勤 Top 3（数据奖，与当场胜负无关，可与队伍奖叠加）",
            "winners": players[:3],
            "gift": "全勤纪念奖（奖牌或定制纪念品）",
        },
        "sunshine": {
            "name": "阳光普照奖",
            "who": "所有完赛选手（含外卡）",
            "rule": "两场中至少完赛 1 场且未无故退赛者均可领取",
            "gift": "全员小礼物（饮料 / 能量胶 / 品牌小样等消耗品）",
        },
    }

    wildcard_rules = {
        "scheme": "14 资格席 + 2 外卡席",
        "qualified": [
            {"name": n, "attendance": attendance[n], "seed": i + 1}
            for i, n in enumerate(qualified)
        ],
        "wildcards": [
            {
                "name": n,
                "attendance": attendance.get(n, 0),
                "recent": recent_att.get(n, 0),
                "seed": 15 + i,
                "tag": "WC",
            }
            for i, n in enumerate(wildcards)
        ],
        "open_slots": open_wc_slots,
        "substitutes": [
            {"name": n, "attendance": attendance[n], "recent": recent_att[n]}
            for n in substitutes
        ],
        "signup_copy": (
            "【外卡报名】年底团体赛预留 2 个外卡名额，面向未进出勤 Top14 的球友。"
            "优先近 3 个月有出勤者；报名请在本消息下接龙，先到先得。"
            "截止：赛前周六 12:00。完赛同样享受阳光普照奖。"
        ),
    }

    payload = {
        "group": "高手羽毛球",
        "year": 2026,
        "total_sessions": len(dates_sorted),
        "total_players": len(players),
        "empty_dates": empty_dates,
        "dates": dates_sorted,
        "month_counts": dict(sorted(month_counts.items())),
        "players": player_rows,
        "matrix": {
            "dates": dates_sorted,
            "rows": [
                {
                    "name": r["name"],
                    "total": r["total"],
                    "marks": ["●" if r["cells"][d] else "" for d in dates_sorted],
                }
                for r in matrix_rows
            ],
        },
        "squad": {
            "qualified": qualified,
            "wildcards": wildcards,
            "full16": squad,
            "substitutes": substitutes,
        },
        "wildcard_rules": wildcard_rules,
        "prizes": prizes,
        "match1": match1,
        "match2": match2,
        "session_conflicts": {
            str(k): sorted(v) for k, v in conflicts.items() if len(v) > 1
        },
        "alias_notes": [
            "Tim Huang / TIM / 深南大盗 / 深南大道 / 伟哥 → Tim",
            "超哥 / 黄超 → 黄超",
            "陈 / 陈迎 → 陈迎",
            "老唐 / 唐力 → 唐立",
            "花花🌸 / Apple → 花花",
            "英子💕 → 英子",
            "敏敏系列 → 敏敏",
            "丘斯雅 → 斯丘雅",
            "良玉 → 玉良",
            "山 → 曾山（残缺昵称）",
        ],
        "sessions": [
            {
                "date": d,
                "session_label": valid[d]["session"],
                "names": valid[d]["names"],
                "count": valid[d]["count"],
            }
            for d in dates_sorted
        ],
    }

    OUT_JSON.parent.mkdir(parents=True, exist_ok=True)
    OUT_JSON.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    OUT_PARSED.write_text(
        json.dumps(
            {
                "total_sessions": payload["total_sessions"],
                "players": player_rows,
                "session_conflicts": payload["session_conflicts"],
                "empty_dates": empty_dates,
            },
            ensure_ascii=False,
            indent=2,
        ),
        encoding="utf-8",
    )
    print(f"sessions={len(dates_sorted)} players={len(players)}")
    print("Top14:", qualified)
    print("WC:", wildcards)
    print("Subs:", substitutes)
    print("Wrote", OUT_JSON)


if __name__ == "__main__":
    main()
