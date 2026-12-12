import {
  Stack, H1, H2, H3, Text, Table, Stat, Grid, Row, Pill, Card, CardHeader, CardBody,
  Callout, useHostTheme
} from "cursor/canvas";

const DATA = {"totalSessions": 44, "totalPlayers": 27, "monthCounts": {"01": 4, "02": 3, "03": 5, "04": 3, "05": 4, "06": 4, "07": 3, "08": 5, "09": 3, "10": 3, "11": 5, "12": 2}, "players": [{"name": "陈迎", "att": 41, "recent": 10, "guests": 6, "rate": 0.932}, {"name": "唐立", "att": 40, "recent": 10, "guests": 1, "rate": 0.909}, {"name": "Tim", "att": 36, "recent": 7, "guests": 0, "rate": 0.818}, {"name": "黄超", "att": 30, "recent": 8, "guests": 0, "rate": 0.682}, {"name": "曾山", "att": 28, "recent": 5, "guests": 1, "rate": 0.636}, {"name": "晶晶", "att": 16, "recent": 6, "guests": 1, "rate": 0.364}, {"name": "玉良", "att": 16, "recent": 4, "guests": 3, "rate": 0.364}, {"name": "花花", "att": 8, "recent": 2, "guests": 3, "rate": 0.182}, {"name": "敏敏", "att": 5, "recent": 5, "guests": 4, "rate": 0.114}, {"name": "窝心的愿望", "att": 4, "recent": 1, "guests": 0, "rate": 0.091}, {"name": "林少成", "att": 3, "recent": 0, "guests": 0, "rate": 0.068}, {"name": "英子", "att": 3, "recent": 0, "guests": 1, "rate": 0.068}, {"name": "李冬", "att": 2, "recent": 1, "guests": 0, "rate": 0.045}, {"name": "向前进", "att": 2, "recent": 0, "guests": 0, "rate": 0.045}, {"name": "斯丘雅", "att": 2, "recent": 0, "guests": 1, "rate": 0.045}, {"name": "橙子", "att": 2, "recent": 0, "guests": 1, "rate": 0.045}, {"name": "过河兵", "att": 2, "recent": 0, "guests": 0, "rate": 0.045}, {"name": "Tiger", "att": 1, "recent": 0, "guests": 0, "rate": 0.023}, {"name": "小马哥", "att": 1, "recent": 0, "guests": 0, "rate": 0.023}, {"name": "强哥", "att": 1, "recent": 0, "guests": 0, "rate": 0.023}, {"name": "恩感遇见", "att": 1, "recent": 0, "guests": 0, "rate": 0.023}, {"name": "无.了", "att": 1, "recent": 0, "guests": 0, "rate": 0.023}, {"name": "曹慧", "att": 1, "recent": 0, "guests": 0, "rate": 0.023}, {"name": "欧阳", "att": 1, "recent": 0, "guests": 0, "rate": 0.023}, {"name": "阿哥", "att": 1, "recent": 0, "guests": 0, "rate": 0.023}, {"name": "陈小纯", "att": 1, "recent": 0, "guests": 0, "rate": 0.023}, {"name": "韩", "att": 1, "recent": 0, "guests": 0, "rate": 0.023}], "qualified": [{"name": "陈迎", "attendance": 41, "seed": 1}, {"name": "唐立", "attendance": 40, "seed": 2}, {"name": "Tim", "attendance": 36, "seed": 3}, {"name": "黄超", "attendance": 30, "seed": 4}, {"name": "曾山", "attendance": 28, "seed": 5}, {"name": "晶晶", "attendance": 16, "seed": 6}, {"name": "玉良", "attendance": 16, "seed": 7}, {"name": "花花", "attendance": 8, "seed": 8}, {"name": "敏敏", "attendance": 5, "seed": 9}, {"name": "窝心的愿望", "attendance": 4, "seed": 10}, {"name": "林少成", "attendance": 3, "seed": 11}, {"name": "英子", "attendance": 3, "seed": 12}, {"name": "李冬", "attendance": 2, "seed": 13}, {"name": "向前进", "attendance": 2, "seed": 14}], "wildcards": [{"name": "斯丘雅", "attendance": 2, "recent": 0, "seed": 15, "tag": "WC"}, {"name": "橙子", "attendance": 2, "recent": 0, "seed": 16, "tag": "WC"}], "substitutes": [{"name": "过河兵", "attendance": 2, "recent": 0}, {"name": "Tiger", "attendance": 1, "recent": 0}, {"name": "小马哥", "attendance": 1, "recent": 0}, {"name": "强哥", "attendance": 1, "recent": 0}], "signupCopy": "【外卡报名】年底团体赛预留 2 个外卡名额，面向未进出勤 Top14 的球友。优先近 3 个月有出勤者；报名请在本消息下接龙，先到先得。截止：赛前周六 12:00。完赛同样享受阳光普照奖。", "prizes": {"first": {"name": "一等奖", "who": "冠军队伍（8人）", "rule": "两场团体胜场合计更多的一方；若1:1则比较两场合计胜局数；仍平则该队成员全年出勤总和更高者", "gift": "冠军队人均礼品（球拍配件 / 球鞋券 / 品牌周边，档位最高）"}, "second": {"name": "二等奖", "who": "亚军队伍（8人）", "rule": "另一队全体", "gift": "亚军队人均轻量礼品（羽毛球筒 / 运动毛巾等）"}, "third": {"name": "三等奖", "who": "个人 × 3", "rule": "全年出勤 Top 3（数据奖，与当场胜负无关，可与队伍奖叠加）", "winners": ["陈迎", "唐立", "Tim"], "gift": "全勤纪念奖（奖牌或定制纪念品）"}, "sunshine": {"name": "阳光普照奖", "who": "所有完赛选手（含外卡）", "rule": "两场中至少完赛 1 场且未无故退赛者均可领取", "gift": "全员小礼物（饮料 / 能量胶 / 品牌小样等消耗品）"}}, "match1": {"label": "比赛 1", "red": ["陈迎", "黄超", "曾山", "花花", "敏敏", "英子", "李冬", "橙子"], "blue": ["唐立", "Tim", "晶晶", "玉良", "窝心的愿望", "林少成", "向前进", "斯丘雅"], "matches": [{"slot": "第1场", "event": "男双", "red": "黄超 / 李冬", "blue": "唐立 / 斯丘雅"}, {"slot": "第2场", "event": "男双", "red": "花花 / 敏敏", "blue": "Tim / 向前进"}, {"slot": "第3场", "event": "混双", "red": "陈迎 / 橙子", "blue": "晶晶 / 林少成"}, {"slot": "第4场", "event": "男双（原混双位）", "red": "曾山 / 英子", "blue": "玉良 / 窝心的愿望"}, {"slot": "第5场（决胜）", "event": "男双", "red": "陈迎 / 曾山", "blue": "唐立 / 晶晶"}], "venue": "待定 · 建议大沙河文体 / 龙珠羽毛球馆 · 周日上午"}, "match2": {"label": "比赛 2", "red": ["曾山", "花花", "敏敏", "英子", "李冬", "橙子", "陈迎", "黄超"], "blue": ["晶晶", "玉良", "窝心的愿望", "林少成", "向前进", "斯丘雅", "唐立", "Tim"], "matches": [{"slot": "第1场", "event": "男双", "red": "曾山 / 黄超", "blue": "玉良 / 唐立"}, {"slot": "第2场", "event": "男双", "red": "敏敏 / 橙子", "blue": "窝心的愿望 / 斯丘雅"}, {"slot": "第3场", "event": "混双", "red": "花花 / 陈迎", "blue": "晶晶 / Tim"}, {"slot": "第4场", "event": "男双（原混双位）", "red": "英子 / 李冬", "blue": "林少成 / 向前进"}, {"slot": "第5场（决胜）", "event": "混双", "red": "曾山 / 敏敏", "blue": "晶晶 / 窝心的愿望"}], "venue": "待定 · 建议大沙河文体 / 龙珠羽毛球馆 · 周日上午"}, "conflicts": {"27": ["2026-11-15", "2026-11-22"], "25": ["2026-10-25", "2026-11-01"], "19": ["2026-07-26", "2026-08-02", "2026-08-09", "2026-08-16", "2026-08-23", "2026-08-30", "2026-09-06"], "18": ["2026-07-12", "2026-07-19"], "17": ["2026-06-21", "2026-06-28"], "11": ["2026-05-03", "2026-05-10"], "9": ["2026-04-05", "2026-04-12", "2026-04-17"], "8": ["2026-03-22", "2026-03-29"], "6": ["2026-03-01", "2026-03-08"], "5": ["2026-02-08", "2026-02-09"], "1": ["2026-01-03", "2026-01-11"]}, "emptyDates": ["2026-04-12", "2026-05-03"], "aliasNotes": ["Tim Huang / TIM / 深南大盗 / 深南大道 / 伟哥 → Tim", "超哥 / 黄超 → 黄超", "陈 / 陈迎 → 陈迎", "老唐 / 唐力 → 唐立", "花花🌸 / Apple → 花花", "英子💕 → 英子", "敏敏系列 → 敏敏", "丘斯雅 → 斯丘雅", "良玉 → 玉良", "山 → 曾山（残缺昵称）"], "dateHeaders": ["01-03", "01-11", "01-18", "01-25", "02-01", "02-08", "02-09", "03-01", "03-08", "03-15", "03-22", "03-29", "04-05", "04-17", "04-26", "05-10", "05-17", "05-24", "05-31", "06-07", "06-14", "06-21", "06-28", "07-12", "07-19", "07-26", "08-02", "08-09", "08-16", "08-23", "08-30", "09-06", "09-13", "09-19", "10-11", "10-18", "10-25", "11-01", "11-08", "11-15", "11-22", "11-29", "12-06", "12-13"], "attBits": [{"name": "陈迎", "total": 41, "bits": "01111111111110111111111101111111111111111111"}, {"name": "唐立", "total": 40, "bits": "11111111111111111011111011111101101111111111"}, {"name": "Tim", "total": 36, "bits": "11111110111110111111011011011111111110010111"}, {"name": "黄超", "total": 30, "bits": "00011100111111111110011010111001101011111110"}, {"name": "曾山", "total": 28, "bits": "01111010110000000011111111111111110110001110"}, {"name": "晶晶", "total": 16, "bits": "00011100111100011000000000000000100111101010"}, {"name": "玉良", "total": 16, "bits": "00011000001001101101011000001010000101100100"}, {"name": "花花", "total": 8, "bits": "01010000100000011000000000000000100001001000"}, {"name": "敏敏", "total": 5, "bits": "00000000000000000000000000000000001111100000"}, {"name": "窝心的愿望", "total": 4, "bits": "00001000001000000000000010000000000010000000"}, {"name": "林少成", "total": 3, "bits": "00011000000000001000000000000000000000000000"}, {"name": "英子", "total": 3, "bits": "00100000001000000000000000000001000000000000"}, {"name": "李冬", "total": 2, "bits": "00000000000000000000000000000000010000001000"}, {"name": "向前进", "total": 2, "bits": "00000000000000000000000000011000000000000000"}, {"name": "斯丘雅", "total": 2, "bits": "00001000100000000000000000000000000000000000"}, {"name": "橙子", "total": 2, "bits": "00000000100000000000000000000000010000000000"}, {"name": "过河兵", "total": 2, "bits": "00000000100000001000000000000000000000000000"}, {"name": "Tiger", "total": 1, "bits": "00000100000000000000000000000000000000000000"}, {"name": "小马哥", "total": 1, "bits": "01000000000000000000000000000000000000000000"}, {"name": "强哥", "total": 1, "bits": "00000000000000000000000000000000010000000000"}, {"name": "恩感遇见", "total": 1, "bits": "00000000100000000000000000000000000000000000"}, {"name": "无.了", "total": 1, "bits": "00010000000000000000000000000000000000000000"}, {"name": "曹慧", "total": 1, "bits": "00000000000000000000000000000000010000000000"}, {"name": "欧阳", "total": 1, "bits": "00000000000000001000000000000000000000000000"}, {"name": "阿哥", "total": 1, "bits": "00000000000000000000000000000000010000000000"}, {"name": "陈小纯", "total": 1, "bits": "00010000000000000000000000000000000000000000"}, {"name": "韩", "total": 1, "bits": "00000000001000000000000000000000000000000000"}]};

export default function BadmintonYearStats() {
  const theme = useHostTheme();

  const rankingRows = DATA.players.map((p: any, i: number) => [
    String(i + 1),
    p.name,
    String(p.att),
    `${Math.round(p.rate * 100)}%`,
    String(p.recent),
    String(p.guests),
    i < 14 ? "资格" : i < 16 ? "外卡候选" : "未入选",
  ]);

  const rankingTone = DATA.players.map((_: any, i: number) =>
    i < 3 ? ("success" as const) : i < 14 ? ("info" as const) : i < 16 ? ("warning" as const) : undefined
  );

  const matrixHeaders = ["球员", "合计", ...DATA.dateHeaders];
  const matrixRows = DATA.attBits.map((r: any) => [
    r.name,
    String(r.total),
    ...r.bits.split("").map((b: string) => (b === "1" ? "Y" : "")),
  ]);

  const qualRows = DATA.qualified.map((q: any) => [
    String(q.seed), q.name, String(q.attendance), "资格席",
  ]);
  const wcRows = DATA.wildcards.map((w: any) => [
    String(w.seed), w.name, String(w.attendance), `外卡 · 近3月${w.recent}场`,
  ]);
  const subRows = DATA.substitutes.map((s: any, i: number) => [
    String(i + 1), s.name, String(s.attendance), String(s.recent),
  ]);

  function matchBlock(m: any) {
    return (
      <Stack gap={12}>
        <Text tone="secondary" size="small">{m.venue}</Text>
        <Grid columns={2} gap={12}>
          <Card>
            <CardHeader trailing={<Pill active>红队 8人</Pill>}>红队</CardHeader>
            <CardBody><Text>{m.red.join(" · ")}</Text></CardBody>
          </Card>
          <Card>
            <CardHeader trailing={<Pill active>蓝队 8人</Pill>}>蓝队</CardHeader>
            <CardBody><Text>{m.blue.join(" · ")}</Text></CardBody>
          </Card>
        </Grid>
        <Table
          headers={["场次", "项目", "红队", "蓝队"]}
          rows={m.matches.map((x: any) => [x.slot, x.event, x.red, x.blue])}
          striped stickyHeader
        />
      </Stack>
    );
  }

  const conflictRows = Object.entries(DATA.conflicts).map(([sess, dates]: any) => [
    `第${sess}场`, (dates as string[]).join(", "),
  ]);
  const monthEntries = Object.entries(DATA.monthCounts);

  return (
    <Stack gap={28} style={{ maxWidth: 1100 }}>
      <Stack gap={8}>
        <H1>高手羽毛球 · 2026 年度统计与团体赛程</H1>
        <Text tone="secondary">
          数据来源：微信群接龙导出。场次以【时间】日期去重。人名已合并（Tim / 黄超 / 陈迎 / 唐立等）。入选：Top14 资格 + 2 外卡；两场 16 人红蓝团体对抗。
        </Text>
      </Stack>

      <Grid columns={4} gap={12}>
        <Stat value={String(DATA.totalSessions)} label="有效打球场次" />
        <Stat value={String(DATA.totalPlayers)} label="去重球员数" />
        <Stat value="14+2" label="资格席 + 外卡" />
        <Stat value="2 场" label="团体对抗赛程" />
      </Grid>

      <Stack gap={10}>
        <H2>月度场次分布</H2>
        <Text tone="secondary" size="small">Source: 接龙最终名单 · 2026 全年有效场次</Text>
        <Table
          headers={monthEntries.map(([m]) => `${Number(m)}月`)}
          rows={[monthEntries.map(([, c]) => String(c))]}
          columnAlign={monthEntries.map(() => "right" as const)}
        />
      </Stack>

      <Stack gap={10}>
        <H2>全年出勤榜</H2>
        <Table
          headers={["排名", "球员", "出勤", "出勤率", "近3月", "带嘉宾", "身份"]}
          rows={rankingRows}
          rowTone={rankingTone}
          columnAlign={["right", "left", "right", "right", "right", "right", "left"]}
          striped stickyHeader
        />
      </Stack>

      <Stack gap={12}>
        <H2>人员 × 日期出勤矩阵</H2>
        <Text tone="secondary" size="small">
          Y = 该日出勤。同日多名合并后只计一次。Source: 接龙最终名单 · 2026。
        </Text>
        <Table
          headers={matrixHeaders}
          rows={matrixRows}
          striped stickyHeader
          columnAlign={["left", "right", ...DATA.dateHeaders.map(() => "center" as const)]}
        />
      </Stack>

      <Stack gap={12}>
        <H2>参赛名单：14 资格 + 2 外卡</H2>
        <Callout tone="info" title="促活规则">{DATA.signupCopy}</Callout>
        <Grid columns={2} gap={16}>
          <Stack gap={8}>
            <H3>资格席 Top14</H3>
            <Table headers={["种子", "球员", "出勤", "类型"]} rows={qualRows}
              columnAlign={["right", "left", "right", "left"]} striped />
          </Stack>
          <Stack gap={8}>
            <H3>外卡席（WC）</H3>
            <Table headers={["种子", "球员", "出勤", "说明"]} rows={wcRows}
              columnAlign={["right", "left", "right", "left"]} striped />
            <H3>替补顺序</H3>
            <Table headers={["顺序", "球员", "出勤", "近3月"]} rows={subRows}
              columnAlign={["right", "left", "right", "right"]} striped />
          </Stack>
        </Grid>
      </Stack>

      <Stack gap={12}>
        <H2>奖项设置</H2>
        <Table
          headers={["奖项", "对象", "规则", "建议奖品"]}
          rows={[
            [DATA.prizes.first.name, DATA.prizes.first.who, DATA.prizes.first.rule, DATA.prizes.first.gift],
            [DATA.prizes.second.name, DATA.prizes.second.who, DATA.prizes.second.rule, DATA.prizes.second.gift],
            [DATA.prizes.third.name, DATA.prizes.third.who + "：" + DATA.prizes.third.winners.join("、"), DATA.prizes.third.rule, DATA.prizes.third.gift],
            [DATA.prizes.sunshine.name, DATA.prizes.sunshine.who, DATA.prizes.sunshine.rule, DATA.prizes.sunshine.gift],
          ]}
          striped
        />
      </Stack>

      <Stack gap={12}>
        <H2>比赛 1 · 团体对抗赛程</H2>
        <Text tone="secondary" size="small">出勤种子蛇形分组 · 五场三胜</Text>
        {matchBlock(DATA.match1)}
      </Stack>

      <Stack gap={12}>
        <H2>比赛 2 · 团体对抗赛程</H2>
        <Text tone="secondary" size="small">种子旋转后再蛇形，组合与比赛 1 不同</Text>
        {matchBlock(DATA.match2)}
      </Stack>

      <Stack gap={10}>
        <H2>数据质量说明</H2>
        <Callout tone="warning" title="场次号不可靠，已按日期去重">
          同一「第 N 场」可能对应多个日期。统计主键为打球日期。
        </Callout>
        <Table headers={["导出中的场次号", "实际对应日期"]} rows={conflictRows} striped stickyHeader />
        {DATA.emptyDates.length > 0 ? (
          <Text tone="secondary" size="small">空名单日期：{DATA.emptyDates.join(", ")}</Text>
        ) : null}
        <H3>昵称合并</H3>
        <Row gap={8} wrap>
          {DATA.aliasNotes.map((n: string) => (<Pill key={n}>{n}</Pill>))}
        </Row>
        <Text tone="tertiary" size="small" style={{ color: theme.text.tertiary }}>
          解析脚本：scripts/badminton_year_stats.py
        </Text>
      </Stack>
    </Stack>
  );
}
