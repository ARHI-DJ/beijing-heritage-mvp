import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = path.resolve(import.meta.dirname, "..");
const source = fs.readFileSync(path.join(root, "exporters.js"), "utf8");
let capturedBlob = null;

globalThis.window = { setTimeout };
globalThis.document = {
  body: { appendChild() {} },
  createElement() {
    return {
      style: {},
      click() {},
      remove() {}
    };
  }
};
globalThis.URL.createObjectURL = (blob) => {
  capturedBlob = blob;
  return "blob:test";
};
globalThis.URL.revokeObjectURL = () => {};

vm.runInThisContext(source, { filename: "exporters.js" });

const model = {
  scene: "data",
  documentTitle: "北京名城体检_官方公开数据",
  coverSubtitle: "北京历史文化名城保护对象家底",
  periodLabel: "2025.01 — 2025.12",
  summary: "数据来自北京市规划和自然资源委员会公开发布的年度名城保护大事记及保护对象名录。",
  insight: "截至2025年12月，北京共有世界文化遗产8项、历史建筑1056处/栋、历史文化街区49片。",
  metrics: [
    { label: "历史建筑", value: "1,056", unit: "处/栋" },
    { label: "历史文化街区", value: "49", unit: "片" },
    { label: "中国传统村落", value: "26", unit: "处" },
    { label: "传统地名", value: "2,045", unit: "个" }
  ],
  metricTitle: "官方保护对象",
  metricNote: "名录数据截至2025年12月；不同对象类型单位不同，不作合计。",
  dataStatus: "官方名录快照",
  trend: {
    labels: ["传统地名", "历史建筑", "文保单位合计", "历史文化街区", "中国传统村落", "世界文化遗产"],
    projects: [2045, 1056, 392, 49, 26, 8],
    archives: []
  },
  snapshotRows: [
    { label: "传统地名", value: 2045, unit: "个" },
    { label: "历史建筑", value: 1056, unit: "处/栋" },
    { label: "文保单位合计", value: 392, unit: "处" },
    { label: "历史文化街区", value: 49, unit: "片" },
    { label: "中国传统村落", value: 26, unit: "处" },
    { label: "世界文化遗产", value: 8, unit: "项" }
  ],
  trendDescription: "不同保护对象类型采用不同计量单位，不进行合计。",
  growthLabel: "+467",
  growthDescription: "传统地名由1578个增至2045个。",
  themes: [
    { name: "世界文化遗产", value: 8, unit: "项", description: "北京世界文化遗产数量。" },
    { name: "文物保护单位", value: 135, unit: "处", description: "全国重点文物保护单位135处。" },
    { name: "历史建筑", value: 1056, unit: "处/栋", description: "历史建筑保护名录。" },
    { name: "历史文化街区", value: 49, unit: "片", description: "历史文化街区保护名录。" },
    { name: "中国传统村落", value: 26, unit: "处", description: "中国传统村落数量。" }
  ],
  cases: [
    {
      year: 2025,
      theme: "活化利用",
      location: "东城区",
      title: "同兴和木器店：首个历史建筑修缮示范项目",
      summary: "历史建筑修缮后投入运营，用于文化展示和公益宣传。",
      result: "全市首个历史建筑修缮示范项目"
    },
    {
      year: 2025,
      theme: "保护更新",
      location: "丰台区",
      title: "卢沟桥宛平城历史文化街区焕新开放",
      summary: "街区完成系统提升后重新开放。",
      result: "街区系统提升后重新开放"
    },
    {
      year: 2024,
      theme: "文化传播",
      location: "东城区",
      title: "先农坛庆成宫首次开放",
      summary: "历时近30年腾退修缮后首次向公众开放。",
      result: "560余年历史建筑首次开放"
    }
  ],
  sources: [
    "《2025年度北京历史文化名城保护大事记》及保护对象名录",
    "《2024年度北京历史文化名城保护大事记》及保护对象名录",
    "《北京市“十五五”时期历史文化名城保护发展规划》"
  ],
  generatedAt: "2026-12-10 16:00:00"
};

const sampleDir = path.join(root, "samples");
fs.mkdirSync(sampleDir, { recursive: true });

window.MVPExport.downloadPptx(model);
let bytes = Buffer.from(await capturedBlob.arrayBuffer());
fs.writeFileSync(path.join(sampleDir, "北京名城体检_官方数据_2025.pptx"), bytes);

capturedBlob = null;
window.MVPExport.downloadDocx(model);
bytes = Buffer.from(await capturedBlob.arrayBuffer());
fs.writeFileSync(path.join(sampleDir, "北京名城体检_官方数据_2025.docx"), bytes);

console.log("Official-data PPTX and DOCX samples generated.");
