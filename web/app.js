(() => {
  const S = window.STATS;
  if (!S) return;

  const qualSet = new Set(S.identity.qualified.map((q) => q.name));
  const maxMonth = Math.max(...Object.values(S.monthCounts), 1);

  const statsEl = document.getElementById("stats");
  const cards = [
    [String(S.totalSessions), "有效场次"],
    [String(S.totalPlayers), "球友人数"],
    [String(S.identity.qualified.length), "资格"],
    [String(S.identity.wildcards.length), "外卡"],
  ];
  statsEl.innerHTML = cards
    .map(
      ([value, label]) =>
        `<article class="stat"><div class="value">${value}</div><div class="label">${label}</div></article>`
    )
    .join("");

  const monthsEl = document.getElementById("months");
  monthsEl.innerHTML = Object.entries(S.monthCounts)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([m, n]) => {
      const h = Math.max(8, Math.round((n / maxMonth) * 88));
      return `<div class="month"><div class="bar" style="height:${h}px"></div><div class="n">${n}</div><div class="m">${Number(m)}月</div></div>`;
    })
    .join("");

  const tbody = document.querySelector("#rank-table tbody");
  tbody.innerHTML = S.players
    .map((p, i) => {
      const status = qualSet.has(p.name) ? "资格" : "外卡";
      const pill = status === "资格" ? "qual" : "wc";
      return `<tr>
        <td>${i + 1}</td>
        <td>${escapeHtml(p.name)}</td>
        <td>${p.attendance}</td>
        <td>${Math.round(p.rate * 100)}%</td>
        <td>${p.recent}</td>
        <td>${p.guests}</td>
        <td><span class="pill ${pill}">${status}</span></td>
      </tr>`;
    })
    .join("");

  const dateShort = S.dates.map((d) => d.slice(5));
  const dateSetByPlayer = Object.fromEntries(
    S.players.map((p) => [p.name, new Set(p.dates)])
  );

  const thead = document.querySelector("#matrix-table thead");
  thead.innerHTML = `<tr><th>球员</th><th>合计</th>${dateShort
    .map((d) => `<th>${d}</th>`)
    .join("")}</tr>`;

  const mbody = document.querySelector("#matrix-table tbody");
  mbody.innerHTML = S.players
    .map((p) => {
      const set = dateSetByPlayer[p.name];
      const cells = S.dates
        .map((d) =>
          set.has(d)
            ? '<td class="mark" title="出勤">●</td>'
            : '<td class="empty">·</td>'
        )
        .join("");
      return `<tr><td>${escapeHtml(p.name)}</td><td>${p.attendance}</td>${cells}</tr>`;
    })
    .join("");

  document.getElementById("aliases").innerHTML = S.aliasNotes
    .map((n) => `<li>${escapeHtml(n)}</li>`)
    .join("");

  const empty =
    S.emptyDates && S.emptyDates.length
      ? `空名单日期（未计入出勤）：${S.emptyDates.join("、")}。`
      : "";
  document.getElementById("footnote").textContent =
    `${empty}统计年份 ${S.year} · 群：${S.group}`.trim();

  function escapeHtml(s) {
    return String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }
})();
