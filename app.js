const officialSources = {
  annual2025: {
    label: "《2025年度北京历史文化名城保护大事记》及保护对象名录",
    publisher: "北京市规划和自然资源委员会",
    published: "2026-06-09",
    url: "https://ghzrzyw.beijing.gov.cn/zhengwuxinxi/tzgg/sj/202606/t20260609_4692663.html",
    pdf: "https://ghzrzyw.beijing.gov.cn/zhengwuxinxi/tzgg/sj/202606/P020260609539051965696.pdf"
  },
  annual2024: {
    label: "《2024年度北京历史文化名城保护大事记》及保护对象名录",
    publisher: "北京市规划和自然资源委员会",
    published: "2025-06-25",
    url: "https://ghzrzyw.beijing.gov.cn/zhengwuxinxi/tzgg/sj/202506/t20250625_4124771.html",
    pdf: "https://ghzrzyw.beijing.gov.cn/zhengwuxinxi/tzgg/sj/202506/P020250625583165896452.pdf"
  },
  annual2023: {
    label: "《2023年度北京历史文化名城保护大事记》及保护对象名录",
    publisher: "北京市规划和自然资源委员会",
    published: "2024-06-05",
    url: "https://ghzrzyw.beijing.gov.cn/zhengwuxinxi/tzgg/sj/202406/t20240605_3705324.html",
    pdf: "https://ghzrzyw.beijing.gov.cn/zhengwuxinxi/tzgg/sj/202406/P020240606371946533153.pdf"
  },
  annual2022: {
    label: "《2022年度北京历史文化名城保护大事记》",
    publisher: "北京市规划和自然资源委员会",
    published: "2023-05-05",
    url: "https://ghzrzyw.beijing.gov.cn/zhengwuxinxi/tzgg/sj/202305/t20230505_3087535.html",
    pdf: "https://ghzrzyw.beijing.gov.cn/zhengwuxinxi/tzgg/sj/202305/P020230505549530227141.pdf"
  },
  plan2030: {
    label: "《北京市“十五五”时期历史文化名城保护发展规划》",
    publisher: "北京市人民政府",
    published: "2026-11-09",
    url: "https://www.beijing.gov.cn/ywdt/gzdt/202611/t20261109_4937822.html"
  }
};

// Official snapshot data from the annexes to the 2024 and 2025 annual reports.
const annualData = [
  {
    year: 2022,
    asOf: "2022-12",
    traditionalPlaceNames: 598
  },
  {
    year: 2023,
    asOf: "2023-12",
    worldHeritage: 7,
    nationalProtected: 135,
    municipalProtected: 257,
    historicBuildings: 1056,
    historicDistricts: 49,
    traditionalVillages: 26,
    traditionalPlaceNames: 1157
  },
  {
    year: 2024,
    asOf: "2025-02",
    worldHeritage: 8,
    nationalProtected: 135,
    municipalProtected: 257,
    historicBuildings: 1056,
    historicDistricts: 49,
    traditionalVillages: 26,
    traditionalPlaceNames: 1578
  },
  {
    year: 2025,
    asOf: "2025-12",
    worldHeritage: 8,
    nationalProtected: 135,
    municipalProtected: 257,
    historicBuildings: 1056,
    historicDistricts: 49,
    traditionalVillages: 26,
    traditionalPlaceNames: 2045
  }
];

const datasetStart = "2022-01-01";
const datasetEnd = "2025-12-31";

const cases = [
  {
    id: "tongxinghe-restoration",
    year: 2022,
    date: "2022-03",
    theme: "保护更新",
    location: "东城区",
    title: "同兴和木器店：历史建筑保护修缮启动",
    summary: "北京市历史建筑挂牌保护工作全面推进期间，同兴和木器店等试点开展保护修缮，为后续活化运营保留建筑本体与历史风貌。",
    quote: "历史建筑挂牌、建档与修缮试点协同推进。",
    result: "历史建筑修缮试点推进",
    scene: "commerce",
    image: "assets/cases/tongxinghe.jpg",
    imageCaption: "同兴和木器店修缮前实景",
    imageCredit: "图源：北京市东城区人民政府（2022）",
    imageSourceUrl: "https://www.bjdch.gov.cn/ywdt/dcyw/202209/t20220906_2972116.html",
    sourceUrl: officialSources.annual2022.pdf,
    sourceName: officialSources.annual2022.label,
    facts: [
      ["官方发布日期", "2022 年 3 月"],
      ["所在区域", "东城区"],
      ["工作类型", "挂牌保护 / 修缮试点"],
      ["后续进展", "2025 年修缮后投入运营"]
    ]
  },
  {
    id: "tongxinghe",
    year: 2025,
    date: "2025-12",
    theme: "活化利用",
    location: "东城区",
    title: "同兴和木器店：首个历史建筑修缮示范项目",
    summary: "同兴和木器店修缮后正式起租，用于商会办公、文化展示、历史交流与公益宣传，探索“以用促保、以保赋能”的历史建筑活化路径。",
    quote: "北京市首个历史建筑修缮示范项目正式投入运营。",
    result: "全市首个历史建筑修缮示范项目",
    scene: "commerce",
    image: "assets/cases/tongxinghe.jpg",
    imageCaption: "同兴和木器店修缮前实景",
    imageCredit: "图源：北京市东城区人民政府（2022）",
    imageSourceUrl: "https://www.bjdch.gov.cn/ywdt/dcyw/202209/t20220906_2972116.html",
    sourceUrl: officialSources.annual2025.pdf,
    sourceName: officialSources.annual2025.label,
    facts: [
      ["官方发布日期", "2025 年 12 月"],
      ["年度租金", "70 万元"],
      ["使用方向", "文化展示 / 公益宣传"],
      ["发布单位", "北京名城委办公室"]
    ]
  },
  {
    id: "wanping",
    year: 2025,
    date: "2025-08",
    theme: "保护更新",
    location: "丰台区",
    title: "卢沟桥宛平城历史文化街区焕新开放",
    summary: "街区经系统性改造提升后重新开放，以“针灸式”改造推进宛平城博物馆之城建设，并实行“馆桥城园”一体化运营管理。",
    quote: "历史文化街区完成系统提升后重新向公众开放。",
    result: "街区系统提升后重新开放",
    scene: "community",
    image: "assets/cases/wanping.jpg",
    imageCaption: "卢沟桥宛平城实景",
    imageCredit: "图源：北京日报 / 首都之窗（2026）",
    imageSourceUrl: "https://www.beijing.gov.cn/fuwu/bmfw/sy/jrts/202607/t20260709_4753744.html",
    sourceUrl: officialSources.annual2025.pdf,
    sourceName: officialSources.annual2025.label,
    facts: [
      ["官方发布日期", "2025 年 8 月"],
      ["所在区域", "丰台区"],
      ["更新方式", "针灸式改造"],
      ["运营方式", "馆桥城园一体化"]
    ]
  },
  {
    id: "xinglong",
    year: 2025,
    date: "2025-07",
    theme: "保护更新",
    location: "东城区",
    title: "前门西兴隆街恢复性修建项目全面完工",
    summary: "项目完成约 1.46 万平方米沿街建筑恢复性修建和约 760 米市政环境整治提升，在保留传统风貌基础上改善街区公共环境。",
    quote: "在修旧如旧、保留传统风貌的基础上，形成宜居、宜商、宜游的街区空间。",
    result: "恢复性修建约 1.46 万平方米",
    scene: "baitasi",
    image: "assets/cases/xinglong.jpg",
    imageCaption: "前门西兴隆街实景",
    imageCredit: "图源：北京市东城区人民政府（2026）",
    imageSourceUrl: "https://www.bjdch.gov.cn/ywdt/mtgz/202601/t20260115_4433663.html",
    sourceUrl: officialSources.annual2025.pdf,
    sourceName: officialSources.annual2025.label,
    facts: [
      ["官方发布日期", "2025 年 7 月"],
      ["恢复性修建", "约 1.46 万平方米"],
      ["环境整治", "约 760 米"],
      ["设计团队", "7 位建筑师及照明专家"]
    ]
  },
  {
    id: "xiannongtan",
    year: 2024,
    date: "2024-12",
    theme: "文化传播",
    location: "东城区",
    title: "先农坛庆成宫：历时近 30 年腾退修缮后首次开放",
    summary: "560 余年历史的先农坛庆成宫首次向观众开放，成为北京古代建筑博物馆的一部分，并同步推出中轴线申遗保护成果展。",
    quote: "先农坛内坛区域实现整体开放，中轴线遗产价值进一步可感可及。",
    result: "560 余年历史建筑首次开放",
    scene: "axis",
    image: "assets/cases/xiannongtan.jpg",
    imageCaption: "先农坛庆成宫实景",
    imageCredit: "图源：首都之窗（2024）",
    imageSourceUrl: "https://www.beijing.gov.cn/fuwu/bmfw/sy/jrts/202412/t20241222_3970795.html",
    sourceUrl: officialSources.annual2024.pdf,
    sourceName: officialSources.annual2024.label,
    facts: [
      ["官方发布日期", "2024 年 12 月"],
      ["腾退修缮", "历时近 30 年"],
      ["建筑历史", "560 余年"],
      ["开放形式", "常设展与专题展"]
    ]
  },
  {
    id: "zhengyangmen",
    year: 2024,
    date: "2024-12",
    theme: "文化传播",
    location: "东城区",
    title: "正阳门箭楼：时隔 30 余年重新向社会开放",
    summary: "正阳门箭楼在中轴线申遗成功后重新开放，设置中轴线专题展览、非遗展示与文化客厅，成为中轴线遗产展示的重要节点。",
    quote: "中轴线申遗成功后，又一处重要遗产点向社会开放。",
    result: "时隔 30 余年重新开放",
    scene: "culture",
    image: "assets/cases/zhengyangmen.jpg",
    imageCaption: "正阳门建筑群实景",
    imageCredit: "图源：首都之窗（2026）",
    imageSourceUrl: "https://www.beijing.gov.cn/fuwu/bmfw/sy/jrts/202607/t20260728_4793549.html",
    sourceUrl: officialSources.annual2024.pdf,
    sourceName: officialSources.annual2024.label,
    facts: [
      ["官方发布日期", "2024 年 12 月"],
      ["关闭至开放", "30 余年"],
      ["专题展览", "北京中轴线主题"],
      ["开放空间", "文化客厅 / 非遗展示"]
    ]
  }
];

const themes = [
  { name: "世界文化遗产", key: "worldHeritage", unit: "项", short: "世界遗产 · 8 项", description: "北京世界文化遗产数量，包含 2024 年列入名录的北京中轴线。" },
  { name: "文物保护单位", key: "nationalProtected", unit: "处", short: "全国重点 · 135 处", description: "全国重点文物保护单位 135 处，另有北京市文物保护单位 257 处。" },
  { name: "历史建筑", key: "historicBuildings", unit: "处/栋", short: "已公布 · 1056 处/栋", description: "历史建筑保护名录持续完善，形成覆盖不同建筑类型的保护体系。" },
  { name: "历史文化街区", key: "historicDistricts", unit: "片", short: "保护名录 · 49 片", description: "以街区为单元推进整体保护与更新，强调风貌、生活和文化功能协同。" },
  { name: "中国传统村落", key: "traditionalVillages", unit: "处", short: "国家级 · 26 处", description: "传统村落保护与乡村振兴、文化传承和生态保护协同推进。" }
];

const state = {
  period: "1y",
  start: "2025-01-01",
  end: "2025-12-31",
  scene: "data",
  caseFilter: "全部"
};

const exportState = {
  format: "ppt",
  status: "idle",
  resultHtml: ""
};

const dom = {
  presetButtons: [...document.querySelectorAll(".preset-button")],
  sceneButtons: [...document.querySelectorAll(".scene-button")],
  startInput: document.getElementById("startDate"),
  endInput: document.getElementById("endDate"),
  applyButton: document.getElementById("applyDate"),
  heroRange: document.getElementById("heroRange"),
  heroSummary: document.getElementById("heroSummary"),
  rangeCaption: document.getElementById("rangeCaption"),
  availableStatus: document.getElementById("availableStatus"),
  metricGrid: document.getElementById("metricGrid"),
  trendChart: document.getElementById("trendChart"),
  trendTitle: document.getElementById("trendTitle"),
  trendCaption: document.getElementById("trendCaption"),
  chartFootnoteText: document.getElementById("chartFootnoteText"),
  chartSourceLink: document.getElementById("chartSourceLink"),
  analysisGrid: document.querySelector(".analysis-grid"),
  noDataPanel: document.getElementById("noDataPanel"),
  miniCaseMosaic: document.getElementById("miniCaseMosaic"),
  growthNumber: document.getElementById("growthNumber"),
  insightCopy: document.getElementById("insightCopy"),
  districtBars: document.getElementById("districtBars"),
  summaryTitle: document.getElementById("summaryTitle"),
  summaryCopy: document.getElementById("summaryCopy"),
  summaryInsight: document.getElementById("summaryInsight"),
  themeGrid: document.getElementById("themeGrid"),
  caseGrid: document.getElementById("caseGrid"),
  caseCount: document.getElementById("caseCount"),
  caseFilters: document.getElementById("caseFilters"),
  reportRange: document.getElementById("reportRange"),
  exportRange: document.getElementById("exportRange"),
  caseModal: document.getElementById("caseModal"),
  exportModal: document.getElementById("exportModal"),
  generatedModal: document.getElementById("generatedModal"),
  generatedFrame: document.getElementById("generatedFrame"),
  generatedType: document.getElementById("generatedType"),
  exportPreview: document.getElementById("exportPreview"),
  exportTitle: document.getElementById("exportModalTitle"),
  exportFormat: document.getElementById("exportFormat"),
  exportChecklist: document.getElementById("exportChecklist"),
  exportStatus: document.getElementById("exportStatus"),
  downloadResultButton: document.getElementById("downloadResultButton"),
  downloadFormatLabel: document.getElementById("downloadFormatLabel"),
  generateButton: document.getElementById("generateButton"),
  generateButtonLabel: document.getElementById("generateButtonLabel"),
  presentationButton: document.getElementById("presentationButton"),
  presentationExitButton: document.getElementById("presentationExitButton"),
  toast: document.getElementById("toast")
};

const formatInteger = (value) => new Intl.NumberFormat("zh-CN").format(Math.round(value));
const formatDecimal = (value) => Number(value).toFixed(1);
const dateDisplay = (iso, compact = false) => {
  const [year, month, day] = iso.split("-");
  return compact ? `${year}.${month}` : `${year}.${month}.${day}`;
};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getSelectedRecords() {
  const startYear = Number(state.start.slice(0, 4));
  const endYear = Number(state.end.slice(0, 4));
  const selected = annualData.filter((item) => item.year >= startYear && item.year <= endYear);
  if (selected.length) return selected;
  const eligible = annualData.filter((item) => item.year <= endYear);
  return eligible.length ? [eligible.at(-1)] : [];
}

function getLatestSnapshot(records) {
  return [...records].reverse().find((item) => Number.isFinite(item.historicBuildings)) || null;
}

function getPeriodCases() {
  const startYear = Number(state.start.slice(0, 4));
  const endYear = Number(state.end.slice(0, 4));
  return cases
    .filter((item) => item.year >= startYear && item.year <= endYear)
    .sort((a, b) => b.year - a.year);
}

function getRangeLabel(records) {
  if (!records.length) return "暂无官方指标快照";
  if (records.length === 1) {
    return `${records[0].year} 年度快照`;
  }
  return `${records[0].year} — ${records[records.length - 1].year}`;
}

function calculateDelta(records, key) {
  const current = getLatestSnapshot(records);
  if (!current || !Number.isFinite(current[key])) {
    return { label: "当前快照未提供该指标", value: 0 };
  }
  const currentIndex = annualData.findIndex((item) => item.year === current.year);
  const selectedBaseline = records
    .filter((item) => item.year < current.year && Number.isFinite(item[key]))
    .at(0);
  const previous = selectedBaseline || annualData
    .slice(0, Math.max(0, currentIndex))
    .reverse()
    .find((item) => Number.isFinite(item[key]));
  if (!previous || previous[key] === current[key]) {
    return { label: previous ? `较 ${previous.year} 年度无变化` : "首个官方快照", value: 0 };
  }
  const value = ((current[key] - previous[key]) / previous[key]) * 100;
  const baselineNote = records.length > 1 && records[0].year < previous.year
    ? "（首个完整快照）"
    : "";
  return {
    label: `较 ${previous.year} 年度${baselineNote} ${value >= 0 ? "+" : ""}${value.toFixed(1)}%`,
    value
  };
}

function sparkline(values, featured = false) {
  if (!values || values.length < 2) {
    return "";
  }
  const width = 240;
  const height = 52;
  const pad = 4;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const spread = max - min || 1;
  const points = values.map((value, index) => {
    const x = pad + (index / (values.length - 1)) * (width - pad * 2);
    const y = height - pad - ((value - min) / spread) * (height - pad * 2);
    return [x, y];
  });
  const line = points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `M ${points[0][0]} ${height - pad} L ${points.map(([x, y]) => `${x} ${y}`).join(" L ")} L ${points.at(-1)[0]} ${height - pad} Z`;

  return `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${featured ? "重点" : "指标"}变化趋势">
      <path class="spark-area" d="${area}"></path>
      <polyline class="spark-line" points="${line}"></polyline>
    </svg>
  `;
}

function metricCard(metric, index, records) {
  const current = getLatestSnapshot(records);
  if (!current) return "";
  const delta = calculateDelta(records, metric.key);
  const isNeutralDelta = delta.label.includes("无变化") || delta.label.includes("首个");
  const source = current.year === 2023
    ? officialSources.annual2023
    : current.year === 2024
      ? officialSources.annual2024
      : officialSources.annual2025;
  const currentIndex = annualData.findIndex((item) => item.year === current.year);
  const values = (records.length > 1
    ? records
    : annualData.slice(Math.max(0, currentIndex - 1), currentIndex + 1))
    .map((item) => item[metric.key])
    .filter(Number.isFinite);

  return `
    <article class="metric-card">
      <div class="metric-head">
        <span class="metric-label">${metric.label}</span>
      </div>
      <div class="metric-value">
        <strong>${formatInteger(current[metric.key])}</strong>
        <span>${metric.unit}</span>
      </div>
      <div class="metric-delta">
        <span class="delta-arrow" aria-hidden="true">${isNeutralDelta ? "·" : delta.value >= 0 ? "↗" : "↘"}</span>
        ${delta.label}
      </div>
      <a class="metric-source" href="${source.pdf}" target="_blank" rel="noopener noreferrer">
        来源：${current.year} 年度保护对象名录 ↗
      </a>
      <div class="metric-spark">${sparkline(values, index === 0)}</div>
    </article>
  `;
}

function renderCaseModeMetrics(periodCases) {
  const coveredThemes = new Set(periodCases.map((item) => item.theme)).size;
  const coveredYears = new Set(periodCases.map((item) => item.year)).size;
  const metrics = [
    { label: "官方发布案例", value: periodCases.length, unit: "个" },
    { label: "覆盖工作主题", value: coveredThemes, unit: "类" },
    { label: "覆盖发布年度", value: coveredYears, unit: "年" },
    { label: "官方资料来源", value: 2, unit: "份" }
  ];

  dom.metricGrid.innerHTML = metrics.map((metric, index) => `
    <article class="metric-card">
      <div class="metric-head">
        <span class="metric-label">${metric.label}</span>
      </div>
      <div class="metric-value">
        <strong>${metric.value}</strong>
        <span>${metric.unit}</span>
      </div>
      <div class="metric-delta">
        <span class="delta-arrow" aria-hidden="true">文</span>
        以案例与来源资料补充阶段成效
      </div>
    </article>
  `).join("");
}

function renderMetrics(totals, records, periodCases) {
  if (state.scene === "cases") {
    renderCaseModeMetrics(periodCases);
    return;
  }

  const metrics = [
    { label: "传统地名", key: "traditionalPlaceNames", unit: "个" },
    { label: "世界文化遗产", key: "worldHeritage", unit: "项" },
    { label: "历史建筑", key: "historicBuildings", unit: "处/栋" },
    { label: "历史文化街区", key: "historicDistricts", unit: "片" }
  ];

  dom.metricGrid.innerHTML = metrics
    .map((metric, index) => metricCard(metric, index, records))
    .join("");
}

function renderTrendChart(records) {
  const current = getLatestSnapshot(records);
  if (!current) {
    dom.trendChart.innerHTML = `<div class="case-empty">当前时段暂无官方指标快照</div>`;
    dom.trendTitle.textContent = "暂无可用数据";
    dom.trendCaption.textContent = "官方公开资料";
    dom.chartFootnoteText.textContent = "请调整时段或切换到案例模式。";
    return;
  }

  const trendRecords = records.filter((item) => Number.isFinite(item.traditionalPlaceNames));
  if (trendRecords.length >= 2) {
    const chartWidth = 820;
    const chartHeight = 300;
    const padding = { top: 34, right: 42, bottom: 44, left: 54 };
    const innerWidth = chartWidth - padding.left - padding.right;
    const innerHeight = chartHeight - padding.top - padding.bottom;
    const values = trendRecords.map((item) => item.traditionalPlaceNames);
    const maxValue = Math.max(...values) * 1.12;
    const xForIndex = (index) => padding.left + (index / (values.length - 1)) * innerWidth;
    const yForValue = (value) => padding.top + innerHeight - (value / maxValue) * innerHeight;
    const points = values.map((value, index) => [xForIndex(index), yForValue(value)]);
    const line = points.map(([x, y], index) => `${index === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
    const area = `${line} L ${points.at(-1)[0].toFixed(1)} ${padding.top + innerHeight} L ${points[0][0].toFixed(1)} ${padding.top + innerHeight} Z`;
    const grid = [0, 0.5, 1].map((ratio) => {
      const y = padding.top + innerHeight * ratio;
      const value = Math.round(maxValue * (1 - ratio));
      return `<line class="chart-grid-line" x1="${padding.left}" y1="${y}" x2="${chartWidth - padding.right}" y2="${y}"></line>
        <text class="chart-axis-label" x="${padding.left - 12}" y="${y + 3}" text-anchor="end">${formatInteger(value)}</text>`;
    }).join("");
    const labels = trendRecords.map((item, index) => `
      <text class="chart-axis-label" x="${xForIndex(index)}" y="${chartHeight - 14}" text-anchor="middle">${item.year}</text>
      <text class="chart-value-label" x="${xForIndex(index)}" y="${points[index][1] - 12}" text-anchor="middle">${formatInteger(values[index])}</text>
    `).join("");
    const dots = points.map(([x, y], index) => `
      <circle class="chart-point" cx="${x}" cy="${y}" r="4.5">
        <title>${trendRecords[index].year} 年：传统地名 ${formatInteger(values[index])} 个</title>
      </circle>
    `).join("");

    dom.trendChart.innerHTML = `
      <svg viewBox="0 0 ${chartWidth} ${chartHeight}" role="img" aria-labelledby="trendSvgTitle trendSvgDesc">
        <title id="trendSvgTitle">传统地名保护名录数量变化</title>
        <desc id="trendSvgDesc">展示 ${trendRecords[0].year} 至 ${trendRecords.at(-1).year} 年官方公布的传统地名保护名录数量。</desc>
        ${grid}
        ${labels}
        <path class="chart-area-main" d="${area}"></path>
        <path class="chart-line-main" d="${line}"></path>
        ${dots}
      </svg>
    `;
    dom.trendTitle.textContent = "传统地名保护名录变化";
    dom.trendCaption.textContent = `${trendRecords[0].year}—${trendRecords.at(-1).year} · 单位：个`;
    dom.chartFootnoteText.textContent = records[0]?.year === 2022
      ? "2022 年仅公布传统地名相关快照；历史建筑等其他对象自 2023 年度起采用完整名录比较。"
      : "展示所选时段内官方公布的传统地名保护名录数量，统计口径保持一致。";
    dom.chartSourceLink.href = officialSources.annual2025.pdf;
    dom.chartSourceLink.textContent = "来源：北京市规划和自然资源委员会 ↗";
    return;
  }

  const chartWidth = 820;
  const rowHeight = 44;
  const chartHeight = 300;
  const rows = [
    { label: "传统地名", value: current.traditionalPlaceNames, color: "A92225" },
    { label: "历史建筑", value: current.historicBuildings, color: "244F45" },
    { label: "文保单位合计", value: current.nationalProtected + current.municipalProtected, color: "B58A4B" },
    { label: "历史文化街区", value: current.historicDistricts, color: "A92225" },
    { label: "中国传统村落", value: current.traditionalVillages, color: "244F45" },
    { label: "世界文化遗产", value: current.worldHeritage, color: "B58A4B" }
  ];
  const maxValue = Math.max(...rows.map((row) => row.value));
  const barX = 150;
  const barWidth = 560;
  const shapes = rows.map((row, index) => {
    const y = 24 + index * rowHeight;
    const width = Math.max(10, Math.sqrt(row.value / maxValue) * barWidth);
    return `
      <text class="chart-axis-label" x="125" y="${y + 16}" text-anchor="end" style="font-size:11px">${row.label}</text>
      <rect x="${barX}" y="${y + 3}" width="${barWidth}" height="16" rx="8" fill="rgba(29,37,34,.05)"></rect>
      <rect x="${barX}" y="${y + 3}" width="${width}" height="16" rx="8" fill="#${row.color}" opacity="${index === 0 ? 1 : 0.82}">
        <title>${row.label}：${formatInteger(row.value)}</title>
      </rect>
      <text class="chart-value-label" x="${barX + width + 10}" y="${y + 16}">${formatInteger(row.value)}</text>
    `;
  }).join("");

  dom.trendChart.innerHTML = `
    <svg viewBox="0 0 ${chartWidth} ${chartHeight}" role="img" aria-labelledby="trendSvgTitle trendSvgDesc">
      <title id="trendSvgTitle">北京历史文化名城保护对象家底</title>
      <desc id="trendSvgDesc">以截至${current.asOf}的官方保护对象名录展示传统地名、历史建筑、文物保护单位、历史文化街区、传统村落和世界文化遗产的数量。条形使用平方根比例以兼顾不同数量级。</desc>
      ${shapes}
    </svg>
  `;

  dom.trendTitle.textContent = "保护对象存量结构";
  dom.trendCaption.textContent = `官方名录 · 截至 ${current.asOf}`;
  dom.chartFootnoteText.textContent = "各类保护对象的认定单位和统计范围不同，条形采用平方根比例，仅用于同屏观察数量级，不能相加。";
  const source = current.year === 2024 ? officialSources.annual2024 : officialSources.annual2025;
  dom.chartSourceLink.href = source.pdf;
  dom.chartSourceLink.textContent = `来源：${current.year} 年度保护对象名录 ↗`;
}

function renderDistricts(records) {
  const has2022 = records.some((item) => item.year === 2022);
  const sources = [
    { index: "01", label: "2025 年度名录", source: officialSources.annual2025 },
    { index: "02", label: "2024 年度名录", source: officialSources.annual2024 },
    { index: "03", label: "2023 年度名录", source: officialSources.annual2023 },
    ...(has2022 ? [{ index: "04", label: "2022 年度大事记", source: officialSources.annual2022 }] : [])
  ];
  const title = document.querySelector(".district-title");
  if (title) {
    title.innerHTML = "<span>官方资料来源</span><span>可追溯</span>";
  }
  dom.districtBars.innerHTML = sources.map((item) => `
    <a class="source-row" href="${item.source.url}" target="_blank" rel="noopener noreferrer">
      <span class="source-index">${item.index}</span>
      <span>
        <strong>${item.label}</strong>
        <small>${item.source.publisher}</small>
      </span>
      <span aria-hidden="true">↗</span>
    </a>
  `).join("");
}

function renderInsight(totals, records) {
  const current = getLatestSnapshot(records);
  const currentIndex = current ? annualData.findIndex((item) => item.year === current.year) : -1;
  const selectedBaseline = records
    .filter((item) => current && item.year < current.year && Number.isFinite(item.traditionalPlaceNames))
    .at(0);
  const previous = selectedBaseline || (currentIndex > 0
    ? annualData.slice(0, currentIndex).reverse().find((item) => Number.isFinite(item.traditionalPlaceNames))
    : null);
  if (current && previous && current.traditionalPlaceNames !== previous.traditionalPlaceNames) {
    const difference = current.traditionalPlaceNames - previous.traditionalPlaceNames;
    dom.growthNumber.textContent = `${difference >= 0 ? "+" : ""}${formatInteger(difference)}`;
    dom.growthNumber.nextElementSibling.textContent = "传统地名较上一版名录";
    dom.insightCopy.textContent = `传统地名由 ${previous.year} 年的 ${formatInteger(previous.traditionalPlaceNames)} 个增至 ${current.year} 年的 ${formatInteger(current.traditionalPlaceNames)} 个，反映保护对象认定与名录更新持续推进。`;
  } else {
    dom.growthNumber.textContent = current ? `${current.worldHeritage}` : "—";
    dom.growthNumber.nextElementSibling.textContent = "世界文化遗产";
    dom.insightCopy.textContent = "北京中轴线于 2024 年列入《世界遗产名录》。官方资料显示，北京世界文化遗产数量达到 8 项。";
  }
  renderDistricts(records);
}

function renderSummary(totals, records, periodCases) {
  const current = getLatestSnapshot(records);
  const rangeLabel = getRangeLabel(records);
  const startYear = Number(state.start.slice(0, 4));
  const endYear = Number(state.end.slice(0, 4));
  const selectedRangeLabel = startYear === endYear
    ? `${endYear} 年度`
    : `${startYear} — ${endYear}`;

  dom.heroRange.textContent = records.length ? selectedRangeLabel : rangeLabel;
  dom.heroSummary.textContent = current ? `官方数据截至 ${current.asOf}` : "案例资料专题";
  dom.reportRange.textContent = `${dateDisplay(state.start, true)} — ${dateDisplay(state.end, true)}`;
  dom.exportRange.textContent = dom.reportRange.textContent;
  const firstAvailableYear = records[0]?.year;
  const coverageNote = current && firstAvailableYear && firstAvailableYear > startYear
    ? ` · 官方快照覆盖 ${firstAvailableYear}—${current.year}`
    : "";
  dom.rangeCaption.textContent = current
    ? `筛选时段：${dateDisplay(state.start)} — ${dateDisplay(state.end)} · 最新快照截至 ${current.asOf}${coverageNote}`
    : `筛选时段：${dateDisplay(state.start)} — ${dateDisplay(state.end)} · 暂无指标快照`;

  if (state.scene === "cases") {
    dom.summaryTitle.textContent = "以真实项目，记录名城变化";
    dom.summaryCopy.textContent = `当前时段呈现 ${periodCases.length} 个来自北京市官方年度发布的项目案例，从实施方式、开放利用和公众体验等层面记录名城保护进展。`;
    dom.summaryInsight.textContent = periodCases.length
      ? `已引用 ${periodCases.length} 个官方案例，覆盖 ${new Set(periodCases.map((item) => item.theme)).size} 类工作主题。`
      : "当前时段暂无可展示案例，请调整筛选时段。";
    dom.availableStatus.classList.add("case-mode");
    dom.availableStatus.innerHTML = `<span class="status-dot"></span>${periodCases.length ? "官方案例视图" : "暂无可用案例"}`;
    return;
  }

  dom.summaryTitle.textContent = current ? "名城保护家底，清晰可查" : "当前时段暂无官方指标快照";
  dom.summaryCopy.textContent = current
    ? "本页数据来自北京市规划和自然资源委员会发布的年度名城保护大事记及保护对象名录。指标展示的是官方认定和公布的存量家底，不与项目数量或投资额混算。"
    : "请调整筛选时段，或在案例视图中查看当前时段可用的官方项目资料。";
  dom.summaryInsight.textContent = current
    ? `截至 ${current.asOf}，北京共有世界文化遗产 ${current.worldHeritage} 项、历史建筑 ${formatInteger(current.historicBuildings)} 处/栋、历史文化街区 ${current.historicDistricts} 片。`
    : "暂无可用指标快照。";
  dom.availableStatus.classList.remove("case-mode");
  const coverageLabel = firstAvailableYear === current?.year
    ? `${current.year} 年度快照`
    : `${firstAvailableYear}—${current?.year} 可比快照`;
  dom.availableStatus.innerHTML = current
    ? `<span class="status-dot"></span>官方公开数据 · ${coverageLabel}`
    : `<span class="status-dot"></span>暂无官方指标快照`;
}

function renderThemes(totals, records, periodCases) {
  const current = getLatestSnapshot(records);
  if (!current) {
    dom.themeGrid.innerHTML = `<div class="case-empty">当前时段暂无官方指标快照</div>`;
    return;
  }
  const maxValue = Math.max(...themes.map((theme) => current[theme.key]));

  dom.themeGrid.innerHTML = themes.map((theme, index) => {
    const value = current[theme.key];
    const progress = Math.max(10, Math.sqrt(value / maxValue) * 100);

    return `
      <article class="theme-card">
        <span class="theme-number">${theme.short}</span>
        <h3 class="theme-name">${theme.name}</h3>
        <div class="theme-value">
          <strong>${formatInteger(value)}</strong>
          <span>${theme.unit}</span>
        </div>
        <p class="theme-desc">${theme.description}</p>
        <div class="theme-progress" aria-hidden="true"><span style="width:${progress}%"></span></div>
      </article>
    `;
  }).join("");
}

function sceneMeta(scene) {
  const mapping = {
    baitasi: "白塔寺街区更新示意",
    axis: "中轴线空间示意",
    community: "共生院更新示意",
    culture: "胡同文化空间示意",
    commerce: "老商街活力示意"
  };
  return mapping[scene] || "案例场景示意";
}

function caseCard(caseItem, index) {
  const cardClass = index === 0 ? "featured" : index === 1 ? "related" : "";
  return `
    <article class="case-card ${cardClass}" data-case-id="${caseItem.id}" tabindex="0" role="button" aria-label="查看案例：${escapeHtml(caseItem.title)}">
      <div class="case-visual">
        <span class="case-year">${caseItem.year}</span>
        <img
          class="case-photo"
          src="${caseItem.image}"
          alt="${escapeHtml(caseItem.imageCaption)}"
          loading="eager"
          decoding="sync"
        />
        <div class="case-photo-scrim"></div>
        <span class="scene-caption">${caseItem.imageCredit}</span>
      </div>
      <div class="case-body">
        <div class="case-meta">
          <span>${caseItem.theme}</span>
          <span>${caseItem.location}</span>
          <span>官方 ${caseItem.year} 年度发布</span>
        </div>
        <h3 class="case-title">${caseItem.title}</h3>
        <p class="case-summary">${caseItem.summary}</p>
        <div class="case-foot">
          <span class="case-result">${caseItem.result}</span>
          <span class="case-arrow" aria-hidden="true">↗</span>
        </div>
      </div>
    </article>
  `;
}

function renderCases(periodCases) {
  const filtered = state.caseFilter === "全部"
    ? periodCases
    : periodCases.filter((item) => item.theme === state.caseFilter);

  dom.caseCount.textContent = String(filtered.length).padStart(2, "0");
  dom.caseGrid.innerHTML = filtered.length
    ? filtered.map((item, index) => caseCard(item, index)).join("")
    : `<div class="case-empty">当前时段与筛选条件下暂无可展示案例<br />正式版会提示补充资料或切换时段。</div>`;
  hydrateCasePhotos(dom.caseGrid);
}

function hydrateCasePhotos(root) {
  root.querySelectorAll("img.case-photo").forEach((image) => {
    const markState = () => {
      image.dataset.loadState = image.naturalWidth ? "loaded" : "error";
      image.dataset.naturalSize = `${image.naturalWidth}x${image.naturalHeight}`;
    };
    if (image.complete) {
      markState();
    } else {
      image.addEventListener("load", markState, { once: true });
      image.addEventListener("error", markState, { once: true });
    }
  });
}

function renderMiniMosaic(periodCases) {
  const gradients = [
    "linear-gradient(145deg, #b58b63, #553b29)",
    "linear-gradient(145deg, #476c61, #1e3932)",
    "linear-gradient(145deg, #a12a2d, #5e171a)",
    "linear-gradient(145deg, #cfb47e, #8e683e)"
  ];
  const items = periodCases.slice(0, 3);
  dom.miniCaseMosaic.innerHTML = items.map((item, index) => `
    <div class="mosaic-item" style="--mosaic:${gradients[index]}">
      <span>${item.title.split("：")[0]}</span>
    </div>
  `).join("");
}

function renderNoData(periodCases) {
  const isCaseMode = state.scene === "cases";
  dom.analysisGrid.hidden = isCaseMode;
  dom.noDataPanel.hidden = !isCaseMode;
  if (isCaseMode) {
    renderMiniMosaic(periodCases);
  }
}

function renderAll() {
  const records = getSelectedRecords();
  const current = getLatestSnapshot(records);
  const periodCases = getPeriodCases();

  renderSummary(current, records, periodCases);
  renderMetrics(current, records, periodCases);
  renderTrendChart(records);
  renderInsight(current, records);
  renderThemes(current, records, periodCases);
  renderCases(periodCases);
  renderNoData(periodCases);
}

function selectPreset(period) {
  state.period = period;
  state.scene = "data";
  if (period === "1y") {
    state.start = "2025-01-01";
    state.end = "2025-12-31";
  } else if (period === "3y") {
    state.start = "2023-01-01";
    state.end = "2025-12-31";
  } else {
    state.start = "2021-01-01";
    state.end = "2025-12-31";
  }
  dom.startInput.value = state.start;
  dom.endInput.value = state.end;
  dom.presetButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.period === period);
  });
  dom.sceneButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.scene === "data");
  });
  renderAll();
}

function applyCustomRange() {
  const start = dom.startInput.value;
  const end = dom.endInput.value;
  if (!start || !end) {
    showToast("请选择完整的起止日期");
    return;
  }
  if (start > end) {
    showToast("开始日期不能晚于结束日期");
    return;
  }
  if (start < datasetStart || end > datasetEnd) {
    showToast(`请选择 ${datasetStart.slice(0, 4)}—${datasetEnd.slice(0, 4)} 年范围内的日期`);
    return;
  }
  state.start = start;
  state.end = end;
  state.period = "custom";
  dom.presetButtons.forEach((button) => button.classList.remove("active"));
  renderAll();
  showToast(`已切换至 ${dateDisplay(start, true)} — ${dateDisplay(end, true)}`);
}

function setScene(scene) {
  state.scene = scene;
  dom.sceneButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.scene === scene);
  });
  renderAll();
}

function showToast(message) {
  dom.toast.textContent = message;
  dom.toast.classList.add("visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    dom.toast.classList.remove("visible");
  }, 2400);
}

function setPresentationMode(active) {
  document.body.classList.toggle("presentation-mode", active);
  dom.presentationButton.setAttribute("aria-pressed", String(active));
  dom.presentationButton.innerHTML = active
    ? `退出演示 <span aria-hidden="true">↙</span>`
    : `演示模式 <span aria-hidden="true">↗</span>`;
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (active) {
    window.setTimeout(() => dom.presentationExitButton.focus({ preventScroll: true }), 250);
  } else {
    dom.presentationButton.focus({ preventScroll: true });
  }
}

function openModal(modal) {
  modal.hidden = false;
  document.body.classList.add("modal-open");
  const closeButton = modal.querySelector(".modal-close");
  if (closeButton) closeButton.focus({ preventScroll: true });
}

function closeModal(modal) {
  modal.hidden = true;
  if (dom.caseModal.hidden && dom.exportModal.hidden && dom.generatedModal.hidden) {
    document.body.classList.remove("modal-open");
  }
}

function openCaseModal(caseId) {
  const caseItem = cases.find((item) => item.id === caseId);
  if (!caseItem) return;
  const visual = document.getElementById("caseModalVisual");
  visual.innerHTML = `
    <img class="case-photo" src="${caseItem.image}" alt="${escapeHtml(caseItem.imageCaption)}" />
    <div class="case-photo-scrim"></div>
    <span class="scene-caption">${caseItem.imageCredit}</span>
  `;
  hydrateCasePhotos(visual);
  document.getElementById("caseModalMeta").textContent = `${caseItem.year} / ${caseItem.theme} / ${caseItem.location}`;
  document.getElementById("caseModalTitle").textContent = caseItem.title;
  document.getElementById("caseModalSummary").textContent = caseItem.summary;
  document.getElementById("caseModalQuote").textContent = caseItem.quote;
  const officialLink = document.getElementById("caseOfficialLink");
  officialLink.href = caseItem.sourceUrl;
  officialLink.setAttribute("title", caseItem.sourceName);
  const imageLink = document.getElementById("caseImageSourceLink");
  imageLink.href = caseItem.imageSourceUrl;
  imageLink.setAttribute("title", `${caseItem.imageCaption} · ${caseItem.imageCredit}`);
  document.getElementById("caseFacts").innerHTML = caseItem.facts.map(([label, value]) => `
    <div class="case-fact">
      <span>${label}</span>
      <strong>${value}</strong>
    </div>
  `).join("");
  openModal(dom.caseModal);
}

function previewDeckMarkup() {
  const title = state.scene === "cases" ? "北京名城体检<br />官方案例汇编" : "北京名城体检<br />保护对象家底";
  const subtitle = state.scene === "cases" ? "指标资料不足时的案例化成果呈现" : "MVP 生成稿";
  return `
    <div class="preview-slide">
      <span class="preview-label">BEIJING HERITAGE REVIEW</span>
      <h3>${title}</h3>
      <p>${dom.reportRange.textContent} · ${subtitle}</p>
      <span class="preview-number">01</span>
    </div>
  `;
}

function previewReportMarkup() {
  const title = state.scene === "cases" ? "北京名城体检<br />官方案例报告" : "北京名城体检<br />保护对象家底报告";
  return `
    <div class="preview-slide report-preview">
      <span class="preview-label">北京市名城保护工作成效报告</span>
      <h3>${title}</h3>
      <p>${dom.reportRange.textContent}<br />MVP · 自动生成预览</p>
      <span class="preview-number">R</span>
    </div>
  `;
}

function generatedPagesMarkup(format) {
  const caseMode = state.scene === "cases";
  if (format === "ppt") {
    const slideNames = caseMode
      ? ["封面", "资料说明", "案例总览", "案例一", "案例二", "案例三", "观察与展望", "资料来源"]
      : ["封面", "数据摘要", "对象家底", "五类保护对象", "官方项目案例", "信息说明", "资料来源", "结束页"];
    return slideNames.map((name, index) => `
      <div class="mini-slide">
        <span>SLIDE ${String(index + 1).padStart(2, "0")}</span>
        <strong>${name}</strong>
      </div>
    `).join("");
  }

  const chapters = caseMode
    ? ["封面", "资料说明", "案例综述", "典型案例", "实施特点", "展望", "资料来源"]
    : ["封面", "核心摘要", "对象家底", "分类数据", "典型案例", "展望", "资料来源"];
  return chapters.map((name, index) => `
    <div class="mini-slide">
      <span>CHAPTER ${String(index + 1).padStart(2, "0")}</span>
      <strong>${name}</strong>
    </div>
  `).join("");
}

function renderExportModal() {
  const caseMode = state.scene === "cases";
  exportState.status = "idle";
  exportState.resultHtml = "";
  dom.exportPreview.classList.remove("generated");
  dom.exportStatus.className = "export-status";
  dom.exportStatus.innerHTML = `<span class="status-dot"></span>内容已准备就绪`;
  dom.downloadResultButton.hidden = true;
  dom.downloadFormatLabel.textContent = exportState.format === "ppt" ? "PPTX" : "DOCX";
  dom.generateButton.disabled = false;
  dom.generateButtonLabel.textContent = "开始生成";

  document.querySelectorAll(".export-tab").forEach((button) => {
    const isActive = button.dataset.exportTab === exportState.format;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });

  if (exportState.format === "ppt") {
    dom.exportTitle.textContent = caseMode ? "生成当前时段案例汇报" : "生成当前时段工作汇报";
    dom.exportFormat.textContent = "PPTX";
    dom.exportChecklist.innerHTML = caseMode
      ? `
        <li>当前时段资料状态说明</li>
        <li>可引用案例总览</li>
        <li>案例方法与实施成效</li>
        <li>阶段观察与工作展望</li>
        <li>资料来源与使用说明</li>
      `
      : `
        <li>官方公开数据快照</li>
        <li>保护对象存量结构</li>
        <li>五类保护对象家底</li>
        <li>官方发布项目案例</li>
        <li>政府网站来源与口径</li>
      `;
    dom.exportPreview.innerHTML = `${previewDeckMarkup()}<div class="preview-pages">${generatedPagesMarkup("ppt")}</div>`;
  } else {
    dom.exportTitle.textContent = caseMode ? "生成当前时段案例报告" : "生成当前时段成效报告";
    dom.exportFormat.textContent = "DOCX";
    dom.exportChecklist.innerHTML = caseMode
      ? `
        <li>可编辑的报告正文</li>
        <li>资料状态与口径说明</li>
        <li>案例综述与实施特点</li>
        <li>典型案例与图片说明</li>
        <li>结语与资料来源</li>
      `
      : `
        <li>可编辑的报告正文</li>
        <li>官方保护对象存量数据</li>
        <li>五类保护对象家底</li>
        <li>官方发布项目案例</li>
        <li>结语、来源与数据口径</li>
      `;
    dom.exportPreview.innerHTML = `${previewReportMarkup()}<div class="preview-pages">${generatedPagesMarkup("report")}</div>`;
  }
}

function openExportModal(format) {
  exportState.format = format;
  renderExportModal();
  openModal(dom.exportModal);
}

function generateResult() {
  const periodCases = getPeriodCases();
  const records = getSelectedRecords();
  const current = getLatestSnapshot(records);
  exportState.status = "done";
  exportState.resultHtml = exportState.format === "ppt"
    ? buildPresentationHtml(current, records, periodCases)
    : buildReportHtml(current, records, periodCases);
  dom.exportPreview.classList.add("generated");
  dom.exportStatus.className = "export-status done";
  dom.exportStatus.innerHTML = `<span class="status-dot"></span>文件已生成，可预览或下载`;
  dom.downloadResultButton.hidden = false;
  dom.generateButton.disabled = false;
  dom.generateButtonLabel.textContent = exportState.format === "ppt" ? "打开 PPT 预览" : "打开报告预览";
}

function getExportModel() {
  const records = getSelectedRecords();
  const current = getLatestSnapshot(records);
  const periodCases = getPeriodCases();
  const caseMode = state.scene === "cases";
  const coveredThemes = new Set(periodCases.map((item) => item.theme)).size;
  const metrics = caseMode
    ? [
        { label: "官方发布案例", value: periodCases.length, unit: "个" },
        { label: "覆盖工作主题", value: coveredThemes, unit: "类" },
        { label: "覆盖发布年度", value: new Set(periodCases.map((item) => item.year)).size, unit: "年" },
        { label: "官方资料来源", value: 2, unit: "份" }
      ]
    : [
        { label: "传统地名", value: formatInteger(current?.traditionalPlaceNames || 0), unit: "个" },
        { label: "世界文化遗产", value: formatInteger(current?.worldHeritage || 0), unit: "项" },
        { label: "历史建筑", value: formatInteger(current?.historicBuildings || 0), unit: "处/栋" },
        { label: "历史文化街区", value: formatInteger(current?.historicDistricts || 0), unit: "片" }
      ];

  const snapshotRows = [
    { label: "传统地名", value: current?.traditionalPlaceNames || 0, unit: "个" },
    { label: "历史建筑", value: current?.historicBuildings || 0, unit: "处/栋" },
    { label: "文保单位合计", value: (current?.nationalProtected || 0) + (current?.municipalProtected || 0), unit: "处" },
    { label: "历史文化街区", value: current?.historicDistricts || 0, unit: "片" },
    { label: "中国传统村落", value: current?.traditionalVillages || 0, unit: "处" },
    { label: "世界文化遗产", value: current?.worldHeritage || 0, unit: "项" }
  ];

  return {
    scene: state.scene,
    documentTitle: caseMode ? "北京名城体检_官方案例" : "北京名城体检_官方公开数据",
    coverSubtitle: caseMode ? "北京名城保护官方案例" : "北京历史文化名城保护对象家底",
    periodLabel: dom.reportRange.textContent,
    summary: dom.summaryCopy.textContent,
    insight: dom.summaryInsight.textContent,
    metrics,
    metricTitle: caseMode ? "案例资料概况" : "官方保护对象",
    metricNote: caseMode
      ? "以北京市官方年度发布中的真实项目记录阶段工作。"
      : `名录数据截至 ${current?.asOf || "最新公开版本"}；不同对象类型单位不同，不作合计。`,
    dataStatus: caseMode ? "官方案例模式" : "官方名录快照",
    trend: {
      labels: snapshotRows.map((row) => row.label),
      projects: snapshotRows.map((row) => row.value),
      archives: []
    },
    snapshotRows,
    trendDescription: dom.chartFootnoteText.textContent,
    growthLabel: dom.growthNumber.textContent,
    growthDescription: dom.insightCopy.textContent,
    themes: themes.map((theme, index) => ({
      name: theme.name,
      description: theme.description,
      value: current?.[theme.key] || 0,
      unit: theme.unit
    })),
    cases: periodCases,
    sources: [
      `${officialSources.annual2025.label}：${officialSources.annual2025.url}`,
      `${officialSources.annual2024.label}：${officialSources.annual2024.url}`,
      `${officialSources.annual2023.label}：${officialSources.annual2023.url}`,
      `${officialSources.annual2022.label}：${officialSources.annual2022.url}`,
      `${officialSources.plan2030.label}：${officialSources.plan2030.url}`,
      "指标为公开名录中的存量数据；原文与 PDF 附件为准。"
    ],
    generatedAt: new Date().toLocaleString("zh-CN", { hour12: false })
  };
}

function downloadGeneratedFile() {
  if (!window.MVPExport) {
    showToast("文件生成组件未加载，请刷新页面后重试");
    return;
  }
  try {
    const model = getExportModel();
    const filename = exportState.format === "ppt"
      ? window.MVPExport.downloadPptx(model)
      : window.MVPExport.downloadDocx(model);
    showToast(`已生成 ${filename}`);
  } catch (error) {
    console.error(error);
    showToast("文件生成失败，请检查浏览器下载权限");
  }
}

function handleGenerate() {
  if (exportState.status === "done") {
    openGeneratedWindow();
    return;
  }
  if (exportState.status === "generating") return;

  exportState.status = "generating";
  dom.generateButton.disabled = true;
  dom.generateButtonLabel.textContent = "正在生成…";
  dom.exportStatus.className = "export-status generating";
  dom.exportStatus.innerHTML = `<span class="status-dot"></span>正在统一数据快照并套用模板…`;
  window.setTimeout(generateResult, 1100);
}

function openGeneratedWindow() {
  if (!exportState.resultHtml) return;
  dom.generatedType.textContent = exportState.format === "ppt" ? "PPT · MVP 生成稿" : "REPORT · 成效报告";
  dom.generatedFrame.srcdoc = exportState.resultHtml;
  openModal(dom.generatedModal);
}

function embeddedPreviewEscapeScript() {
  return `<script>
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        window.parent.postMessage({ type: "close-generated-preview" }, "*");
      }
    });
  </script>`;
}

function presentationBaseCss() {
  return `
    :root { --ink:#1d2522; --paper:#f1ede4; --red:#a92225; --red-dark:#7f171a; --green:#244f45; --gold:#b58a4b; }
    * { box-sizing:border-box; }
    body { margin:0; color:var(--ink); background:#d8d2c7; font-family:"Noto Sans SC","Microsoft YaHei",sans-serif; }
    .deck { display:grid; gap:28px; width:min(100% - 48px, 1180px); margin:36px auto; }
    .slide { position:relative; aspect-ratio:16/9; overflow:hidden; padding:7% 8%; background:#faf8f2; box-shadow:0 18px 45px rgba(0,0,0,.15); }
    .slide.cover { color:#fff8eb; background:var(--red); }
    .slide.dark { color:#fff8eb; background:var(--green); }
    .kicker { color:var(--red); font-size:11px; font-weight:600; letter-spacing:.16em; }
    .cover .kicker,.dark .kicker { color:#f0cba0; }
    h1,h2,h3 { margin:0; font-family:"Aptos Display","Microsoft YaHei",sans-serif; font-weight:600; }
    h1 { margin-top:18%; max-width:80%; font-size:clamp(44px,7.2vw,94px); line-height:1.18; }
    h2 { margin:14px 0 28px; font-size:clamp(34px,4.7vw,62px); }
    p { color:#68716c; font-size:15px; line-height:1.8; }
    .cover p,.dark p { color:rgba(255,248,235,.72); }
    .slide-no { position:absolute; right:8%; bottom:7%; color:rgba(29,37,34,.12); font-family:"Aptos Display","Microsoft YaHei",sans-serif; font-size:100px; }
    .cover .slide-no,.dark .slide-no { color:rgba(255,248,235,.15); }
    .metrics { display:grid; grid-template-columns:repeat(4,1fr); gap:1px; margin-top:5%; background:#d8d1c3; }
    .metric { padding:7%; background:#faf8f2; }
    .metric span { color:#6e7872; font-size:11px; }
    .metric strong { display:block; margin-top:15%; font-family:"Aptos Display","Microsoft YaHei",sans-serif; font-size:clamp(28px,4vw,52px); font-weight:600; }
    .metric em { color:var(--red); font-size:12px; font-style:normal; }
    .chart-box { height:48%; margin-top:3%; padding:2% 3%; background:rgba(255,255,255,.55); }
    .chart-box svg { width:100%; height:100%; }
    .themes-list { display:grid; grid-template-columns:repeat(5,1fr); gap:10px; margin-top:6%; }
    .theme-item { min-height:200px; padding:20px; color:#fff8eb; background:var(--red); }
    .theme-item:nth-child(even) { background:var(--green); }
    .theme-item small { opacity:.58; }
    .theme-item h3 { margin-top:35%; font-size:22px; }
    .case-slide-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:1px; margin-top:4%; background:#d8d1c3; }
    .case-slide-card { min-height:260px; padding:24px; background:#faf8f2; }
    .case-slide-card span { color:var(--red); font-size:10px; }
    .case-slide-card h3 { margin-top:55%; font-size:21px; line-height:1.4; }
    .case-story { display:grid; grid-template-columns:1fr 1.1fr; gap:7%; align-items:center; margin-top:4%; }
    .case-story-visual { min-height:390px; padding:28px; color:#fff8eb; background:linear-gradient(145deg,var(--red),#561719); }
    .case-story-visual span { font-size:10px; letter-spacing:.14em; opacity:.6; }
    .case-story-visual strong { display:block; margin-top:150px; font-family:"Aptos Display","Microsoft YaHei",sans-serif; font-size:58px; font-weight:600; }
    .case-story-copy h2 { margin:0 0 20px; font-size:42px; }
    .case-story-copy p { font-size:16px; }
    .source-list { columns:2; margin-top:5%; }
    .source-list li { margin-bottom:18px; color:#68716c; font-size:14px; line-height:1.7; }
    .print-actions { position:fixed; right:20px; bottom:20px; z-index:4; display:flex; gap:10px; }
    .print-actions button { padding:12px 18px; color:#fff8eb; background:var(--ink); border:0; cursor:pointer; }
    @media (max-width:700px) {
      .deck { width:calc(100% - 20px); gap:12px; margin:10px auto; }
      .slide { padding:7%; aspect-ratio:auto; min-height:420px; }
      .metrics,.themes-list,.case-slide-grid { grid-template-columns:1fr 1fr; }
      .metric,.theme-item,.case-slide-card { min-height:auto; }
    }
    @media print {
      body { background:#fff; }
      .deck { display:block; width:100%; margin:0; }
      .slide { width:100%; height:100vh; box-shadow:none; break-after:page; page-break-after:always; }
      .print-actions { display:none; }
    }
    @page { size: landscape; margin:0; }
  `;
}

function buildCasePresentationHtml(periodCases) {
  const selectedCases = periodCases.slice(0, 3);
  const caseOverview = periodCases.map((item) => `
    <div class="case-slide-card">
      <span>${item.year} / ${item.theme}</span>
      <h3>${item.title}</h3>
      <p>${item.result}</p>
    </div>
  `).join("");
  const storySlides = selectedCases.map((item, index) => `
    <section class="slide">
      <div class="kicker">CITY STORY · 0${index + 1}</div>
      <div class="case-story">
        <div class="case-story-visual">
          <span>${item.location} / ${item.theme}</span>
          <strong>${item.year}</strong>
        </div>
        <div class="case-story-copy">
          <h2>${item.title}</h2>
          <p>${item.summary}</p>
          <p><strong>阶段成效：</strong>${item.result}</p>
        </div>
      </div>
      <div class="slide-no">0${index + 4}</div>
    </section>
  `).join("");

  return `<!doctype html>
    <html lang="zh-CN">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>北京名城体检 · 阶段案例汇报</title>
        <style>${presentationBaseCss()}</style>
      </head>
      <body>
        <div class="print-actions"><button type="button" onclick="window.print()">打印 / 另存 PDF</button></div>
        <main class="deck">
          <section class="slide cover">
            <div class="kicker">BEIJING HERITAGE REVIEW · MVP</div>
            <h1>北京名城体检<br />官方案例汇编</h1>
            <p>${dom.reportRange.textContent}<br />依据北京市年度名城保护公开资料整理</p>
            <div class="slide-no">01</div>
          </section>
          <section class="slide">
            <div class="kicker">DATA NOTE</div>
            <h2>案例资料说明</h2>
            <div class="summary-box" style="padding:28px;margin-top:7%;color:#fff8eb;background:var(--ink)">
              <p style="color:rgba(255,248,235,.74);font-size:18px">${dom.summaryCopy.textContent}</p>
            </div>
            <div class="metrics">
              <div class="metric"><span>可用阶段案例</span><strong>${periodCases.length}</strong><em>个</em></div>
              <div class="metric"><span>覆盖工作主题</span><strong>${new Set(periodCases.map((item) => item.theme)).size}</strong><em>类</em></div>
              <div class="metric"><span>资料原则</span><strong>可追溯</strong><em>来源</em></div>
              <div class="metric"><span>展示方式</span><strong>官方</strong><em>案例</em></div>
            </div>
            <div class="slide-no">02</div>
          </section>
          <section class="slide">
            <div class="kicker">CASE OVERVIEW</div>
            <h2>阶段案例总览</h2>
            <div class="case-slide-grid">${caseOverview}</div>
            <div class="slide-no">03</div>
          </section>
          ${storySlides}
          <section class="slide dark">
            <div class="kicker">OUTLOOK</div>
            <h2>以真实项目记录名城变化</h2>
            <p>官方案例补充了存量名录无法呈现的实施过程、开放利用和公众体验。后续可继续将案例与空间范围、项目时间和指标变化建立关联。</p>
            <div class="slide-no">07</div>
          </section>
          <section class="slide">
            <div class="kicker">SOURCES & NOTES</div>
            <h2>资料来源与说明</h2>
            <ul class="source-list">
              <li>${officialSources.annual2025.label}。</li>
              <li>${officialSources.annual2024.label}。</li>
              <li>案例文字依据官方年度发布整理，引用请以原文为准。</li>
            </ul>
            <div class="slide-no">08</div>
          </section>
        </main>
      ${embeddedPreviewEscapeScript()}
      </body>
    </html>`;
}

function buildPresentationHtml(current, records, periodCases) {
  if (state.scene === "cases") {
    return buildCasePresentationHtml(periodCases);
  }
  const chartSvg = dom.trendChart.innerHTML;
  const themeMarkup = themes.map((theme, index) => {
    return `<div class="theme-item"><small>0${index + 1} / ${theme.short}</small><h3>${theme.name}</h3><strong>${formatInteger(current?.[theme.key] || 0)}</strong> ${theme.unit}</div>`;
  }).join("");
  const selectedCases = periodCases.slice(0, 3);
  const caseMarkup = selectedCases.length
    ? selectedCases.map((item) => `<div class="case-slide-card"><span>${item.year} / ${item.theme}</span><h3>${item.title}</h3><p>${item.result}</p></div>`).join("")
    : `<div class="case-slide-card"><span>资料说明</span><h3>当前时段暂无可引用案例</h3></div>`;

  return `<!doctype html>
    <html lang="zh-CN">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>北京名城体检 · 阶段工作汇报</title>
        <style>${presentationBaseCss()}</style>
      </head>
      <body>
        <div class="print-actions"><button type="button" onclick="window.print()">打印 / 另存 PDF</button></div>
        <main class="deck">
          <section class="slide cover">
            <div class="kicker">BEIJING HERITAGE REVIEW · MVP</div>
            <h1>北京名城体检<br />保护对象家底</h1>
            <p>${dom.reportRange.textContent}<br />官方公开数据 · 截至 ${current?.asOf || "最新版本"}</p>
            <div class="slide-no">01</div>
          </section>
          <section class="slide">
            <div class="kicker">STAGE OVERVIEW</div>
            <h2>阶段总览</h2>
            <p>${dom.summaryCopy.textContent}</p>
            <div class="metrics">
              <div class="metric"><span>历史建筑</span><strong>${formatInteger(current?.historicBuildings || 0)}</strong><em>处/栋</em></div>
              <div class="metric"><span>历史文化街区</span><strong>${formatInteger(current?.historicDistricts || 0)}</strong><em>片</em></div>
              <div class="metric"><span>中国传统村落</span><strong>${formatInteger(current?.traditionalVillages || 0)}</strong><em>处</em></div>
              <div class="metric"><span>传统地名</span><strong>${formatInteger(current?.traditionalPlaceNames || 0)}</strong><em>个</em></div>
            </div>
            <div class="slide-no">02</div>
          </section>
          <section class="slide">
            <div class="kicker">HERITAGE INVENTORY</div>
            <h2>保护对象存量结构</h2>
            <div class="chart-box">${chartSvg}</div>
            <p>不同类型保护对象的认定单位和统计范围不同，条形使用平方根比例，仅用于同屏比较数量级。</p>
            <div class="slide-no">03</div>
          </section>
          <section class="slide dark">
            <div class="kicker">PROTECTED HERITAGE</div>
            <h2>五类保护对象家底</h2>
            <div class="themes-list">${themeMarkup}</div>
            <div class="slide-no">04</div>
          </section>
          <section class="slide">
            <div class="kicker">CITY STORIES</div>
            <h2>官方发布的名城案例</h2>
            <div class="case-slide-grid">${caseMarkup}</div>
            <div class="slide-no">05</div>
          </section>
          <section class="slide">
            <div class="kicker">OUTLOOK</div>
            <h2>从存量家底走向持续更新</h2>
            <p>官方名录提供了稳定、可追溯的保护对象基线。后续可继续补充年度变化、修缮项目和空间分布，形成更完整的名城体检指标库。</p>
            <div class="slide-no">06</div>
          </section>
          <section class="slide">
            <div class="kicker">SOURCES & NOTES</div>
            <h2>资料来源与说明</h2>
            <ul class="source-list">
              <li>${officialSources.annual2025.label}，截至 2025 年 12 月。</li>
              <li>${officialSources.annual2024.label}，截至 2025 年 2 月。</li>
              <li>${officialSources.plan2030.label}。</li>
              <li>数据引用以北京市政府网站原文及 PDF 附件为准。</li>
            </ul>
            <div class="slide-no">07</div>
          </section>
          <section class="slide cover">
            <div class="kicker">THANK YOU</div>
            <h1>让历史风貌<br />与当代生活共生。</h1>
            <p>北京名城体检 · ${dom.reportRange.textContent}</p>
            <div class="slide-no">08</div>
          </section>
        </main>
      ${embeddedPreviewEscapeScript()}
      </body>
    </html>`;
}

function reportBaseCss() {
  return `
    :root { --ink:#1d2522; --muted:#6e7872; --red:#a92225; --paper:#faf8f2; }
    * { box-sizing:border-box; }
    body { margin:0; color:var(--ink); background:#d8d2c7; font-family:"Noto Sans SC","Microsoft YaHei",sans-serif; }
    .report { width:min(100% - 40px, 880px); margin:30px auto; }
    .page { min-height:1130px; padding:72px 76px; margin-bottom:22px; background:#fffdf8; box-shadow:0 12px 35px rgba(0,0,0,.12); }
    .cover { display:flex; flex-direction:column; color:#fff8eb; background:var(--red); }
    .kicker { color:var(--red); font-size:10px; font-weight:600; letter-spacing:.18em; }
    .cover .kicker { color:#efcca4; }
    h1,h2,h3 { margin:0; font-family:"Aptos Display","Microsoft YaHei",sans-serif; font-weight:600; }
    h1 { margin-top:28%; font-size:58px; line-height:1.3; }
    h2 { padding-bottom:16px; margin:0 0 30px; font-size:34px; border-bottom:2px solid var(--red); }
    h3 { margin:28px 0 12px; font-size:20px; }
    p,li { font-family:"Aptos","Microsoft YaHei",sans-serif; font-size:15px; line-height:1.9; }
    p { color:var(--muted); }
    .cover p { margin-top:auto; color:rgba(255,248,235,.68); }
    .summary-box { padding:25px; margin:28px 0; color:#fff8eb; background:var(--ink); }
    .summary-box p { color:rgba(255,248,235,.72); }
    .kpis { display:grid; grid-template-columns:repeat(2,1fr); gap:1px; margin:30px 0; background:#ddd5c7; }
    .kpi { padding:24px; background:#f5f0e7; }
    .kpi span { color:var(--muted); font-size:10px; }
    .kpi strong { display:block; margin-top:12px; font-family:"Aptos Display","Microsoft YaHei",sans-serif; font-size:38px; font-weight:600; }
    .case { padding:20px 0; border-bottom:1px solid #ddd5c7; }
    .case span { color:var(--red); font-size:10px; }
    .case h3 { margin:8px 0; }
    .print-actions { position:fixed; right:20px; bottom:20px; }
    .print-actions button { padding:12px 18px; color:#fff8eb; background:var(--ink); border:0; cursor:pointer; }
    @media (max-width:700px) { .report { width:calc(100% - 16px); margin:8px auto; } .page { min-height:auto; padding:36px 25px; } h1 { font-size:38px; } }
    @media print {
      body { background:#fff; }
      .report { width:100%; margin:0; }
      .page { min-height:0; margin:0; box-shadow:none; break-after:page; page-break-after:always; }
      .print-actions { display:none; }
    }
    @page { size:A4; margin:0; }
  `;
}

function buildCaseReportHtml(periodCases) {
  const caseOverviewMarkup = periodCases.length
    ? periodCases.map((item) => `
        <article class="case">
          <span>${item.year} / ${item.theme} / ${item.location}</span>
          <h3>${item.title}</h3>
          <p>${item.result}</p>
        </article>
      `).join("")
    : `<p>当前时段暂无可引用案例，建议补充案例图文与来源资料后重新生成。</p>`;
  const caseMarkup = periodCases.length
    ? periodCases.slice(0, 3).map((item) => `
        <article class="case">
          <span>${item.year} / ${item.theme} / ${item.location}</span>
          <h3>${item.title}</h3>
          <p>${item.summary}</p>
          <p><strong>阶段成效：</strong>${item.result}</p>
        </article>
      `).join("")
    : `<p>当前时段暂无可引用案例，建议补充案例图文与来源资料后重新生成。</p>`;

  return `<!doctype html>
    <html lang="zh-CN">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>北京名城体检 · 官方案例报告</title>
        <style>${reportBaseCss()}</style>
      </head>
      <body>
        <div class="print-actions"><button type="button" onclick="window.print()">打印 / 另存 PDF</button></div>
        <main class="report">
          <section class="page cover">
            <div class="kicker">北京历史文化名城 · 官方案例报告</div>
            <h1>北京名城体检<br />官方案例报告</h1>
            <p>${dom.reportRange.textContent}<br />依据北京市年度名城保护公开资料整理</p>
          </section>
          <section class="page">
            <h2>一、案例资料说明</h2>
            <div class="summary-box"><p>${dom.summaryCopy.textContent}</p></div>
            <p>本报告选用北京市官方年度发布中的真实项目，通过实施方式、开放利用和公众体验等维度记录名城保护进展。</p>
            <h3>当前案例资料概况</h3>
            <p>已归集 ${periodCases.length} 个阶段案例，覆盖 ${new Set(periodCases.map((item) => item.theme)).size} 类工作主题。</p>
          </section>
          <section class="page">
            <h2>二、阶段案例综述</h2>
            ${caseOverviewMarkup}
          </section>
          <section class="page">
            <h2>三、典型案例</h2>
            ${caseMarkup}
          </section>
          <section class="page">
            <h2>四、实施特点与工作观察</h2>
            <p>现有案例呈现出两类清晰路径：一类以街区整体更新改善空间和公共环境，另一类通过修缮后开放、展示和运营，让遗产重新进入公众生活。</p>
            <h3>1. 以街区为单元统筹</h3>
            <p>将建筑、院落、街巷与公共空间作为完整对象实施更新，减少碎片化修缮带来的体验断层。</p>
            <h3>2. 以开放利用释放公共价值</h3>
            <p>先农坛庆成宫、正阳门箭楼和卢沟桥宛平城等案例，体现了遗产修缮完成后向社会开放和长期运营的重要性。</p>
            <h3>3. 以来源资料支撑表达</h3>
            <p>案例中的时间、范围、受益对象和成效均应有对应资料，避免包装式表达。</p>
          </section>
          <section class="page">
            <h2>五、下一步工作建议</h2>
            <p>建议统一指标口径，补全项目时间、空间范围、受益人群与资金来源，并建立“项目—指标—案例—图片—来源”的关联关系。</p>
            <p>后续可按月或按季度形成资料更新机制，使官方案例与存量名录、项目时空信息形成稳定关联。</p>
          </section>
          <section class="page">
            <h2>资料来源与说明</h2>
            <ul>
              <li>${officialSources.annual2025.label}。</li>
              <li>${officialSources.annual2024.label}。</li>
              <li>案例文字根据官方发布整理，引用请以原文和 PDF 附件为准。</li>
            </ul>
          </section>
        </main>
      ${embeddedPreviewEscapeScript()}
      </body>
    </html>`;
}

function buildReportHtml(current, records, periodCases) {
  if (state.scene === "cases") {
    return buildCaseReportHtml(periodCases);
  }
  const selectedCases = periodCases.slice(0, 4);
  const caseMarkup = selectedCases.length
    ? selectedCases.map((item) => `<article class="case"><span>${item.year} / ${item.theme} / ${item.location}</span><h3>${item.title}</h3><p>${item.summary}</p><p><strong>阶段成效：</strong>${item.result}</p></article>`).join("")
    : `<p>当前时段暂无可引用案例，建议补充图文资料后重新生成。</p>`;

  return `<!doctype html>
    <html lang="zh-CN">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>北京名城体检 · 阶段成效报告</title>
        <style>${reportBaseCss()}</style>
      </head>
      <body>
        <div class="print-actions"><button type="button" onclick="window.print()">打印 / 另存 PDF</button></div>
        <main class="report">
          <section class="page cover">
            <div class="kicker">北京历史文化名城 · 保护对象家底报告</div>
            <h1>北京名城体检<br />保护对象家底报告</h1>
            <p>${dom.reportRange.textContent}<br />官方公开数据 · 截至 ${current?.asOf || "最新版本"}</p>
          </section>
          <section class="page">
            <h2>一、核心摘要</h2>
            <div class="summary-box"><p>${dom.summaryCopy.textContent}</p></div>
            <p>${dom.summaryInsight.textContent}</p>
            <div class="kpis">
              <div class="kpi"><span>历史建筑</span><strong>${formatInteger(current?.historicBuildings || 0)} 处/栋</strong></div>
              <div class="kpi"><span>历史文化街区</span><strong>${formatInteger(current?.historicDistricts || 0)} 片</strong></div>
              <div class="kpi"><span>中国传统村落</span><strong>${formatInteger(current?.traditionalVillages || 0)} 处</strong></div>
              <div class="kpi"><span>传统地名</span><strong>${formatInteger(current?.traditionalPlaceNames || 0)} 个</strong></div>
            </div>
          </section>
          <section class="page">
            <h2>二、保护对象家底</h2>
            <p>本节指标来自北京市规划和自然资源委员会发布的年度名城保护大事记及保护对象名录。不同保护对象采用不同计量单位，不进行合计或简单相加。</p>
            <h3>存量数据（截至 ${current?.asOf || "最新版本"}）</h3>
            <p>世界文化遗产 ${current?.worldHeritage || 0} 项；全国重点文物保护单位 ${current?.nationalProtected || 0} 处；北京市文物保护单位 ${current?.municipalProtected || 0} 处；历史建筑 ${formatInteger(current?.historicBuildings || 0)} 处/栋；历史文化街区 ${current?.historicDistricts || 0} 片；中国传统村落 ${current?.traditionalVillages || 0} 处；传统地名 ${formatInteger(current?.traditionalPlaceNames || 0)} 个。</p>
            <h3>名录变化观察</h3>
            <p>与 2024 年版名录相比，传统地名由 1,578 个增至 2,045 个；历史建筑、历史文化街区和世界文化遗产等指标在公开快照中保持不变。</p>
          </section>
          <section class="page">
            <h2>三、分主题成效</h2>
            ${themes.map((theme, index) => {
              return `<h3>${index + 1}. ${theme.name}</h3><p>${theme.description} 官方名录记录 ${formatInteger(current?.[theme.key] || 0)} ${theme.unit}。</p>`;
            }).join("")}
          </section>
          <section class="page">
            <h2>四、典型案例</h2>
            ${caseMarkup}
          </section>
          <section class="page">
            <h2>五、结语与展望</h2>
            <p>下一阶段建议进一步统一指标口径，完善项目—指标—案例之间的关联关系，并强化时间序列和空间维度的交叉分析。</p>
            <p>同时，应在成果生成环节保留数据快照、模板版本和资料来源，确保汇报材料可追溯、可复核。</p>
          </section>
          <section class="page">
            <h2>资料来源与说明</h2>
            <ul>
              <li>${officialSources.annual2025.label}：${officialSources.annual2025.url}</li>
              <li>${officialSources.annual2024.label}：${officialSources.annual2024.url}</li>
              <li>${officialSources.plan2030.label}：${officialSources.plan2030.url}</li>
              <li>数据引用以政府网站原文和 PDF 附件为准。</li>
            </ul>
          </section>
        </main>
      ${embeddedPreviewEscapeScript()}
      </body>
    </html>`;
}

function attachEvents() {
  dom.presetButtons.forEach((button) => {
    button.addEventListener("click", () => selectPreset(button.dataset.period));
  });

  dom.sceneButtons.forEach((button) => {
    button.addEventListener("click", () => setScene(button.dataset.scene));
  });

  dom.applyButton.addEventListener("click", applyCustomRange);

  dom.caseFilters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    state.caseFilter = button.dataset.filter;
    document.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.classList.toggle("active", chip === button);
    });
    renderCases(getPeriodCases());
  });

  dom.caseGrid.addEventListener("click", (event) => {
    const card = event.target.closest("[data-case-id]");
    if (card) openCaseModal(card.dataset.caseId);
  });

  dom.caseGrid.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const card = event.target.closest("[data-case-id]");
    if (card) {
      event.preventDefault();
      openCaseModal(card.dataset.caseId);
    }
  });

  document.querySelectorAll("[data-export]").forEach((button) => {
    button.addEventListener("click", () => openExportModal(button.dataset.export));
  });

  document.querySelectorAll(".export-tab").forEach((button) => {
    button.addEventListener("click", () => {
      exportState.format = button.dataset.exportTab;
      renderExportModal();
    });
  });

  dom.generateButton.addEventListener("click", handleGenerate);
  dom.downloadResultButton.addEventListener("click", downloadGeneratedFile);

  document.querySelectorAll("[data-close-modal]").forEach((button) => {
    button.addEventListener("click", () => {
      closeModal(document.getElementById(button.dataset.closeModal));
    });
  });

  [dom.caseModal, dom.exportModal, dom.generatedModal].forEach((modal) => {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal(modal);
    });
  });

  window.addEventListener("message", (event) => {
    if (event.source !== dom.generatedFrame.contentWindow) return;
    if (event.data?.type === "close-generated-preview") {
      closeModal(dom.generatedModal);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const hadOpenModal = !dom.caseModal.hidden || !dom.exportModal.hidden || !dom.generatedModal.hidden;
    if (!dom.caseModal.hidden) closeModal(dom.caseModal);
    if (!dom.exportModal.hidden) closeModal(dom.exportModal);
    if (!dom.generatedModal.hidden) closeModal(dom.generatedModal);
    if (!hadOpenModal && document.body.classList.contains("presentation-mode")) {
      setPresentationMode(false);
    }
  });

  dom.presentationButton.addEventListener("click", () => {
    setPresentationMode(!document.body.classList.contains("presentation-mode"));
  });
  dom.presentationExitButton.addEventListener("click", () => setPresentationMode(false));

  const navLinks = [...document.querySelectorAll(".main-nav a")];
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((item) => item.classList.toggle("active", item === link));
    });
  });
}

function initReveal() {
  const targets = [
    ...document.querySelectorAll(".summary-section, .metrics-section, .analysis-section, .themes-section, .cases-section, .report-section, .sources-section")
  ];
  targets.forEach((target) => target.classList.add("reveal"));

  if (!("IntersectionObserver" in window)) {
    targets.forEach((target) => target.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -40px" });

  targets.forEach((target) => observer.observe(target));
}

attachEvents();
renderAll();
initReveal();
