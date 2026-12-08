const shared = {
  sourceQ2: "來源：115Q2病歷審查報告.pptx",
  sourceQ3: "來源：115Q3病歷審查報告.pptx",
};

const quarters = {
  q2: {
    label: "第二季",
    period: "4–6 月",
    kicker: "115 年第二季｜A+ AI 病歷審查",
    title: "分數拉開了，問題也看得更清楚",
    note: "新制首次完整呈現季度結果；分數區間 50.7–76.6，讓優劣差異變得可辨識。",
    stats: [
      ["抽審本數", "204", "4–6 月合計"],
      ["病歷總平均", "64.58", "第 1–35 項／百分制", "accent"],
      ["全人照護", "23.0%", "47 / 204 本", "soft"],
      ["未達 60 分", "10.8%", "22 / 204 本"],
    ],
    monthly: [
      ["4 月", 66, "64.38", "65.17", "85.18", 13, 9],
      ["5 月", 73, "64.44", "65.23", "85.15", 17, 7],
      ["6 月", 65, "64.93", "65.63", "85.25", 17, 6],
      ["第二季合計", 204, "64.58", "65.34", "85.19", 47, 22],
    ],
    rating: [["卓越（5）", 2.7, "#e6ad52"], ["良好（4）", 38.6, "#8ebfb2"], ["合格（3）", 39.1, "#708bc0"], ["待改善（2）", 18.6, "#d98668"], ["不合格（1）", 1.0, "#d46e55"]],
    ranks: [
      { title: "內科系住院醫師", rows: [["吳哲嘉", "家庭醫學科 R3", "73.82"], ["郭冠辰", "家庭醫學科 R3", "72.41"], ["郭蘋", "內科 R2", "69.73"], ["陳韋廷", "耳鼻喉部 R1", "68.65"], ["王俊智", "家庭醫學科 R2", "68.47"]] },
      { title: "外科系住院醫師", rows: [["沈哲民", "內科 R1", "69.88"], ["蔡沛羲", "牙科 R2", "69.33"], ["番懷槿", "家庭醫學科 R1", "69.00"], ["李念穎", "牙科 R2", "66.96"], ["曾華緯", "外科 R3", "66.94"]] },
      { title: "PGY 醫師", rows: [["黃聖淇", "PGY2", "74.26"], ["吳婕寧", "PGY2", "73.33"], ["程禹碩", "PGY2", "71.07"], ["戴呈浩", "PGY1", "71.00"], ["林敏怡", "PGY2", "70.44"]] },
      { title: "急診／精神科", rows: [["陳傳勳", "急診自審／90", "90.00"], ["陳政瑄", "急診自審／90", "90.00"], ["李致諠", "精神科／3 本", "66.43"]] },
    ],
    departments: ["內科系：精神醫學部 68.81（5 本）、緩和醫學科 68.20（4 本）、復健科 68.07（11 本）", "外科系：口腔顎面外科 67.12（3 本）、心臟血管外科 66.76（6 本）、胸腔外科 66.43（6 本）"],
    attendings: ["內科系：王麟燕 89.0、高霈馨 88.5、黃琪雅 88.5", "外科系：鄭立勤 88.0、宋冠嶔 87.0、林逸 87.0", "整體指導評比 ≥88：14 / 204（6.9%）；內科系 11 / 112、外科系 3 / 92"],
    weaknesses: ["問題表未隨病程更新｜第 14–16 項：缺 active／resolved 狀態與起訖日期", "主治回饋流於形式｜第 33、35 項：少有針對臨床推理與病史矛盾的可行動修正", "檢驗資料堆疊未摘要｜第 7 項：建議改寫為「CRP 由 129 降至 5.6」式重點摘要", "病程複製貼上｜第 27 項：應聚焦當日變化與處置調整"],
    strengths: ["OP note 完整性：34 次卓越；術前後診斷、步驟、出血量與用藥完整", "醫病溝通紀錄：26 次卓越；家庭會議、DNR 與侵入性處置風險記錄完整", "主治修訂 Admission note：23 次卓越；可作為教學示範", "Weekly summary 整合：21 次卓越；能整合 ICU、多科會診、藥師、營養與復健建議"],
    next: ["人工抽核：比對 AI 與原病歷審查老師的評分一致性", "名額制度：醫教會討論比例制、門檻制或混合制", "教學介入：針對問題導向表與 Progress note 教學回饋設計全院方案", "全面自動化：預計 12 月 15 日正式啟動自動化審查"],
    source: shared.sourceQ2,
  },
  q3: {
    label: "第三季",
    period: "7–9 月",
    kicker: "115 年第三季｜A+ AI 病歷審查",
    title: "抽審量增加五成，評分品質維持穩定",
    note: "抽審本數由第二季 204 本增至 315 本（+54%），總平均與未達 60 分比例幾乎不變。",
    stats: [
      ["抽審本數", "315", "7–9 月合計"],
      ["病歷總平均", "64.67", "第 1–35 項／百分制", "accent"],
      ["全人照護", "26.7%", "84 / 315 本", "soft"],
      ["未達 60 分", "10.8%", "34 / 315 本"],
    ],
    monthly: [
      ["7 月", 84, "65.18", "66.03", "85.18", 23, 9],
      ["8 月", 111, "64.59", "65.57", "84.87", 29, 12],
      ["9 月", 120, "64.39", "65.37", "84.75", 32, 13],
      ["第三季合計", 315, "64.67", "65.62", "84.91", 84, 34],
    ],
    rating: [["卓越（5）", 3.0, "#e6ad52"], ["良好（4）", 39.4, "#8ebfb2"], ["合格（3）", 37.0, "#708bc0"], ["待改善（2）", 19.7, "#d98668"], ["不合格（1）", 0.9, "#d46e55"]],
    ranks: [
      { title: "內科系住院醫師", rows: [["黃全信", "外科 R2", "77.24"], ["饒文育", "骨科 R3", "74.00"], ["許富竣", "家庭醫學科 R2", "72.44"], ["郭蘋", "內科 R2", "72.03"], ["唐瑞源", "外科 R2", "72.00"]] },
      { title: "外科系住院醫師", rows: [["饒文育", "骨科 R3", "71.67"], ["廖之瑜", "牙科 R1", "71.30"], ["李彥翰", "外科 R1", "69.60"], ["唐瑞源", "外科 R2", "68.15"], ["吳至軒", "牙科 R1", "68.00"]] },
      { title: "PGY 醫師", rows: [["鄭景陽", "PGY1", "71.95"], ["王逸洹", "PGY2", "71.74"], ["陳威良", "PGY2", "71.33"], ["曾柏皓", "PGY2", "70.54"], ["侯佳岑", "PGY1", "70.09"]] },
      { title: "UGY／急診／精神科", rows: [["林於憫", "UGY／2 本", "67.88"], ["黃政元", "UGY／1 本", "67.83"], ["李東翰／林采蓉", "急診自審／90", "90.00"], ["李致諠", "精神科／3 本", "70.15"]] },
    ],
    departments: ["內科系：加護醫學部 70.75（12 本）、風濕免疫科 70.24（4 本）、精神醫學部 67.13（3 本）", "外科系：胸腔外科 68.16（10 本）、心臟血管外科 65.69（7 本）、神經外科 64.67（12 本）"],
    attendings: ["內科系：留維廷 88.0、高霈馨 88.0、王麟燕 88.0", "外科系：宋冠嶔 87.0、陳俊嘉 87.0、林敬為 87.0", "整體指導評比 ≥88：13 / 315（4.1%）；內科系 13 / 192、外科系 0 / 123"],
    weaknesses: ["問題表失去 POMR 功能｜第 14–16 項：49 本第 14 項為 1 分，未反映 infection、呼吸衰竭、傷口等 active problems", "主治回饋流於形式｜第 33、35 項：第 33 項有 254 本未達 3 分，缺少可行動評論", "併發症未進入摘要｜第 6、7 項：病程已見呼吸衰竭、術後氣胸，出院摘要卻記 nil", "癌症分期漏記｜第 2 項（新）：4 本確診癌症個案完全未記錄期別"],
    strengths: ["Weekly summary 整合：49 次卓越；整合 ICU 病程、多科會診與治療反應", "OP note 完整性：49 次卓越；手術步驟、出血量與術後計畫完整", "醫病溝通紀錄：45 次卓越；家庭會議、DNR 與風險說明完整", "轉科交班紀錄：38 次卓越；具時間軸、轉出條件與 pending issues"],
    next: ["人工抽核：持續比對 AI 評分與人工評分一致性", "名額制度：兩季結果顯示固定名額的落差方向不穩定，建議改比例制或門檻制", "教學介入：問題導向表、Progress note 教學回饋、癌症分期列為全院改善重點", "全面自動化：預計 12 月 15 日正式啟動自動化審查"],
    source: shared.sourceQ3,
  },
};

const content = document.querySelector("#content");
const navButtons = [...document.querySelectorAll("[data-view]")];

function esc(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char]);
}

function statsHtml(stats) {
  return `<div class="stat-grid">${stats.map(([label, value, note, tone]) => `<div class="stat-card ${tone || ""}"><span class="label">${esc(label)}</span><strong>${esc(value)}</strong><span class="delta">${esc(note)}</span></div>`).join("")}</div>`;
}

function comparisonHtml() {
  const rows = [
    ["抽審本數", "204", "315", "+54%", "trend-up"],
    ["病歷總平均", "64.58", "64.67", "+0.09", "trend-flat"],
    ["未達 60 分比例", "10.8%", "10.8%", "持平", "trend-flat"],
    ["全人照護比例", "23.0%", "26.7%", "+3.7 個百分點", "trend-up"],
    ["任一項 1 分病歷比例", "17.6%", "17.8%", "+0.2 個百分點", "trend-flat"],
    ["單項卓越比例", "2.7%", "3.0%", "+0.3 個百分點", "trend-up"],
    ["指導評比 ≥88 本數", "14 / 204", "13 / 315", "比例下降", "trend-flat"],
  ];
  return `<section class="block" id="summary"><div class="block-heading"><h3>Q2 × Q3 指標對照</h3><p>同一評分尺度下的季度變化</p></div><div class="compare-grid"><div><table class="compare-table"><thead><tr><th>指標</th><th>Q2｜4–6 月</th><th>Q3｜7–9 月</th><th>變化</th></tr></thead><tbody>${rows.map(([label, q2, q3, delta, cls]) => `<tr><td>${label}</td><td>${q2}</td><td>${q3}</td><td class="${cls}">${delta}</td></tr>`).join("")}</tbody></table></div><div class="compare-callout"><span class="callout-number">+54%</span><p><strong>抽審量大幅增加</strong><br />Q3 由 204 本增加至 315 本，但總平均與未達 60 分比例幾乎不變，支持 AI 評分尺度跨季穩定的解讀。</p></div></div><p class="source-note"><span>資料定義：</span>病歷總平均為第 1–35 項百分制；全人照護為第 36 項得 1 分之本數。</p></section>`;
}

function methodHtml() {
  return `<section class="block method-block"><div class="block-heading"><h3>新舊制比較：更多本、更快、回饋更具體</h3><p>A+ 病歷審查新舊制比較與亮點</p></div><div class="method-grid"><article class="method-card old"><span class="method-tag">舊制｜人工分段審查</span><strong>87.28</strong><p>Q1 平均高分，優良名單鑑別度不足</p><ul><li>每季約 135 本，每本約 20 分鐘</li><li>量性 18 項＋質性 17 項，評分較籠統</li><li>主要留下 1 個總分，缺少逐項證據</li><li>主治指導評比 ≥88：57%（64 / 113）</li></ul></article><article class="method-card new"><span class="method-tag">新制｜A+ AI 審查</span><strong>20 秒</strong><p>從單一總分走向逐項證據與改善建議</p><ul><li>抽審量由 204 本增加至 315 本</li><li>35 項五級評分：3 分基本合格、5 分須有具體證據</li><li>第三季產出 11,340 則逐項回饋</li><li>指導評比 ≥88：Q2 6.9% → Q3 4.1%</li></ul></article></div><div class="method-foot"><strong>解讀：</strong>新制讓審查量與回饋密度提升，但 AI 與人工的一致性仍須由原病歷審查老師抽核驗證；兩季皆受審的 92 位住院醫師平均僅 +0.19 分，回饋啟動後再評估成效。</div></section>`;
}

function insightsHtml() {
  return `<section class="block dark"><div class="block-heading"><h3>這次醫教會可直接帶走的三個訊息</h3><p>Q2 × Q3 統整摘要</p></div><div class="insight-grid"><article class="insight"><span class="num">01 / SCALE</span><h4>評分尺度穩定</h4><p>抽審量增加五成，病歷總平均 64.58 → 64.67，未達 60 分比例維持 10.8%。</p></article><article class="insight"><span class="num">02 / CARE</span><h4>全人照護持續成長</h4><p>全人照護由 47 本（23.0%）增加至 84 本（26.7%），是兩季最清楚的正向變化。</p></article><article class="insight"><span class="num">03 / TEACHING</span><h4>主治教學回饋是持續缺口</h4><p>Q3 第 33 項有 254 本未達 3 分；指導評比 ≥88 仍屬少數，需轉成具體教學介入。</p></article></div></section><section class="block"><div class="block-heading"><h3>下一步改善優先序</h3><p>讓數據接上行動</p></div><div class="focus-list"><article class="focus-item"><h4>先修問題導向表</h4><p>補齊 active／resolved 狀態、日期與病程變化，恢復 POMR 的臨床用途。</p></article><article class="focus-item"><h4>把回饋寫成可行動教學</h4><p>由「簽核／修飾文字」轉為針對臨床推理、病史與 PE 矛盾的具體回饋。</p></article><article class="focus-item"><h4>檢視優良名額制度</h4><p>固定 5／5／5 名額每季犧牲的組別不同，建議討論比例制、門檻制或混合制。</p></article></div></section>`;
}

function futureHtml() {
  return `<section class="future-card"><div class="future-icon">＋</div><div><h2>下一季（10–12 月）</h2><p>尚待上傳病歷審查簡報。沿用本頁資料格式後，可直接補上季度指標、月份趨勢、優良名單與 AI 回饋，持續累積過去與未來的病歷審查脈絡。</p></div><span class="future-tag">待上傳</span></section>`;
}

function summaryView() {
  return `<div class="content-wrap"><div class="content-header"><div><p class="eyebrow">MEDICAL EDUCATION COMMITTEE REPORT</p><h2>Q2 × Q3：量增加，尺度穩定，全人照護向上</h2></div><p class="header-note">這一頁可作為醫教會報告的開場總結；向下可回看每一季的完整資料。</p></div>${statsHtml([["兩季合計抽審", "519", "204 + 315 本"], ["兩季總平均", "64.63", "兩季合計", "accent"], ["Q3 全人照護", "26.7%", "較 Q2 +3.7 個百分點", "soft"], ["兩季未達 60 分", "56 本", "比例皆為 10.8%"]])}${comparisonHtml()}${methodHtml()}${insightsHtml()}${futureHtml()}</div>`;
}

function monthlyHtml(quarter) {
  const rows = quarter.monthly;
  const [total] = rows.slice(-1);
  return `<section class="block"><div class="block-heading"><h3>月度抽審結果</h3><p>抽審量逐月變化，平均仍落在 64–65 分</p></div><div class="monthly-layout"><div class="monthly-table-wrap"><table class="data-table monthly-table"><thead><tr><th>月份</th><th>抽審本數</th><th>病歷總平均</th><th>學員平均</th><th>指導評比</th><th>全人照護</th><th>未達 60</th></tr></thead><tbody>${rows.map((row) => `<tr class="${row === total ? "total-row" : ""}"><td>${row[0]}</td><td><span class="mini-bar"><span style="width:${Math.round((row[1] / total[1]) * 100)}%"></span></span>${row[1]}</td><td>${row[2]}</td><td>${row[3]}</td><td>${row[4]}</td><td>${row[5]}</td><td>${row[6]}</td></tr>`).join("")}</tbody></table></div><div class="rating-card"><h3>單項評分等級分布</h3><p>第 1–35 項；5 分須有具體證據</p><div class="rating-stack">${quarter.rating.map((item) => `<span style="width:${item[1]}%;background:${item[2]}" title="${item[0]} ${item[1]}%"></span>`).join("")}</div><div class="rating-legend">${quarter.rating.map((item) => `<div><span><i class="legend-dot" style="background:${item[2]}"></i>${item[0]}</span><b>${item[1]}%</b></div>`).join("")}</div></div></div><p class="source-note"><span>閱讀方式：</span>病歷總平均為主治總分；學員平均為住院醫師負責項目；指導評比 = 80 ＋ 第 33 項 ＋ 第 35 項。</p></section>`;
}

function ranksHtml(data) {
  return `<section class="block"><div class="block-heading"><h3>病歷書寫成績優良名單</h3><p>依主治醫師部別分組；同分以本數多者在前</p></div><div class="verification-note"><strong>學員名單提醒</strong>以上名單為Ａ+病歷審查初步結果，仍需人工驗證。第三季饒文育、唐瑞源同時列入內／外科系，是否擇一頒發待確認。</div><div class="rank-grid">${data.map((group) => `<div class="rank-group"><h4>${group.title}</h4><table class="data-table"><thead><tr><th>學員</th><th>學員科別／備註</th><th>平均</th></tr></thead><tbody>${group.rows.map((row) => `<tr><td>${row[0]}</td><td>${row[1]}</td><td>${row[2]}</td></tr>`).join("")}</tbody></table></div>`).join("")}</div></section>`;
}

function detailHtml(data) {
  const lists = (items) => `<ul class="bullet-list">${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
  return `<div class="content-wrap"><div class="content-header"><div><p class="eyebrow">${data.kicker}</p><h2>${data.title}</h2></div><p class="header-note">${data.note}</p></div>${statsHtml(data.stats)}<div class="verification-note global-award-note"><strong>Q2／Q3 獲獎名單提醒</strong>以上名單為Ａ+病歷審查初步結果，仍需人工驗證。第三季饒文育、唐瑞源同時列入內／外科系，是否擇一頒發待確認。</div>${monthlyHtml(data)}${ranksHtml(data)}<section class="two-col"><div class="block"><div class="block-heading"><h3>科部前三名</h3><p>限本季受審 ≥3 本之科別</p></div><div class="list-group"><h4>內科系</h4>${lists([data.departments[0]])}</div><div class="list-group"><h4>外科系</h4>${lists([data.departments[1]])}</div></div><div class="block"><div class="block-heading"><h3>主治醫師病歷指導</h3><p>指導評比 = 80 ＋ 第 33 項 ＋ 第 35 項</p></div><div class="list-group"><h4>優良名單</h4>${lists(data.attendings.slice(0, 2))}</div><div class="list-group"><h4>門檻觀察</h4>${lists([data.attendings[2]])}</div></div></section><section class="two-col"><div class="block"><div class="block-heading"><h3>AI 評語指出的共通問題</h3><p>評分最低等級 1 分之結構性問題</p></div>${lists(data.weaknesses)}</div><div class="block"><div class="block-heading"><h3>做得好的地方同樣看得見</h3><p>可轉化為教學示範</p></div>${lists(data.strengths)}</div></section><section class="block dark"><div class="block-heading"><h3>輔導機制與下一步</h3><p>把本季結果接回教學現場</p></div>${lists(data.next)}<p class="source-note"><span>資料來源：</span>${data.source}｜本季報告頁面 2–14</p></section></div>`;
}

function render(view, shouldScroll = true) {
  navButtons.forEach((button) => {
    const active = button.dataset.view === view;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", String(active));
  });
  if (view === "summary") content.innerHTML = summaryView();
  else if (view === "q4") content.innerHTML = `<div class="content-wrap">${futureHtml()}</div>`;
  else {
    window.activeQuarter = quarters[view];
    content.innerHTML = detailHtml(window.activeQuarter);
  }
  if (shouldScroll) content.scrollIntoView({ behavior: "smooth", block: "start" });
}

navButtons.forEach((button) => button.addEventListener("click", () => render(button.dataset.view)));
document.querySelector("[data-jump]").addEventListener("click", () => render("summary"));
window.activeQuarter = quarters.q3;
render("summary", false);
