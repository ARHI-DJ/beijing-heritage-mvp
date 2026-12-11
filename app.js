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
    publisher: "北京历史文化名城保护委员会",
    published: "2026-10-30",
    url: "https://ghzrzyw.beijing.gov.cn/zhengwuxinxi/zcwj/qtwj/202610/t20261030_4925715.html",
    pdf: "https://ghzrzyw.beijing.gov.cn/zhengwuxinxi/zcwj/qtwj/202610/P020261030635908743292.pdf"
  }
};

// Official snapshot data from the annexes to the 2024 and 2025 annual reports.
const annualData = [
  {
    year: 2022,
    asOf: "2022-12",
    dataStatus: "partial",
    traditionalPlaceNames: 598
  },
  {
    year: 2023,
    asOf: "2023-12",
    dataStatus: "complete",
    worldHeritage: 7,
    nationalProtected: 135,
    municipalProtected: 257,
    protectedUnits: 392,
    historicBuildings: 1056,
    revolutionaryRelics: 188,
    historicDistricts: 49,
    characteristicAreas: 13,
    burialAreas: 68,
    historicTowns: 1,
    historicVillages: 5,
    traditionalVillages: 26,
    waterHeritage: 13,
    traditionalAlleys: 1119,
    historicStreets: 58,
    traditionalPlaceNames: 1157,
    historicGardens: 25,
    ancientTrees: 41865,
    nationalICH: 144,
    municipalICH: 303,
    oldBrands: 244
  },
  {
    year: 2024,
    asOf: "2025-02",
    dataStatus: "complete",
    worldHeritage: 8,
    nationalProtected: 135,
    municipalProtected: 257,
    protectedUnits: 392,
    historicBuildings: 1056,
    revolutionaryRelics: 188,
    historicDistricts: 49,
    characteristicAreas: 13,
    burialAreas: 68,
    historicTowns: 1,
    historicVillages: 5,
    traditionalVillages: 26,
    waterHeritage: 13,
    traditionalAlleys: 1119,
    historicStreets: 58,
    traditionalPlaceNames: 1578,
    historicGardens: 25,
    ancientTrees: 41865,
    nationalICH: 144,
    municipalICH: 303,
    oldBrands: 274
  },
  {
    year: 2025,
    asOf: "2025-12",
    dataStatus: "complete",
    worldHeritage: 8,
    nationalProtected: 135,
    municipalProtected: 257,
    protectedUnits: 392,
    historicBuildings: 1056,
    revolutionaryRelics: 188,
    historicDistricts: 49,
    characteristicAreas: 13,
    burialAreas: 68,
    historicTowns: 1,
    historicVillages: 5,
    traditionalVillages: 26,
    waterHeritage: 13,
    traditionalAlleys: 1119,
    historicStreets: 58,
    traditionalPlaceNames: 2045,
    historicGardens: 25,
    ancientTrees: 41865,
    nationalICH: 144,
    municipalICH: 303,
    oldBrands: 274
  }
];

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
    regions: ["old-city"],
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
    regions: ["old-city"],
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
    regions: ["western-hills"],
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
    regions: ["old-city"],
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
    regions: ["old-city", "central-axis"],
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
    regions: ["old-city", "central-axis"],
    sourceUrl: officialSources.annual2024.pdf,
    sourceName: officialSources.annual2024.label,
    facts: [
      ["官方发布日期", "2024 年 12 月"],
      ["关闭至开放", "30 余年"],
      ["专题展览", "北京中轴线主题"],
      ["开放空间", "文化客厅 / 非遗展示"]
    ]
  },
  {
    id: "zhengyici",
    year: 2022,
    date: "2022-03",
    theme: "文化传播",
    location: "西城区",
    title: "正乙祠戏楼：修缮后以“会馆有戏”重张",
    summary: "拥有“中国戏楼活化石”之称的正乙祠戏楼经过三年修缮后重张，以昆曲驻场演出和“会馆有戏”品牌重新进入公众文化生活。",
    quote: "古戏楼在保留历史质感的同时，转化为“小而精、小而雅”的演艺新空间。",
    result: "古戏楼以常态化演出重启",
    scene: "culture",
    image: "assets/cases/zhengyici.jpg",
    imageCaption: "正乙祠戏楼演出现场",
    imageCredit: "图源：首都之窗 / 北京日报（2023）",
    imageSourceUrl: "https://www.beijing.gov.cn/renwen/sy/whkb/202304/t20230420_3061090.html",
    regions: ["old-city"],
    sourceUrl: "https://www.beijing.gov.cn/fuwu/bmfw/sy/jrts/202203/t20220317_2632504.html",
    sourceName: "正乙祠戏楼重张启幕",
    facts: [
      ["官方发布日期", "2022 年 3 月"],
      ["修缮周期", "约 3 年"],
      ["运营方向", "北方昆曲剧院驻场演出"],
      ["空间定位", "会馆有戏演艺新空间"]
    ]
  },
  {
    id: "mengzang-school",
    year: 2023,
    date: "2023-03",
    theme: "保护更新",
    location: "西城区",
    title: "蒙藏学校旧址保护利用后开放",
    summary: "国立蒙藏学校旧址完成保护利用，并同步建设中华民族共同体体验馆，使革命史迹、民族教育史与公众体验在同一空间呈现。",
    quote: "文物保护、历史展示与中华民族共同体教育形成一体化开放场景。",
    result: "文物建筑与体验馆同步开放",
    scene: "culture",
    image: "assets/cases/mengzang.jpg",
    imageCaption: "蒙藏学校旧址暨中华民族共同体体验馆开放仪式",
    imageCredit: "图源：北京市民族宗教事务委员会（2023）",
    imageSourceUrl: "https://mzzjw.beijing.gov.cn/zwgk/mzdt/202303/t20230329_2946782.html",
    regions: ["old-city"],
    sourceUrl: "https://mzzjw.beijing.gov.cn/zwgk/mzdt/202303/t20230329_2946782.html",
    sourceName: "蒙藏学校旧址暨中华民族共同体体验馆举行开放仪式",
    facts: [
      ["官方发布日期", "2023 年 3 月"],
      ["所在区域", "西城区小石虎胡同"],
      ["保护对象", "国立蒙藏学校旧址"],
      ["开放内容", "旧址专题展 / 体验馆"]
    ]
  },
  {
    id: "three-cultural-buildings",
    year: 2023,
    date: "2023-12",
    theme: "文化传播",
    location: "通州区",
    title: "城市副中心三大文化建筑正式开放",
    summary: "北京艺术中心、北京城市图书馆、北京大运河博物馆集中开放，形成城市绿心公共文化建筑群，补充了大运河文化带的当代文化服务功能。",
    quote: "三大公共文化设施以集群方式开放，形成副中心新的城市文化客厅。",
    result: "三大文化建筑集中投入运营",
    scene: "community",
    image: "assets/cases/three-buildings.jpg",
    imageCaption: "北京城市图书馆开放首日",
    imageCredit: "图源：首都之窗 / 北京日报（2023）",
    imageSourceUrl: "https://www.beijing.gov.cn/gongkai/ldhd/202312/t20231228_3516406.html",
    regions: ["grand-canal"],
    sourceUrl: "https://www.beijing.gov.cn/gongkai/ldhd/202312/t20231228_3516406.html",
    sourceName: "北京城市副中心三大文化建筑开放仪式举行",
    facts: [
      ["官方发布日期", "2023 年 12 月"],
      ["所在区域", "通州区城市绿心"],
      ["开放设施", "艺术中心 / 图书馆 / 大运河博物馆"],
      ["开放方式", "三大建筑集中对公众开放"]
    ]
  },
  {
    id: "shencang",
    year: 2024,
    date: "2024-04",
    theme: "文化传播",
    location: "西城区",
    title: "先农坛神仓建筑群：200 多年来首次开放",
    summary: "神仓建筑群完成腾退、修缮、彩画保护和环境整治后首次开放，并推出神仓历史文化展，进一步完善先农坛与中轴线的遗产展示体系。",
    quote: "修缮从建筑本体延伸到彩画、环境和展陈，形成完整的遗产阐释链。",
    result: "神仓建筑群首次面向公众开放",
    scene: "axis",
    image: "assets/cases/shencang.jpg",
    imageCaption: "先农坛神仓建筑群开放现场",
    imageCredit: "图源：首都之窗（2024）",
    imageSourceUrl: "https://www.beijing.gov.cn/fuwu/bmfw/sy/jrts/202404/t20240419_3623420.html",
    regions: ["old-city", "central-axis"],
    sourceUrl: "https://www.beijing.gov.cn/fuwu/bmfw/sy/jrts/202404/t20240419_3623420.html",
    sourceName: "先农坛神仓建筑群首次开放",
    facts: [
      ["官方发布日期", "2024 年 4 月"],
      ["建筑历史", "始建于明嘉靖十年"],
      ["修缮内容", "腾退 / 本体 / 彩画 / 环境"],
      ["开放内容", "神仓建筑群与历史文化展"]
    ]
  }
];

const themes = [
  { name: "世界遗产", key: "worldHeritage", unit: "项", short: "遗产 · 中轴线", description: "北京世界文化遗产数量，包含 2024 年列入名录的北京中轴线。" },
  { name: "文物", key: "protectedUnits", unit: "处", short: "文物 · 保护单位", description: "包括全国重点文物保护单位和北京市文物保护单位。" },
  { name: "历史建筑和革命史迹", key: "historicBuildings", unit: "处/栋", short: "建筑 · 革命史迹", description: "包括优秀近现代建筑、工业遗产、挂牌保护院落、名人旧居和革命史迹。" },
  { name: "历史文化街区、特色地区和地下文物埋藏区", key: "historicDistricts", unit: "片", short: "街区 · 特色地区", description: "当前显示历史文化街区数量；其他类型根据官方名录逐步细化。" },
  { name: "历史文化名镇、名村和传统村落", key: "traditionalVillages", unit: "处", short: "名镇名村 · 村落", description: "当前显示中国传统村落数量；名镇、名村可通过后续指标继续展开。" },
  { name: "历史河湖水系和水文化遗产", key: "waterHeritage", unit: "处", short: "水系 · 水文化", description: "当前显示水利遗产数量；历史河湖水系采用规划管控与项目资料表达。" },
  { name: "山水格局和城址遗存", key: null, unit: "", short: "格局 · 城址", description: "属于整体格局和遗址空间的定性保护对象，后续需接入空间数据与专题项目。" },
  { name: "传统胡同、历史街巷和传统地名", key: "traditionalPlaceNames", unit: "个", short: "胡同 · 地名", description: "当前显示传统地名数量；传统胡同和历史街巷可按官方名录继续展开。" },
  { name: "风景名胜、历史名园和古树名木", key: "historicGardens", unit: "处", short: "名园 · 古树", description: "当前显示历史名园数量；古树名木采用专项名录补充。" },
  { name: "非物质文化遗产", key: "municipalICH", unit: "项", short: "非遗 · 传承", description: "当前显示北京市级非遗代表性项目数量；国家级项目通过专项名录补充。" },
  { name: "法律、法规规定的其他保护对象", key: "oldBrands", unit: "家", short: "其他 · 老字号", description: "当前以北京老字号作为可量化示例；其他法定对象继续按官方名录扩充。" }
];

const regions = [
  {
    id: "old-city",
    name: "老城",
    short: "整体保护",
    description: "明清北京城护城河及遗址以内区域，重点观察中轴线、城廓、胡同院落与历史水系。"
  },
  {
    id: "three-hills",
    name: "三山五园地区",
    short: "文化传承发展典范区",
    description: "以清代皇家园林为代表，统筹历史文化遗产、山水格局和生态文化空间。"
  },
  {
    id: "grand-canal",
    name: "大运河文化带",
    short: "北京段",
    description: "关注大运河沿线遗产保护、滨水空间、通航游线和文旅融合项目。"
  },
  {
    id: "great-wall",
    name: "长城文化带",
    short: "北京段",
    description: "关注长城点段保护修缮、价值展示、监测预警和跨区域协同。"
  },
  {
    id: "western-hills",
    name: "西山永定河文化带",
    short: "北京段",
    description: "统筹西山、永定河沿线的遗址、古道、传统村落和红色文化资源。"
  },
  {
    id: "central-axis",
    name: "北京中轴线",
    short: "跨区域专题",
    description: "横跨老城多个片区的世界遗产专题，重点展示遗产点开放、环境整治和文化传播。"
  }
];

const regionMapShapes = [
  {
    id: "great-wall",
    label: "长城文化带",
    labelX: 412,
    labelY: 121,
    countX: 412,
    countY: 138,
    color: "#c89a4b",
    path: "M 174 207 C 235 137 328 96 443 88 C 520 92 604 128 650 179 L 621 203 C 560 159 482 140 421 145 C 326 151 247 176 204 224 Z"
  },
  {
    id: "three-hills",
    label: "三山五园",
    labelX: 267,
    labelY: 299,
    countX: 267,
    countY: 316,
    color: "#c97845",
    path: "M 226 290 C 251 272 284 273 305 292 L 321 318 L 290 337 L 251 327 L 224 310 Z"
  },
  {
    id: "western-hills",
    label: "西山永定河",
    labelX: 148,
    labelY: 350,
    countX: 148,
    countY: 367,
    color: "#6f8f75",
    path: "M 75 283 C 117 265 160 275 191 306 L 229 350 L 206 404 L 164 426 L 121 398 L 83 350 Z"
  },
  {
    id: "grand-canal",
    label: "大运河文化带",
    labelX: 465,
    labelY: 362,
    countX: 465,
    countY: 379,
    color: "#6f9daa",
    path: "M 395 322 C 432 325 460 345 482 376 L 511 429 L 475 444 L 445 394 C 428 359 403 342 371 331 Z"
  },
  {
    id: "old-city",
    label: "老城",
    labelX: 333,
    labelY: 343,
    countX: 333,
    countY: 359,
    color: "#a95543",
    path: "M 318 329 L 349 327 L 360 341 L 354 363 L 327 365 L 314 347 Z"
  },
  {
    id: "central-axis",
    label: "北京中轴线",
    labelX: 382,
    labelY: 314,
    countX: 382,
    countY: 330,
    color: "#d46c2c",
    path: null
  }
];

const planTargets = [
  { id: "protected-units", category: "文物", name: "市级以上文物保护单位数量", baseline: "392", unit: "项", target: "增加", kind: "growth" },
  { id: "opening-ratio", category: "文物", name: "核心区市级以上文物保护单位开放比例", baseline: "65", unit: "%", target: "增加", kind: "ratio" },
  { id: "historic-districts", category: "历史文化街区", name: "历史文化街区数量", baseline: "49", unit: "片", target: "增加", kind: "growth" },
  { id: "district-repair", category: "历史文化街区", name: "五年历史文化街区修缮数量", baseline: "—", unit: "片", target: "≥5", kind: "cumulative" },
  { id: "historic-buildings", category: "历史建筑", name: "历史建筑数量", baseline: "1,056", unit: "栋/座", target: "增加", kind: "growth" },
  { id: "building-repair", category: "历史建筑", name: "五年历史建筑修缮数量", baseline: "—", unit: "栋/座", target: "100", kind: "cumulative" },
  { id: "village-improvement", category: "传统村落", name: "五年中国传统村落保护提升数量", baseline: "—", unit: "个", target: "≥3", kind: "cumulative" },
  { id: "village-museum", category: "传统村落", name: "中国传统村落数字博物馆建馆率", baseline: "81", unit: "%", target: "100", kind: "ratio" },
  { id: "ancient-trees", category: "古树名木", name: "古树名木数量", baseline: "41,865", unit: "棵", target: "增加", kind: "growth" },
  { id: "old-brands", category: "老字号", name: "北京老字号数量", baseline: "274", unit: "家", target: "增加", kind: "growth" },
  { id: "place-names", category: "传统地名", name: "传统地名数量", baseline: "2,045", unit: "个", target: "增加", kind: "growth" }
];

const state = {
  period: "2025",
  start: "2025-01-01",
  end: "2025-12-31",
  caseFilter: "全部",
  planFilter: "all",
  classification: "type",
  trendView: "type",
  regionFilter: null,
  regionMapMode: "cumulative"
};

const summaryContent = {
  title: "",
  copy: "",
  insight: ""
};

const exportState = {
  format: "ppt",
  status: "idle",
  resultHtml: ""
};

const dom = {
  presetButtons: [...document.querySelectorAll(".preset-button")],
  classificationButtons: [...document.querySelectorAll(".classification-tab")],
  trendViewButtons: [...document.querySelectorAll(".trend-view-button")],
  selectedYearLabel: document.getElementById("selectedYearLabel"),
  selectedYearCoverage: document.getElementById("selectedYearCoverage"),
  sourceYearPageLink: document.getElementById("sourceYearPageLink"),
  sourceYearPdfLink: document.getElementById("sourceYearPdfLink"),
  heroRange: document.getElementById("heroRange"),
  heroSummary: document.getElementById("heroSummary"),
  rangeCaption: document.getElementById("rangeCaption"),
  availableStatus: document.getElementById("availableStatus"),
  trendChart: document.getElementById("trendChart"),
  trendTitle: document.getElementById("trendTitle"),
  trendCaption: document.getElementById("trendCaption"),
  chartFootnoteText: document.getElementById("chartFootnoteText"),
  chartSourceLink: document.getElementById("chartSourceLink"),
  analysisGrid: document.querySelector(".analysis-grid"),
  themesTitle: document.getElementById("themesTitle"),
  classificationNote: document.getElementById("classificationNote"),
  classificationSourceLink: document.getElementById("classificationSourceLink"),
  themeGrid: document.getElementById("themeGrid"),
  planGrid: document.getElementById("planGrid"),
  planCount: document.getElementById("planCount"),
  caseGrid: document.getElementById("caseGrid"),
  caseCount: document.getElementById("caseCount"),
  caseFilters: document.getElementById("caseFilters"),
  caseRegionLabel: document.getElementById("caseRegionLabel"),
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
const formatMetricValue = (value) => Number.isFinite(value) ? formatInteger(value) : "—";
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
  return records.at(-1) || null;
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

const trendYears = [2022, 2023, 2024, 2025];

function getTypeTrendStats() {
  const baselineRecord = annualData.find((item) => item.year === 2023);
  const latestRecord = annualData.find((item) => item.year === 2025);

  return themes.map((theme, index) => {
    if (!theme.key) {
      return {
        theme,
        index,
        kind: "qualitative",
        values: []
      };
    }

    const values = trendYears
      .map((year) => ({ year, value: annualData.find((item) => item.year === year)?.[theme.key] }))
      .filter((item) => Number.isFinite(item.value));
    const baseline = baselineRecord?.[theme.key];
    const latest = latestRecord?.[theme.key];
    const delta = Number.isFinite(baseline) && Number.isFinite(latest) ? latest - baseline : null;

    return {
      theme,
      index,
      baseline,
      latest,
      delta,
      values,
      kind: delta === 0 ? "stable" : delta > 0 ? "growth" : delta < 0 ? "decline" : "unavailable"
    };
  });
}

function renderTypeTrend(current) {
  const stats = getTypeTrendStats();
  const changed = stats.filter((item) => item.kind === "growth" || item.kind === "decline");
  const stable = stats.filter((item) => item.kind === "stable");
  const qualitative = stats.filter((item) => item.kind === "qualitative" || item.kind === "unavailable");
  const changedWithRate = changed.map((item) => ({
    ...item,
    rate: item.baseline ? (item.delta / item.baseline) * 100 : 0
  }));
  const maxRate = Math.max(1, ...changedWithRate.map((item) => Math.abs(item.rate)));
  const rateScale = Math.max(20, Math.ceil(maxRate / 20) * 20);
  const orderedChanges = [...changedWithRate].sort((a, b) => b.rate - a.rate);
  const mainChange = orderedChanges[0];
  const changeBars = orderedChanges.map((item, index) => {
    const deltaText = `${item.delta > 0 ? "+" : ""}${formatInteger(item.delta)}${item.theme.unit}`;
    const rateText = `${item.rate > 0 ? "+" : ""}${item.rate.toFixed(1)}%`;
    return `
      <article class="change-bar-row ${index === 0 ? "primary" : ""}">
        <div class="change-bar-label">
          <span>${item.theme.short}</span>
          <h4>${item.theme.name}</h4>
          <small>2023 ${formatInteger(item.baseline)}${item.theme.unit} → 2025 ${formatInteger(item.latest)}${item.theme.unit}</small>
        </div>
        <div class="change-bar-track" aria-label="${escapeHtml(item.theme.name)}相对变化 ${rateText}">
          <span style="width:${Math.max(2, Math.abs(item.rate) / rateScale * 100)}%"></span>
        </div>
        <div class="change-bar-value">
          <strong>${rateText}</strong>
          <small>${deltaText}</small>
        </div>
      </article>
    `;
  }).join("");

  const stableChips = stable.map((item) => `
    <div class="stable-chip">
      <span>${item.theme.short}</span>
      <strong>${formatInteger(item.latest)}${item.theme.unit}</strong>
      <small>持平</small>
    </div>
  `).join("");

  const qualitativeItems = qualitative.map((item) => item.theme.name).join("、");
  const detailItems = stats.map((item) => {
    const status = item.kind === "growth"
      ? `增加 ${formatInteger(item.delta)}${item.theme.unit}`
      : item.kind === "decline"
        ? `减少 ${formatInteger(Math.abs(item.delta))}${item.theme.unit}`
        : item.kind === "stable"
          ? "保持不变"
          : "定性保护";
    const value = item.kind === "qualitative" || item.kind === "unavailable" || !Number.isFinite(item.latest)
      ? "—"
      : `${formatInteger(item.latest)}${item.theme.unit}`;
    return `
      <div class="trend-detail-item ${item.kind}">
        <span>${String(item.index + 1).padStart(2, "0")} · ${item.theme.name}</span>
        <strong>${value}</strong>
        <em>${status}</em>
      </div>
    `;
  }).join("");

  dom.trendChart.innerHTML = `
    <div class="change-overview">
      <div class="change-summary">
        <div>
          <strong>${mainChange.theme.name}是主要增量</strong>
          <p>${changed.length} 项代表指标上升，${stable.length} 项保持稳定；世界遗产和老字号也有小幅增加。</p>
        </div>
      </div>
      <div class="change-bar-chart" role="img" aria-label="2023 至 2025 年保护对象相对变化">
        <div class="change-bar-head" aria-hidden="true">
          <span>指标与名录数量</span>
          <span>相对增幅（0—${rateScale}%）</span>
          <span>增幅与净变化</span>
        </div>
        ${changeBars}
      </div>
      <div class="stable-summary">
        <div class="stable-summary-title">
          <span>保持稳定</span>
          <strong>${stable.length} 项</strong>
          <p>这些代表指标的 2023 与 2025 官方快照数量相同。</p>
        </div>
        <div class="stable-chip-list">${stableChips}</div>
      </div>
      <div class="qualitative-summary">
        <span>定性保护</span>
        <p>${qualitativeItems}，不折算为单一数量，后续可通过空间落图与专题资料表达。</p>
      </div>
      <details class="trend-detail">
        <summary>
          <span>展开查看 11 类完整明细</span>
          <small>最新值与变化状态</small>
        </summary>
        <div class="trend-detail-list">${detailItems}</div>
      </details>
    </div>
  `;
  dom.trendTitle.textContent = "名录总量稳中有增";
  dom.trendCaption.textContent = "2023 → 2025 · 相对变化";
  dom.chartFootnoteText.textContent = "横条按各指标相对 2023 年的增幅绘制，右侧同时标注绝对净变化；不同类别单位不同，不进行总量相加。2022 年仅发布传统地名部分快照。";
  dom.chartSourceLink.href = officialSources.annual2025.pdf;
  dom.chartSourceLink.textContent = "来源：2022—2025 年度官方发布 ↗";
}

function renderRegionTrend() {
  const chartWidth = 820;
  const chartHeight = 344;
  const padding = { top: 32, right: 34, bottom: 38, left: 150 };
  const innerWidth = chartWidth - padding.left - padding.right;
  const rowHeight = 43;
  const xForYear = (year) => padding.left + (trendYears.indexOf(year) / (trendYears.length - 1)) * innerWidth;
  const globalMax = Math.max(1, ...regions.flatMap((region) => trendYears.map((year) => (
    cases.filter((item) => item.year === year && item.regions?.includes(region.id)).length
  ))));
  const verticalGrid = trendYears.map((year) => `
    <line class="chart-grid-line" x1="${xForYear(year)}" y1="${padding.top - 10}" x2="${xForYear(year)}" y2="${chartHeight - padding.bottom}"></line>
    <text class="chart-axis-label" x="${xForYear(year)}" y="${chartHeight - 13}" text-anchor="middle">${year}</text>
  `).join("");
  const rows = regions.map((region, index) => {
    const centerY = padding.top + index * rowHeight;
    const values = trendYears.map((year) => cases.filter((item) => item.year === year && item.regions?.includes(region.id)).length);
    const pointY = (value) => centerY + 18 - (value / globalMax) * 25;
    const points = trendYears.map((year, yearIndex) => [xForYear(year), pointY(values[yearIndex])]);
    const path = points.map(([x, y], pointIndex) => `${pointIndex === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
    const selected = state.regionFilter === region.id;
    const dots = points.map(([x, y], yearIndex) => `
      <circle class="region-trend-point ${selected ? "selected" : ""}" cx="${x}" cy="${y}" r="${yearIndex === trendYears.length - 1 ? 4 : 3}">
        <title>${region.name} ${trendYears[yearIndex]} 年：${values[yearIndex]} 个已收录官方案例</title>
      </circle>
    `).join("");
    const lastValue = values.at(-1);
    return `
      <g class="region-trend-row ${selected ? "selected" : ""}">
        <text class="region-trend-label" x="0" y="${centerY + 5}">${region.name}</text>
        <text class="region-trend-count" x="${chartWidth - padding.right + 8}" y="${centerY + 5}">${lastValue}</text>
        <path class="region-trend-line" d="${path}"></path>
        ${dots}
      </g>
    `;
  }).join("");

  dom.trendChart.innerHTML = `
    <svg class="region-trend-svg" viewBox="0 0 ${chartWidth} ${chartHeight}" role="img" aria-label="重点区域官方案例证据趋势">
      <title>重点区域官方案例证据趋势</title>
      <desc>统计 2022 至 2025 年本项目已收录的官方案例，同一案例可关联多个区域。</desc>
      <text class="chart-axis-label" x="0" y="12">重点区域</text>
      <text class="chart-axis-label" x="${chartWidth - padding.right + 4}" y="12">2025</text>
      ${verticalGrid}
      ${rows}
    </svg>
  `;
  dom.trendTitle.textContent = "重点区域：官方案例证据趋势";
  dom.trendCaption.textContent = state.regionFilter
    ? `当前聚焦：${regions.find((item) => item.id === state.regionFilter)?.name}`
    : "2022—2025 · 已收录官方案例";
  dom.chartFootnoteText.textContent = "此图统计本项目已收录的官方案例，用于观察区域证据变化，不代表全市项目总量；同一案例可关联多个区域。";
  dom.chartSourceLink.href = officialSources.annual2025.url;
  dom.chartSourceLink.textContent = "来源：历年官方名城保护发布 ↗";
}

function renderTrendChart(records) {
  const current = getLatestSnapshot(records);
  dom.analysisGrid.dataset.trendView = state.trendView;
  dom.trendViewButtons.forEach((button) => {
    const active = button.dataset.trendView === state.trendView;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  if (!current) {
    dom.trendChart.innerHTML = `<div class="case-empty">当前时段暂无官方指标快照</div>`;
    dom.trendTitle.textContent = "暂无可用数据";
    dom.trendCaption.textContent = "官方公开资料";
    dom.chartFootnoteText.textContent = "请调整年度，或查看该年度可用的案例资料。";
    return;
  }
  if (state.trendView === "region") {
    renderRegionTrend();
    return;
  }
  renderTypeTrend(current);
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
  dom.selectedYearLabel.textContent = current?.year || "—";
  dom.selectedYearCoverage.textContent = current?.dataStatus === "partial" ? "部分快照" : "完整快照";
  const currentSource = current?.year === 2022
    ? officialSources.annual2022
    : current?.year === 2023
      ? officialSources.annual2023
      : current?.year === 2024
        ? officialSources.annual2024
        : officialSources.annual2025;
  dom.sourceYearPageLink.href = currentSource.url;
  dom.sourceYearPageLink.textContent = `${current?.year || ""} 年度发布页 ↗`;
  dom.sourceYearPdfLink.href = currentSource.pdf;
  dom.sourceYearPdfLink.textContent = current?.year === 2022 ? "年度大事记 PDF ↗" : "保护对象名录 PDF ↗";
  dom.reportRange.textContent = `${dateDisplay(state.start, true)} — ${dateDisplay(state.end, true)}`;
  dom.exportRange.textContent = dom.reportRange.textContent;
  const firstAvailableYear = records[0]?.year;
  const coverageNote = current && firstAvailableYear && firstAvailableYear > startYear
    ? ` · 官方快照覆盖 ${firstAvailableYear}—${current.year}`
    : "";
  dom.rangeCaption.textContent = current
    ? `筛选时段：${dateDisplay(state.start)} — ${dateDisplay(state.end)} · 最新快照截至 ${current.asOf}${coverageNote}`
    : `筛选时段：${dateDisplay(state.start)} — ${dateDisplay(state.end)} · 暂无指标快照`;

  const isPartial = current?.dataStatus === "partial";
  summaryContent.title = current
    ? isPartial ? "2022 年部分名录已发布" : "名城保护家底，清晰可查"
    : "当前时段暂无官方指标快照";
  summaryContent.copy = current
    ? isPartial
      ? "2022 年度大事记已公布传统地名保护名录和部分项目进展，但未发布包含全部保护对象的年度统计表。本页只展示可核实数据。"
      : "本页数据来自北京市规划和自然资源委员会发布的年度名城保护大事记及保护对象名录。指标展示的是官方认定和公布的存量家底，不与项目数量或投资额混算。"
    : "请调整筛选时段，或在案例视图中查看当前时段可用的官方项目资料。";
  summaryContent.insight = current
    ? isPartial
      ? `截至 ${current.asOf}，已公开传统地名保护名录 ${formatInteger(current.traditionalPlaceNames)} 个；其他完整保护对象快照未发布。`
      : `截至 ${current.asOf}，北京共有世界文化遗产 ${current.worldHeritage} 项、历史建筑 ${formatInteger(current.historicBuildings)} 处/栋、历史文化街区 ${current.historicDistricts} 片。`
    : "暂无可用指标快照。";
  dom.availableStatus.classList.remove("case-mode");
  const coverageLabel = firstAvailableYear === current?.year
    ? `${current.year} 年度${isPartial ? "部分" : ""}快照`
    : `${firstAvailableYear}—${current?.year} 可比快照`;
  dom.availableStatus.innerHTML = current
    ? `<span class="status-dot"></span>官方公开数据 · ${coverageLabel}`
    : `<span class="status-dot"></span>暂无官方指标快照`;
}

function renderRegionMap(current, periodCases) {
  const useCumulative = state.regionMapMode === "cumulative";
  const regionCounts = Object.fromEntries(regions.map((region) => {
    const count = useCumulative
      ? cases.filter((item) => item.regions?.includes(region.id)).length
      : periodCases.filter((item) => item.regions?.includes(region.id)).length;
    return [region.id, count];
  }));
  const maxCount = Math.max(1, ...Object.values(regionCounts));
  const opacityForCount = (count) => count === 0
    ? 0.035
    : 0.12 + Math.sqrt(count / maxCount) * 0.58;
  const selectedRegion = regions.find((region) => region.id === state.regionFilter);

  const mapRegions = regionMapShapes.map((shape) => {
    const region = regions.find((item) => item.id === shape.id);
    const count = regionCounts[shape.id] || 0;
    const selected = state.regionFilter === shape.id;
    const commonAttributes = `
      class="region-map-region ${selected ? "selected" : ""} ${shape.id === "central-axis" ? "central-axis" : ""}"
      data-region-id="${shape.id}"
      role="button"
      tabindex="0"
      aria-pressed="${selected}"
      aria-label="${region.name}，${useCumulative ? "累计" : `${current.year} 年`}关联 ${count} 个官方案例"
    `;
    if (shape.id === "central-axis") {
      return `
        <g ${commonAttributes}>
          <title>${region.name}：${count} 个已收录官方案例</title>
          <line class="map-axis-hit" x1="340" y1="310" x2="340" y2="328"></line>
          <line class="map-axis-hit" x1="340" y1="366" x2="340" y2="375"></line>
          <rect class="map-axis-label-hit" x="362" y="292" width="86" height="46"></rect>
          <line class="map-axis-line" style="--region-color:${shape.color}" x1="340" y1="310" x2="340" y2="375"></line>
          <circle class="map-axis-node" style="--region-color:${shape.color}" cx="340" cy="310" r="4"></circle>
          <circle class="map-axis-node" style="--region-color:${shape.color}" cx="340" cy="375" r="4"></circle>
          <text class="region-map-label axis-label" x="${shape.labelX}" y="${shape.labelY}">${shape.label}</text>
          <text class="region-map-count axis-count" x="${shape.countX}" y="${shape.countY}">${count} 案例</text>
        </g>
      `;
    }
    return `
      <g ${commonAttributes}>
        <title>${region.name}：${count} 个已收录官方案例</title>
        <path class="region-map-shape" style="--region-color:${shape.color}" d="${shape.path}" fill-opacity="${opacityForCount(count)}"></path>
        <text class="region-map-label" x="${shape.labelX}" y="${shape.labelY}">${shape.label}</text>
        <text class="region-map-count" x="${shape.countX}" y="${shape.countY}">${count} 案例</text>
      </g>
    `;
  }).join("");

  const selectedCurrentCases = selectedRegion
    ? periodCases.filter((item) => item.regions?.includes(selectedRegion.id))
    : [];
  const selectedAllCases = selectedRegion
    ? cases.filter((item) => item.regions?.includes(selectedRegion.id))
    : [];
  const currentTotal = periodCases.length;
  const coveredCurrentRegions = new Set(periodCases.flatMap((item) => item.regions || [])).size;
  const detailCases = selectedCurrentCases.slice(0, 3).map((item) => `
    <li>
      <span>${item.year} · ${item.theme}</span>
      <strong>${item.title}</strong>
    </li>
  `).join("");

  const detailMarkup = selectedRegion
    ? `
      <div class="map-detail-head">
        <span>${selectedRegion.short}</span>
        <h3>${selectedRegion.name}</h3>
        <p>${selectedRegion.description}</p>
      </div>
      <div class="map-detail-metrics">
        <div><strong>${selectedCurrentCases.length}</strong><span>本年度案例</span></div>
        <div><strong>${selectedAllCases.length}</strong><span>2022—2025 累计</span></div>
      </div>
      <div class="map-detail-cases">
        <span>本年度代表案例</span>
        ${detailCases
          ? `<ul>${detailCases}</ul>`
          : `<p>本年度暂无已收录关联案例，可切换年度或查看其他区域。</p>`}
      </div>
      <a class="map-detail-link" href="#cases">查看筛选后的案例 <span aria-hidden="true">→</span></a>
    `
    : `
      <div class="map-detail-head">
        <span>空间导读</span>
        <h3>从区域看案例证据</h3>
        <p>颜色越深，表示该区域已收录的官方案例关联越多。点击地图区域可筛选案例。</p>
      </div>
      <div class="map-detail-metrics">
        <div><strong>${currentTotal}</strong><span>${current.year} 年案例</span></div>
        <div><strong>${coveredCurrentRegions}</strong><span>覆盖重点区域</span></div>
        <div><strong>${useCumulative ? cases.length : currentTotal}</strong><span>${useCumulative ? "累计案例" : "本年度案例"}</span></div>
      </div>
      <div class="map-detail-guide">
        <span>阅读提示</span>
        <p>同一案例可关联多个区域，因此区域案例数不能相加。地图位置为空间示意，不作为行政边界或项目范围使用。</p>
      </div>
      <a class="map-detail-link" href="#cases">查看本年度案例 <span aria-hidden="true">→</span></a>
    `;

  return `
    <div class="region-map-layout">
      <div class="region-map-panel">
        <div class="region-map-toolbar">
          <div class="map-mode-switch" role="group" aria-label="切换地图统计口径">
            <button class="${useCumulative ? "active" : ""}" data-map-mode="cumulative" type="button" aria-pressed="${useCumulative}">累计关联</button>
            <button class="${useCumulative ? "" : "active"}" data-map-mode="current" type="button" aria-pressed="${!useCumulative}">本年度</button>
          </div>
          <div class="map-legend" aria-label="案例关联强度图例">
            <span>关联较少</span>
            <i></i><i></i><i></i><i></i>
            <span>关联较多</span>
          </div>
        </div>
        <div class="region-map-canvas">
          <svg class="region-map-svg" viewBox="0 0 720 500" role="img" aria-labelledby="regionMapTitle regionMapDesc">
            <title id="regionMapTitle">北京历史文化名城重点区域官方案例关联示意地图</title>
            <desc id="regionMapDesc">在北京市行政区划简化底图上，呈现老城、三山五园、三条文化带和北京中轴线的官方案例关联数量，区域可点击筛选。</desc>
            <image class="region-map-district-base" href="assets/beijing-districts.svg" x="0" y="0" width="720" height="500"></image>
            <g class="map-terrain-lines" aria-hidden="true">
              <path d="M 146 105 C 232 73 344 80 429 118 C 493 148 545 163 622 154"></path>
              <path d="M 108 167 C 205 119 315 126 421 168 C 498 198 566 205 645 194"></path>
              <path d="M 82 231 C 166 186 263 193 349 226 C 436 259 520 256 626 237"></path>
              <path d="M 73 306 C 151 278 225 297 284 340 C 343 383 425 393 510 371"></path>
              <path d="M 95 381 C 165 355 232 369 286 405 C 340 440 399 451 469 438"></path>
            </g>
            <g class="map-water-lines" aria-hidden="true">
              <path d="M 171 246 C 151 294 165 353 210 412 C 226 432 232 454 228 474"></path>
              <path d="M 370 284 C 408 318 431 356 449 399 C 458 421 478 441 505 455"></path>
              <path d="M 477 236 C 512 282 532 329 553 381 C 564 410 585 430 615 442"></path>
            </g>
            ${mapRegions}
            <g class="map-cartography" aria-hidden="true">
              <g transform="translate(666 424)">
                <circle r="21"></circle>
                <path class="north-needle" d="M 0 -18 L 5 9 L 0 5 L -5 9 Z"></path>
                <text y="-28">N</text>
              </g>
              <g transform="translate(494 454)">
                <line x1="0" y1="0" x2="112" y2="0"></line>
                <line x1="0" y1="-4" x2="0" y2="4"></line>
                <line x1="56" y1="-4" x2="56" y2="4"></line>
                <line x1="112" y1="-4" x2="112" y2="4"></line>
                <text x="0" y="13">0</text>
                <text x="50" y="13">10</text>
                <text x="102" y="13">20 km</text>
              </g>
            </g>
          </svg>
        </div>
        <div class="map-theme-legend" aria-label="重点区域专题色图例">
          ${regionMapShapes.map((shape) => `
            <span><i style="--legend-color:${shape.color}"></i>${shape.label}</span>
          `).join("")}
        </div>
        <div class="region-map-footnote">
          <span>空间示意</span>
          <p>行政底图按公开区划矢量简化，仅作方位参考；主题区域不代表行政边界、精确面积或项目空间范围。</p>
        </div>
      </div>
      <aside class="region-map-detail ${selectedRegion ? "has-selection" : ""}">${detailMarkup}</aside>
    </div>
  `;
}

function renderThemes(totals, records, periodCases) {
  const current = getLatestSnapshot(records);
  if (!current) {
    dom.themeGrid.innerHTML = `<div class="case-empty">当前时段暂无官方指标快照</div>`;
    return;
  }
  dom.themeGrid.classList.toggle("region-mode", state.classification === "region");

  if (state.classification === "region") {
    dom.themesTitle.textContent = "重点区域";
    dom.classificationNote.textContent = "按历史文化名城重点区域观察官方案例与数据覆盖；对象统计需空间落图后去重。";
    dom.classificationSourceLink.href = officialSources.plan2030.url;
    dom.classificationSourceLink.textContent = "查看区域规划依据 ↗";
    dom.themeGrid.innerHTML = renderRegionMap(current, periodCases);
    return;
  }

  dom.themesTitle.textContent = "11 类保护对象";
  dom.classificationNote.textContent = "严格依据《北京历史文化名城保护条例》第十四条，展示 11 类法定保护对象。";
  dom.classificationSourceLink.href = "https://www.beijing.gov.cn/zhengce/dfxfg/202102/t20210207_2278719.html";
  dom.classificationSourceLink.textContent = "查看分类依据 ↗";
  dom.themeGrid.innerHTML = themes.map((theme) => {
    const hasQuantitativeValue = theme.key && Number.isFinite(current[theme.key]);
    const isQualitative = !theme.key;
    return `
      <article class="theme-card ${hasQuantitativeValue ? "" : "unavailable"}">
        <span class="theme-number">${theme.short}</span>
        <h3 class="theme-name">${theme.name}</h3>
        <div class="theme-value">
          <strong>${hasQuantitativeValue ? formatInteger(current[theme.key]) : "—"}</strong>
          <span>${hasQuantitativeValue ? theme.unit : isQualitative ? "定性保护" : "未发布"}</span>
        </div>
        <p class="theme-desc">${theme.description}</p>
        <div class="theme-status">${hasQuantitativeValue ? "已发布" : isQualitative ? "规划管控" : `${current.year} 年未发布`}</div>
      </article>
    `;
  }).join("");
}

function renderPlanTargets() {
  const typeLabels = {
    growth: "数量增长",
    ratio: "比例目标",
    cumulative: "五年累计"
  };
  const typeDescriptions = {
    growth: "保持现有家底并持续增加，规划不预设统一增幅。",
    ratio: "以 2025 年基期与 2030 年目标方向对照展示。",
    cumulative: "展示 2026—2030 年五年实施期内需要形成的任务量。"
  };
  const filtered = state.planFilter === "all"
    ? planTargets
    : planTargets.filter((item) => item.kind === state.planFilter);

  dom.planCount.textContent = `${filtered.length} 项指标`;
  const groups = ["growth", "ratio", "cumulative"]
    .map((kind) => ({ kind, items: filtered.filter((item) => item.kind === kind) }))
    .filter((group) => group.items.length);

  dom.planGrid.innerHTML = groups.map((group) => `
    <section class="plan-chart-group" data-plan-kind="${group.kind}">
      <div class="plan-chart-group-head">
        <strong>${typeLabels[group.kind]}</strong>
        <span>${group.items.length} 项</span>
        <p>${typeDescriptions[group.kind]}</p>
      </div>
      <div class="plan-chart-rows">
        ${group.items.map((item) => planChartRow(item)).join("")}
      </div>
    </section>
  `).join("");
}

function planChartRow(item) {
    const targetText = item.kind === "growth"
      ? "持续增加"
      : item.kind === "ratio" && item.target === "增加"
        ? "比例提高"
        : `${item.target}${item.unit}`;
    const baselineText = item.baseline === "—"
      ? "—"
      : `${item.baseline}${item.unit}`;

  const baselineNumber = Number(item.baseline.replaceAll(",", ""));
  const targetNumber = Number(String(item.target).replace(/[^\d.]/g, ""));
  const hasRatioRange = item.kind === "ratio" && Number.isFinite(baselineNumber) && Number.isFinite(targetNumber);
  let visual = `
    <div class="plan-direction-track" aria-label="${baselineText} 向 ${targetText} 发展">
      <span class="plan-baseline-node"></span>
      <span class="plan-direction-line" aria-hidden="true"></span>
      <span class="plan-target-arrow" aria-hidden="true">→</span>
    </div>
  `;
  if (hasRatioRange) {
    visual = `
      <div class="plan-ratio-track" aria-label="从 ${baselineText} 提高到 ${targetText}">
        <span class="plan-ratio-fill" style="width:${Math.min(100, baselineNumber)}%"></span>
        <span class="plan-ratio-marker" style="left:${Math.min(100, baselineNumber)}%"></span>
        <span class="plan-ratio-target" style="left:${Math.min(100, targetNumber)}%"></span>
      </div>
      <div class="plan-ratio-scale"><span>0</span><span>100${item.unit}</span></div>
    `;
  } else if (item.kind === "cumulative") {
    visual = `
      <div class="plan-cumulative-track" aria-label="五年累计目标 ${targetText}">
        <i></i><i></i><i></i><i></i><i class="target"></i>
      </div>
      <div class="plan-ratio-scale"><span>2026</span><span>2030 · ${targetText}</span></div>
    `;
  }

  return `
    <article class="plan-chart-row">
      <div class="plan-row-label">
        <span>${item.category}</span>
        <h3>${item.name}</h3>
      </div>
      <div class="plan-row-visual">${visual}</div>
      <div class="plan-row-values">
        <span><small>2025 基期</small><strong>${baselineText}</strong></span>
        <i aria-hidden="true">→</i>
        <span><small>2030 目标</small><strong>${targetText}</strong></span>
      </div>
    </article>
  `;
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

function caseCard(caseItem) {
  return `
    <article class="case-card" data-case-id="${caseItem.id}" tabindex="0" role="button" aria-label="查看案例：${escapeHtml(caseItem.title)}">
      <div class="case-visual">
        <span class="case-year">${caseItem.year}</span>
        <img
          class="case-photo"
          src="${caseItem.image}"
          alt="${escapeHtml(caseItem.imageCaption)}"
          loading="eager"
          decoding="async"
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
  const sourceCases = state.regionFilter
    ? periodCases.filter((item) => item.regions?.includes(state.regionFilter))
    : periodCases;
  const filtered = state.caseFilter === "全部"
    ? sourceCases
    : sourceCases.filter((item) => item.theme === state.caseFilter);
  const region = regions.find((item) => item.id === state.regionFilter);
  dom.caseRegionLabel.hidden = !region;
  dom.caseRegionLabel.textContent = region ? `区域：${region.name}` : "";

  dom.caseCount.textContent = String(filtered.length).padStart(2, "0");
  dom.caseGrid.innerHTML = filtered.length
    ? filtered.map((item) => caseCard(item)).join("")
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

function renderClassificationUi() {
  dom.classificationButtons.forEach((button) => {
    const active = button.dataset.classification === state.classification;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function renderAll() {
  const records = getSelectedRecords();
  const current = getLatestSnapshot(records);
  const periodCases = getPeriodCases();

  renderClassificationUi();
  renderSummary(current, records, periodCases);
  renderTrendChart(records);
  renderThemes(current, records, periodCases);
  renderPlanTargets();
  renderCases(periodCases);
}

function selectPreset(period) {
  state.period = String(period);
  state.start = `${period}-01-01`;
  state.end = `${period}-12-31`;
  dom.presetButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.period === String(period));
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
  return `
    <div class="preview-slide">
      <span class="preview-label">BEIJING HERITAGE REVIEW</span>
      <h3>北京名城体检<br />保护对象家底</h3>
      <p>${dom.reportRange.textContent} · MVP 生成稿</p>
      <span class="preview-number">01</span>
    </div>
  `;
}

function previewReportMarkup() {
  return `
    <div class="preview-slide report-preview">
      <span class="preview-label">北京市名城保护工作成效报告</span>
      <h3>北京名城体检<br />保护对象家底报告</h3>
      <p>${dom.reportRange.textContent}<br />MVP · 自动生成预览</p>
      <span class="preview-number">R</span>
    </div>
  `;
}

function generatedPagesMarkup(format) {
  if (format === "ppt") {
    const slideNames = ["封面", "数据摘要", "对象家底", "11类保护对象", "官方项目案例", "信息说明", "资料来源", "结束页"];
    return slideNames.map((name, index) => `
      <div class="mini-slide">
        <span>SLIDE ${String(index + 1).padStart(2, "0")}</span>
        <strong>${name}</strong>
      </div>
    `).join("");
  }

  const chapters = ["封面", "核心摘要", "对象家底", "分类数据", "典型案例", "展望", "资料来源"];
  return chapters.map((name, index) => `
    <div class="mini-slide">
      <span>CHAPTER ${String(index + 1).padStart(2, "0")}</span>
      <strong>${name}</strong>
    </div>
  `).join("");
}

function renderExportModal() {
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
    dom.exportTitle.textContent = "生成当前年度工作汇报";
    dom.exportFormat.textContent = "PPTX";
    dom.exportChecklist.innerHTML = `
      <li>官方公开数据快照</li>
      <li>保护对象存量结构</li>
      <li>11 类法定保护对象</li>
      <li>官方发布项目案例</li>
      <li>政府网站来源与口径</li>
    `;
    dom.exportPreview.innerHTML = `${previewDeckMarkup()}<div class="preview-pages">${generatedPagesMarkup("ppt")}</div>`;
  } else {
    dom.exportTitle.textContent = "生成当前年度成效报告";
    dom.exportFormat.textContent = "DOCX";
    dom.exportChecklist.innerHTML = `
      <li>可编辑的报告正文</li>
      <li>官方保护对象存量数据</li>
      <li>11 类法定保护对象</li>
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
  const metrics = [
    { label: "传统地名", value: formatMetricValue(current?.traditionalPlaceNames), unit: "个" },
    { label: "世界文化遗产", value: formatMetricValue(current?.worldHeritage), unit: "项" },
    { label: "历史建筑", value: formatMetricValue(current?.historicBuildings), unit: "处/栋" },
    { label: "历史文化街区", value: formatMetricValue(current?.historicDistricts), unit: "片" }
  ];

  const snapshotRows = [
    { label: "传统地名", value: current?.traditionalPlaceNames, display: formatMetricValue(current?.traditionalPlaceNames), unit: "个" },
    { label: "历史建筑", value: current?.historicBuildings, display: formatMetricValue(current?.historicBuildings), unit: "处/栋" },
    { label: "文保单位合计", value: current?.protectedUnits, display: formatMetricValue(current?.protectedUnits), unit: "处" },
    { label: "历史文化街区", value: current?.historicDistricts, display: formatMetricValue(current?.historicDistricts), unit: "片" },
    { label: "中国传统村落", value: current?.traditionalVillages, display: formatMetricValue(current?.traditionalVillages), unit: "处" },
    { label: "世界文化遗产", value: current?.worldHeritage, display: formatMetricValue(current?.worldHeritage), unit: "项" }
  ];

  return {
    scene: "data",
    documentTitle: "北京名城体检_官方公开数据",
    coverSubtitle: "北京历史文化名城保护对象家底",
    periodLabel: dom.reportRange.textContent,
    summary: summaryContent.copy,
    insight: summaryContent.insight,
    metrics,
    metricTitle: "官方保护对象",
    metricNote: current?.dataStatus === "partial"
        ? `名录数据截至 ${current.asOf}；本年度仅部分对象数据已公开发布。`
        : `名录数据截至 ${current?.asOf || "最新公开版本"}；不同对象类型单位不同，不作合计。`,
    dataStatus: current?.dataStatus === "partial" ? "部分年度快照" : "官方名录快照",
    trend: {
      labels: snapshotRows.filter((row) => Number.isFinite(row.value)).map((row) => row.label),
      projects: snapshotRows.filter((row) => Number.isFinite(row.value)).map((row) => row.value),
      archives: []
    },
    snapshotRows,
    trendDescription: dom.chartFootnoteText.textContent,
    growthLabel: (() => {
      const stats = getTypeTrendStats();
      const placeNames = stats.find((item) => item.theme.key === "traditionalPlaceNames");
      return placeNames ? `+${formatInteger(placeNames.delta)}` : "—";
    })(),
    growthDescription: summaryContent.insight,
    themes: themes.map((theme, index) => ({
      name: theme.name,
      description: theme.description,
      value: theme.key && Number.isFinite(current?.[theme.key]) ? current[theme.key] : "—",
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
    .chart-box .change-overview { display:grid; gap:8px; height:100%; }
    .chart-box .change-summary { padding:6px 0; border-top:2px solid var(--ink); border-bottom:1px solid #d8d1c3; }
    .chart-box .change-summary strong { font-family:"Aptos Display","Microsoft YaHei",sans-serif; font-size:15px; }
    .chart-box .change-summary p,.chart-box .change-summary > span,.chart-box .change-bar-head,.chart-box .stable-summary,.chart-box .qualitative-summary,.chart-box .trend-detail { display:none; }
    .chart-box .change-bar-chart { display:grid; grid-template-columns:repeat(3,1fr); gap:12px; }
    .chart-box .change-bar-row { display:flex; flex-direction:column; gap:7px; min-height:118px; padding:9px; border:1px solid #d8d1c3; }
    .chart-box .change-bar-label > span { font-size:8px; }
    .chart-box .change-bar-label h4 { margin:2px 0; font-size:12px; }
    .chart-box .change-bar-label small { font-size:8px; }
    .chart-box .change-bar-track { height:12px; margin-top:3px; }
    .chart-box .change-bar-track > span { display:block; height:100%; background:rgba(36,79,69,.55); }
    .chart-box .change-bar-row.primary .change-bar-track > span { background:var(--red); }
    .chart-box .change-bar-value { display:flex; gap:8px; align-items:baseline; text-align:left; }
    .chart-box .change-bar-value strong { color:var(--green); font-family:"Aptos Display","Microsoft YaHei",sans-serif; font-size:16px; }
    .chart-box .change-bar-row.primary .change-bar-value strong { color:var(--red); }
    .chart-box .change-bar-value small { color:#6e7872; font-size:8px; }
    .themes-list { display:grid; grid-template-columns:repeat(4,1fr); gap:8px; margin-top:5%; }
    .theme-item { min-height:118px; padding:13px; color:#fff8eb; background:var(--red); }
    .theme-item:nth-child(even) { background:var(--green); }
    .theme-item small { opacity:.58; }
    .theme-item h3 { margin-top:14px; font-size:14px; line-height:1.35; }
    .theme-item strong { font-size:20px; }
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
              <p style="color:rgba(255,248,235,.74);font-size:18px">${summaryContent.copy}</p>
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
  const chartSvg = dom.trendChart.innerHTML;
  const themeMarkup = themes.map((theme, index) => {
    return `<div class="theme-item"><small>${theme.short}</small><h3>${theme.name}</h3><strong>${theme.key ? formatMetricValue(current?.[theme.key]) : "—"}</strong> ${theme.unit}</div>`;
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
            <h2>年度摘要</h2>
            <p>${summaryContent.copy}</p>
            <div class="metrics">
              <div class="metric"><span>传统地名</span><strong>${formatMetricValue(current?.traditionalPlaceNames)}</strong><em>个</em></div>
              <div class="metric"><span>世界文化遗产</span><strong>${formatMetricValue(current?.worldHeritage)}</strong><em>项</em></div>
              <div class="metric"><span>历史建筑</span><strong>${formatMetricValue(current?.historicBuildings)}</strong><em>处/栋</em></div>
              <div class="metric"><span>历史文化街区</span><strong>${formatMetricValue(current?.historicDistricts)}</strong><em>片</em></div>
            </div>
            <div class="slide-no">02</div>
          </section>
          <section class="slide">
            <div class="kicker">INVENTORY CHANGE</div>
            <h2>2023—2025 名录变化</h2>
            <div class="chart-box">${chartSvg}</div>
            <p>以 2023 年完整名录为基期，展示 2025 年最新快照中的净变化；其余代表指标保持稳定。</p>
            <div class="slide-no">03</div>
          </section>
          <section class="slide dark">
            <div class="kicker">PROTECTED HERITAGE</div>
            <h2>11 类法定保护对象</h2>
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
            <div class="summary-box"><p>${summaryContent.copy}</p></div>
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
            <div class="summary-box"><p>${summaryContent.copy}</p></div>
            <p>${summaryContent.insight}</p>
            <div class="kpis">
              <div class="kpi"><span>传统地名</span><strong>${formatMetricValue(current?.traditionalPlaceNames)} 个</strong></div>
              <div class="kpi"><span>世界文化遗产</span><strong>${formatMetricValue(current?.worldHeritage)} 项</strong></div>
              <div class="kpi"><span>历史建筑</span><strong>${formatMetricValue(current?.historicBuildings)} 处/栋</strong></div>
              <div class="kpi"><span>历史文化街区</span><strong>${formatMetricValue(current?.historicDistricts)} 片</strong></div>
            </div>
          </section>
          <section class="page">
            <h2>二、保护对象家底</h2>
            <p>本节指标来自北京市规划和自然资源委员会发布的年度名城保护大事记及保护对象名录。不同保护对象采用不同计量单位，不进行合计或简单相加。</p>
            <h3>存量数据（截至 ${current?.asOf || "最新版本"}）</h3>
            <p>世界文化遗产 ${formatMetricValue(current?.worldHeritage)} 项；全国重点文物保护单位 ${formatMetricValue(current?.nationalProtected)} 处；北京市文物保护单位 ${formatMetricValue(current?.municipalProtected)} 处；历史建筑 ${formatMetricValue(current?.historicBuildings)} 处/栋；历史文化街区 ${formatMetricValue(current?.historicDistricts)} 片；中国传统村落 ${formatMetricValue(current?.traditionalVillages)} 处；传统地名 ${formatMetricValue(current?.traditionalPlaceNames)} 个。</p>
            <h3>名录变化观察</h3>
            <p>与 2024 年版名录相比，传统地名由 1,578 个增至 2,045 个；历史建筑、历史文化街区和世界文化遗产等指标在公开快照中保持不变。</p>
          </section>
          <section class="page">
            <h2>三、分主题成效</h2>
            ${themes.map((theme, index) => {
              return `<h3>${index + 1}. ${theme.name}</h3><p>${theme.description} 官方名录记录 ${theme.key ? formatMetricValue(current?.[theme.key]) : "—"} ${theme.unit}。</p>`;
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

  dom.classificationButtons.forEach((button) => {
    button.addEventListener("click", () => {
      state.classification = button.dataset.classification;
      if (state.classification === "type") state.regionFilter = null;
      renderAll();
    });
  });

  dom.trendViewButtons.forEach((button) => {
    button.addEventListener("click", () => {
      state.trendView = button.dataset.trendView;
      renderAll();
    });
  });

  dom.themeGrid.addEventListener("click", (event) => {
    const modeButton = event.target.closest("[data-map-mode]");
    if (modeButton) {
      state.regionMapMode = modeButton.dataset.mapMode;
      renderAll();
      return;
    }
    const card = event.target.closest("[data-region-id]");
    if (!card) return;
    state.regionFilter = state.regionFilter === card.dataset.regionId ? null : card.dataset.regionId;
    renderAll();
  });

  dom.themeGrid.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const card = event.target.closest("[data-region-id]");
    if (!card) return;
    event.preventDefault();
    state.regionFilter = state.regionFilter === card.dataset.regionId ? null : card.dataset.regionId;
    renderAll();
  });

  dom.caseRegionLabel.addEventListener("click", () => {
    state.regionFilter = null;
    renderAll();
  });

  dom.caseFilters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    state.caseFilter = button.dataset.filter;
    document.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.classList.toggle("active", chip === button);
    });
    renderCases(getPeriodCases());
  });

  document.querySelectorAll(".plan-filter").forEach((button) => {
    button.addEventListener("click", () => {
      state.planFilter = button.dataset.planFilter;
      document.querySelectorAll(".plan-filter").forEach((item) => {
        item.classList.toggle("active", item === button);
      });
      renderPlanTargets();
    });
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
    ...document.querySelectorAll(".analysis-section, .themes-section, .plan-section, .cases-section, .report-section, .sources-section")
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
