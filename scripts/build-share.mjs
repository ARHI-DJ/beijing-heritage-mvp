import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
fs.mkdirSync(dist, { recursive: true });

const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
const favicon = fs.readFileSync(path.join(root, "favicon.svg"));
const app = fs.readFileSync(path.join(root, "app.js"), "utf8").replaceAll("</script>", "<\\/script>");
const exporters = fs.readFileSync(path.join(root, "exporters.js"), "utf8").replaceAll("</script>", "<\\/script>");
const beijingDistricts = fs.readFileSync(path.join(root, "assets", "beijing-districts.svg"));

const caseImages = [
  "tongxinghe.jpg",
  "wanping.jpg",
  "xinglong.jpg",
  "xiannongtan.jpg",
  "zhengyangmen.jpg",
  "zhengyici.jpg",
  "mengzang.jpg",
  "three-buildings.jpg",
  "shencang.jpg"
];

let bundledApp = app;
const districtDataUrl = `data:image/svg+xml;base64,${beijingDistricts.toString("base64")}`;
bundledApp = bundledApp.replaceAll("assets/beijing-districts.svg", districtDataUrl);
for (const imageName of caseImages) {
  const image = fs.readFileSync(path.join(root, "assets", "cases", imageName));
  const dataUrl = `data:image/jpeg;base64,${image.toString("base64")}`;
  bundledApp = bundledApp.replaceAll(`assets/cases/${imageName}`, dataUrl);
}

let standalone = html
  .replace(
    '<link rel="icon" href="favicon.svg" type="image/svg+xml" />',
    `<link rel="icon" href="data:image/svg+xml;base64,${favicon.toString("base64")}" type="image/svg+xml" />`
  )
  .replace('<link rel="stylesheet" href="styles.css" />', `<style>${css}</style>`)
  .replace('<script src="exporters.js?v=2"></script>', `<script>${exporters}</script>`)
  .replace('<script src="app.js"></script>', `<script>${bundledApp}</script>`);

standalone = standalone.replace(
  '<meta name="description" content="基于北京市官方公开数据的北京历史文化名城保护对象体检 MVP" />',
  '<meta name="description" content="基于北京市官方公开数据的北京历史文化名城保护对象体检 MVP" />\n  <meta name="share-mode" content="standalone" />'
);

const target = path.join(dist, "北京名城体检-MVP-单文件.html");
fs.writeFileSync(target, standalone, "utf8");
console.log(target);
