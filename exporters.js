(function () {
  "use strict";

  const EMU = 914400;
  const SLIDE_WIDTH = 12192000;
  const SLIDE_HEIGHT = 6858000;
  const encoder = new TextEncoder();
  const crcTable = (() => {
    const table = new Uint32Array(256);
    for (let index = 0; index < 256; index += 1) {
      let value = index;
      for (let bit = 0; bit < 8; bit += 1) {
        value = (value & 1) ? 0xEDB88320 ^ (value >>> 1) : value >>> 1;
      }
      table[index] = value >>> 0;
    }
    return table;
  })();

  function xmlEscape(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&apos;");
  }

  function crc32(bytes) {
    let crc = 0xFFFFFFFF;
    for (let index = 0; index < bytes.length; index += 1) {
      crc = crcTable[(crc ^ bytes[index]) & 0xFF] ^ (crc >>> 8);
    }
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }

  function concatBytes(parts) {
    const total = parts.reduce((sum, part) => sum + part.length, 0);
    const output = new Uint8Array(total);
    let offset = 0;
    parts.forEach((part) => {
      output.set(part, offset);
      offset += part.length;
    });
    return output;
  }

  function dosDateTime(date = new Date()) {
    const year = Math.max(1980, date.getFullYear());
    const time = (date.getHours() << 11) | (date.getMinutes() << 5) | Math.floor(date.getSeconds() / 2);
    const day = (year - 1980) << 9 | (date.getMonth() + 1) << 5 | date.getDate();
    return { time, date: day };
  }

  function createZip(entries) {
    const localParts = [];
    const centralParts = [];
    let localOffset = 0;
    const { time, date } = dosDateTime();

    entries.forEach((entry) => {
      const nameBytes = encoder.encode(entry.path);
      const data = typeof entry.content === "string" ? encoder.encode(entry.content) : entry.content;
      const crc = crc32(data);

      const localHeader = new Uint8Array(30);
      const localView = new DataView(localHeader.buffer);
      localView.setUint32(0, 0x04034B50, true);
      localView.setUint16(4, 20, true);
      localView.setUint16(6, 0x0800, true);
      localView.setUint16(8, 0, true);
      localView.setUint16(10, time, true);
      localView.setUint16(12, date, true);
      localView.setUint32(14, crc, true);
      localView.setUint32(18, data.length, true);
      localView.setUint32(22, data.length, true);
      localView.setUint16(26, nameBytes.length, true);
      localView.setUint16(28, 0, true);

      const centralHeader = new Uint8Array(46);
      const centralView = new DataView(centralHeader.buffer);
      centralView.setUint32(0, 0x02014B50, true);
      centralView.setUint16(4, 20, true);
      centralView.setUint16(6, 20, true);
      centralView.setUint16(8, 0x0800, true);
      centralView.setUint16(10, 0, true);
      centralView.setUint16(12, time, true);
      centralView.setUint16(14, date, true);
      centralView.setUint32(16, crc, true);
      centralView.setUint32(20, data.length, true);
      centralView.setUint32(24, data.length, true);
      centralView.setUint16(28, nameBytes.length, true);
      centralView.setUint16(30, 0, true);
      centralView.setUint16(32, 0, true);
      centralView.setUint16(34, 0, true);
      centralView.setUint16(36, 0, true);
      centralView.setUint32(38, 0, true);
      centralView.setUint32(42, localOffset, true);

      localParts.push(localHeader, nameBytes, data);
      centralParts.push(centralHeader, nameBytes);
      localOffset += localHeader.length + nameBytes.length + data.length;
    });

    const central = concatBytes(centralParts);
    const endRecord = new Uint8Array(22);
    const endView = new DataView(endRecord.buffer);
    endView.setUint32(0, 0x06054B50, true);
    endView.setUint16(4, 0, true);
    endView.setUint16(6, 0, true);
    endView.setUint16(8, entries.length, true);
    endView.setUint16(10, entries.length, true);
    endView.setUint32(12, central.length, true);
    endView.setUint32(16, localOffset, true);
    endView.setUint16(20, 0, true);

    return concatBytes([...localParts, central, endRecord]);
  }

  function downloadBlob(blob, filename) {
    const href = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = href;
    anchor.download = filename;
    anchor.style.display = "none";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(href), 30000);
  }

  function safeFilename(value) {
    return String(value).replace(/[\\/:*?"<>|]/g, "_").replace(/\s+/g, "_");
  }

  function coreProperties(title) {
    const now = new Date().toISOString();
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
      <cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties"
        xmlns:dc="http://purl.org/dc/elements/1.1/"
        xmlns:dcterms="http://purl.org/dc/terms/"
        xmlns:dcmitype="http://purl.org/dc/dcmitype/"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
        <dc:title>${xmlEscape(title)}</dc:title>
        <dc:creator>北京名城体检 MVP</dc:creator>
        <cp:lastModifiedBy>北京名城体检 MVP</cp:lastModifiedBy>
        <dcterms:created xsi:type="dcterms:W3CDTF">${now}</dcterms:created>
        <dcterms:modified xsi:type="dcterms:W3CDTF">${now}</dcterms:modified>
      </cp:coreProperties>`;
  }

  function packageRels(officeDocumentPath) {
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
      <Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
        <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="${officeDocumentPath}"/>
        <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>
        <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>
      </Relationships>`;
  }

  function pptAppProperties(count) {
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
      <Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties"
        xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes">
        <Application>Microsoft Office PowerPoint</Application>
        <PresentationFormat>宽屏</PresentationFormat>
        <Slides>${count}</Slides>
        <Notes>0</Notes>
        <HiddenSlides>0</HiddenSlides>
        <MMClips>0</MMClips>
        <ScaleCrop>false</ScaleCrop>
        <Company>北京名城体检</Company>
        <LinksUpToDate>false</LinksUpToDate>
        <SharedDoc>false</SharedDoc>
        <HyperlinksChanged>false</HyperlinksChanged>
        <AppVersion>16.0000</AppVersion>
      </Properties>`;
  }

  function wordAppProperties() {
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
      <Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties"
        xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes">
        <Application>Microsoft Office Word</Application>
        <DocSecurity>0</DocSecurity>
        <ScaleCrop>false</ScaleCrop>
        <Company>北京名城体检</Company>
        <LinksUpToDate>false</LinksUpToDate>
        <SharedDoc>false</SharedDoc>
        <HyperlinksChanged>false</HyperlinksChanged>
        <AppVersion>16.0000</AppVersion>
      </Properties>`;
  }

  function pptTheme() {
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
      <a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Beijing Heritage">
        <a:themeElements>
          <a:clrScheme name="Beijing Heritage">
            <a:dk1><a:sysClr val="windowText" lastClr="1D2522"/></a:dk1>
            <a:lt1><a:sysClr val="window" lastClr="FAF8F2"/></a:lt1>
            <a:dk2><a:srgbClr val="243F37"/></a:dk2>
            <a:lt2><a:srgbClr val="F1EDE4"/></a:lt2>
            <a:accent1><a:srgbClr val="A92225"/></a:accent1>
            <a:accent2><a:srgbClr val="244F45"/></a:accent2>
            <a:accent3><a:srgbClr val="B58A4B"/></a:accent3>
            <a:accent4><a:srgbClr val="7F171A"/></a:accent4>
            <a:accent5><a:srgbClr val="C8D8D1"/></a:accent5>
            <a:accent6><a:srgbClr val="E8D6B8"/></a:accent6>
            <a:hlink><a:srgbClr val="0563C1"/></a:hlink>
            <a:folHlink><a:srgbClr val="954F72"/></a:folHlink>
          </a:clrScheme>
          <a:fontScheme name="Beijing Heritage">
            <a:majorFont>
              <a:latin typeface="Aptos Display"/>
              <a:ea typeface="Microsoft YaHei"/>
              <a:cs typeface=""/>
            </a:majorFont>
            <a:minorFont>
              <a:latin typeface="Aptos"/>
              <a:ea typeface="Microsoft YaHei"/>
              <a:cs typeface=""/>
            </a:minorFont>
          </a:fontScheme>
          <a:fmtScheme name="Beijing Heritage">
            <a:fillStyleLst>
              <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
              <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
              <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
            </a:fillStyleLst>
            <a:lnStyleLst>
              <a:ln w="6350" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln>
              <a:ln w="12700" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln>
              <a:ln w="19050" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln>
            </a:lnStyleLst>
            <a:effectStyleLst>
              <a:effectStyle><a:effectLst/></a:effectStyle>
              <a:effectStyle><a:effectLst/></a:effectStyle>
              <a:effectStyle><a:effectLst/></a:effectStyle>
            </a:effectStyleLst>
            <a:bgFillStyleLst>
              <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
              <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
              <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
            </a:bgFillStyleLst>
          </a:fmtScheme>
        </a:themeElements>
        <a:objectDefaults/>
        <a:extraClrSchemeLst/>
      </a:theme>`;
  }

  function groupShapeTree(content = "") {
    return `<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
      ${content}`;
  }

  function pptMaster() {
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
      <p:sldMaster xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
        xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
        xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
        <p:cSld name="Beijing Heritage Master"><p:spTree>${groupShapeTree()}</p:spTree></p:cSld>
        <p:clrMap accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6"
          bg1="lt1" bg2="lt2" folHlink="folHlink" hlink="hlink" tx1="dk1" tx2="dk2"/>
        <p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst>
        <p:txStyles>
          <p:titleStyle><a:lvl1pPr><a:defRPr sz="3200" b="0"><a:latin typeface="Aptos Display"/><a:ea typeface="Microsoft YaHei"/></a:defRPr></a:lvl1pPr></p:titleStyle>
          <p:bodyStyle><a:lvl1pPr><a:defRPr sz="1800"><a:latin typeface="Aptos"/><a:ea typeface="Microsoft YaHei"/></a:defRPr></a:lvl1pPr></p:bodyStyle>
          <p:otherStyle><a:lvl1pPr><a:defRPr sz="1800"><a:latin typeface="Aptos"/><a:ea typeface="Microsoft YaHei"/></a:defRPr></a:lvl1pPr></p:otherStyle>
        </p:txStyles>
      </p:sldMaster>`;
  }

  function pptLayout() {
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
      <p:sldLayout xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
        xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
        xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"
        type="blank" preserve="1">
        <p:cSld name="Blank"><p:spTree>${groupShapeTree()}</p:spTree></p:cSld>
        <p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>
      </p:sldLayout>`;
  }

  function textRun(line) {
    const size = Number(line.size || 18) * 100;
    const bold = line.bold ? "1" : "0";
    const color = String(line.color || "1D2522").replace("#", "");
    const align = line.align || "l";
    const spaceBefore = line.spaceBefore ? `<a:spcBef><a:spcPts val="${Number(line.spaceBefore) * 100}"/></a:spcBef>` : "";
    return `<a:p><a:pPr algn="${align}">${spaceBefore}</a:pPr><a:r><a:rPr lang="zh-CN" sz="${size}" b="${bold}" dirty="0">
      <a:solidFill><a:srgbClr val="${color}"/></a:solidFill>
      <a:latin typeface="Aptos"/><a:ea typeface="Microsoft YaHei"/><a:cs typeface="Microsoft YaHei"/>
    </a:rPr><a:t>${xmlEscape(line.text)}</a:t></a:r></a:p>`;
  }

  function pptShape(options, id) {
    const x = Math.round((options.x || 0) * EMU);
    const y = Math.round((options.y || 0) * EMU);
    const w = Math.round((options.w || 1) * EMU);
    const h = Math.round((options.h || 1) * EMU);
    const fill = options.fill
      ? `<a:solidFill><a:srgbClr val="${options.fill.replace("#", "")}"/></a:solidFill>`
      : "<a:noFill/>";
    const line = options.line
      ? `<a:ln w="12700"><a:solidFill><a:srgbClr val="${options.line.replace("#", "")}"/></a:solidFill></a:ln>`
      : "<a:ln><a:noFill/></a:ln>";
    const lines = (options.lines || [{ text: options.text || "", size: 18, color: options.color }])
      .map(textRun)
      .join("");
    const anchor = options.anchor || "t";
    const padding = Math.round((options.padding ?? 0.12) * EMU);

    return `<p:sp>
      <p:nvSpPr><p:cNvPr id="${id}" name="${xmlEscape(options.name || `Shape ${id}`)}"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr>
      <p:spPr><a:xfrm><a:off x="${x}" y="${y}"/><a:ext cx="${w}" cy="${h}"/></a:xfrm>
        <a:prstGeom prst="${options.rounded ? "roundRect" : "rect"}"><a:avLst/></a:prstGeom>
        ${fill}${line}
      </p:spPr>
      <p:txBody><a:bodyPr wrap="square" anchor="${anchor}" lIns="${padding}" rIns="${padding}" tIns="${padding}" bIns="${padding}"/>
        <a:lstStyle/>${lines}
      </p:txBody>
    </p:sp>`;
  }

  function pptSlide(title, shapes, background = "FAF8F2") {
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
      <p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
        xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
        xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
        <p:cSld>
          <p:bg><p:bgPr><a:solidFill><a:srgbClr val="${background}"/></a:solidFill><a:effectLst/></p:bgPr></p:bg>
          <p:spTree>${groupShapeTree(shapes.join(""))}</p:spTree>
        </p:cSld>
        <p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>
      </p:sld>`;
  }

  function titleShape(title, kicker = "") {
    const lines = [];
    if (kicker) lines.push({ text: kicker, size: 9, bold: true, color: "A92225" });
    lines.push({ text: title, size: 28, color: "1D2522", spaceBefore: 8 });
    return pptShape({ x: 0.8, y: 0.55, w: 11.7, h: 0.95, lines }, 2);
  }

  function metricCards(metrics, startId = 10) {
    return metrics.map((metric, index) => pptShape({
      x: 0.8 + index * 3.02,
      y: 2.1,
      w: 2.72,
      h: 1.72,
      fill: index === 0 ? "A92225" : "F1EDE4",
      color: index === 0 ? "FFF8EB" : "1D2522",
      rounded: true,
      lines: [
        { text: metric.label, size: 10, color: index === 0 ? "F3D7BD" : "6E7872" },
        { text: String(metric.value), size: 28, bold: true, color: index === 0 ? "FFF8EB" : "1D2522", spaceBefore: 12 },
        { text: metric.unit, size: 9, color: index === 0 ? "F3D7BD" : "6E7872" }
      ]
    }, startId + index)).join("");
  }

  function buildPptx(model) {
    const slides = [];
    const cover = pptSlide("cover", [
      pptShape({ x: 0.7, y: 0.62, w: 5.7, h: 0.45, lines: [{ text: "BEIJING HERITAGE REVIEW · MVP", size: 9, bold: true, color: "F2CDA5" }] }, 2),
      pptShape({ x: 0.7, y: 1.65, w: 10.9, h: 2.55, lines: [
        { text: "北京名城体检", size: 42, bold: true, color: "FFF8EB" },
        { text: model.coverSubtitle || "阶段工作成效汇报", size: 34, color: "FFF8EB", spaceBefore: 2 }
      ] }, 3),
      pptShape({ x: 0.72, y: 5.55, w: 6.8, h: 0.72, lines: [
        { text: model.periodLabel, size: 14, color: "F2CDA5" },
        { text: "自动生成 · 数据截至当前筛选时段", size: 9, color: "F1D5CC" }
      ] }, 4),
      pptShape({ x: 9.5, y: 5.65, w: 2.9, h: 0.48, lines: [{ text: "北京名城体检 MVP 1.0", size: 9, align: "r", color: "F2CDA5" }] }, 5)
    ], "A92225");
    slides.push(cover);

    slides.push(pptSlide("summary", [
      titleShape("数据摘要", "OFFICIAL DATA SNAPSHOT"),
      pptShape({ x: 0.8, y: 1.9, w: 11.72, h: 1.65, fill: "243F37", rounded: true, lines: [
        { text: model.summary, size: 18, color: "FFF8EB" }
      ] }, 3),
      pptShape({ x: 0.8, y: 3.9, w: 5.55, h: 1.65, fill: "F1EDE4", rounded: true, lines: [
        { text: "核心判断", size: 10, bold: true, color: "A92225" },
        { text: model.insight, size: 16, color: "1D2522", spaceBefore: 10 }
      ] }, 4),
      pptShape({ x: 6.65, y: 3.9, w: 5.87, h: 1.65, fill: "F1EDE4", rounded: true, lines: [
        { text: "报告口径", size: 10, bold: true, color: "A92225" },
        { text: "数据、案例与资料来源使用同一时间快照；指标引用自北京市官方年度公开资料。", size: 14, color: "34403B", spaceBefore: 10 }
      ] }, 5)
    ]));

    slides.push(pptSlide("metrics", [
      titleShape(model.metricTitle || "核心指标", "KEY INDICATORS"),
      metricCards(model.metrics),
      pptShape({ x: 0.8, y: 4.45, w: 11.72, h: 1.25, lines: [
        { text: `${model.periodLabel} · ${model.dataStatus}`, size: 11, bold: true, color: "A92225" },
        { text: model.metricNote || "指标值按当前时段汇总；自定义时段按所选月份折算。", size: 13, color: "6E7872", spaceBefore: 8 }
      ] }, 20)
    ]));

    if (model.scene === "cases") {
      const themeCounts = Object.entries(model.cases.reduce((counts, item) => {
        counts[item.theme] = (counts[item.theme] || 0) + 1;
        return counts;
      }, {}));
      const themeBars = themeCounts.map(([theme, count], index) => pptShape({
        x: 2.15,
        y: 2.05 + index * 0.72,
        w: Math.max(0.35, 4.9 * (count / Math.max(1, ...themeCounts.map(([, value]) => value)))),
        h: 0.24,
        fill: index % 2 === 0 ? "A92225" : "244F45",
        rounded: true,
        lines: [{ text: String(count), size: 9, color: "FFF8EB", align: "r" }]
      }, 30 + index)).join("");
      const themeLabels = themeCounts.map(([theme], index) => pptShape({
        x: 0.82,
        y: 1.9 + index * 0.72,
        w: 1.18,
        h: 0.38,
        lines: [{ text: theme, size: 9, color: "34403B" }]
      }, 50 + index)).join("");
      slides.push(pptSlide("case-distribution", [
        titleShape("案例资料分布", "CASE PROFILE"),
        themeLabels,
        themeBars,
        pptShape({ x: 8.35, y: 1.9, w: 4.12, h: 3.65, fill: "243F45", rounded: true, lines: [
          { text: "资料说明", size: 10, bold: true, color: "D9C18F" },
          { text: `${model.cases.length} 个案例`, size: 30, bold: true, color: "FFF8EB", spaceBefore: 25 },
          { text: "官方案例补充存量名录无法呈现的实施过程、开放利用与公众体验。", size: 13, color: "E0EBE7", spaceBefore: 15 }
        ] }, 70)
      ]));
    } else {
      const availableSnapshotRows = model.snapshotRows.filter((row) => Number.isFinite(row.value));
      const maxValue = Math.max(1, ...availableSnapshotRows.map((row) => row.value));
      const projectBars = availableSnapshotRows.map((row, index) => pptShape({
        x: 2.35,
        y: 2 + index * 0.62,
        w: Math.max(0.12, 5.1 * Math.sqrt(row.value / maxValue)),
        h: 0.24,
        fill: index % 2 === 0 ? "A92225" : "244F45",
        rounded: true,
        lines: [{ text: `${row.value} ${row.unit}`, size: 9, color: "FFF8EB", align: "r" }]
      }, 30 + index)).join("");
      const trendLabels = availableSnapshotRows.map((row, index) => pptShape({
        x: 0.82,
        y: 1.94 + index * 0.62,
        w: 1.38,
        h: 0.4,
        lines: [{ text: row.label, size: 9, color: "34403B" }]
      }, 50 + index)).join("");
      slides.push(pptSlide("trend", [
        titleShape("保护对象存量结构", "HERITAGE INVENTORY"),
        trendLabels,
        projectBars,
        pptShape({ x: 0.82, y: 5.25, w: 7, h: 0.42, lines: [{ text: "条形使用平方根比例；不同对象单位不同，不能相加。", size: 8, color: "6E7872" }] }, 69),
        pptShape({ x: 8.35, y: 1.9, w: 4.12, h: 3.65, fill: "243F45", rounded: true, lines: [
          { text: "名录变化", size: 10, bold: true, color: "D9C18F" },
          { text: model.growthLabel, size: 34, bold: true, color: "FFF8EB", spaceBefore: 25 },
          { text: model.growthDescription, size: 13, color: "E0EBE7", spaceBefore: 15 }
        ] }, 70)
      ]));
    }

    const themeShapes = model.themes.map((theme, index) => pptShape({
      x: 0.8 + (index % 2) * 5.95,
      y: 1.65 + Math.floor(index / 2) * 0.83,
      w: 5.72,
      h: 0.64,
      fill: index % 2 === 0 ? "F1EDE4" : "FAF8F2",
      rounded: true,
      lines: [{ text: theme.name, size: 11, bold: index === 0, color: "1D2522" },
        { text: `${theme.value} ${theme.unit}`, size: 8, color: "6E7872" }]
    }, 80 + index)).join("");
    slides.push(pptSlide("themes", [titleShape("11 类法定保护对象", "PROTECTED HERITAGE"), themeShapes]));

    const caseShapes = model.cases.slice(0, 3).map((item, index) => pptShape({
      x: 0.8 + index * 3.98,
      y: 1.9,
      w: 3.68,
      h: 3.72,
      fill: index === 0 ? "A92225" : "F1EDE4",
      rounded: true,
      lines: [
        { text: `${item.year} / ${item.theme}`, size: 9, bold: true, color: index === 0 ? "F2CDA5" : "A92225" },
        { text: item.title, size: 16, bold: true, color: index === 0 ? "FFF8EB" : "1D2522", spaceBefore: 30 },
        { text: item.result, size: 12, color: index === 0 ? "F3D7BD" : "34403B", spaceBefore: 22 }
      ]
    }, 100 + index)).join("");
    slides.push(pptSlide("cases", [titleShape("官方发布的名城案例", "CITY STORIES"), caseShapes]));

    slides.push(pptSlide("outlook", [
      titleShape("下一步工作重点", "OUTLOOK"),
      ...[
        "统一指标定义、时间口径与数据来源，形成可复核的年度体检底表。",
        "建立项目、指标、案例、图片和来源之间的关联，支持按时段自动抽取。",
        "完善报告模板和审核流程，确保对外材料口径一致、过程留痕。",
        "后续接入空间数据，逐步开展区域对比与专题分析。"
      ].map((text, index) => pptShape({
        x: 0.8,
        y: 1.85 + index * 1.05,
        w: 11.72,
        h: 0.78,
        fill: index === 0 ? "243F45" : "F1EDE4",
        rounded: true,
        lines: [
          { text: `0${index + 1}`, size: 9, bold: true, color: index === 0 ? "D9C18F" : "A92225" },
          { text, size: 14, color: index === 0 ? "FFF8EB" : "1D2522" }
        ]
      }, 110 + index))
    ], "243F45"));

    slides.push(pptSlide("sources", [
      titleShape("资料来源与说明", "SOURCES & NOTES"),
      pptShape({ x: 0.8, y: 1.9, w: 11.72, h: 3.55, lines: model.sources.map((source, index) => ({
        text: `${index + 1}. ${source}`,
        size: 12,
        color: "34403B",
        spaceBefore: index === 0 ? 0 : 10
      })) }, 120),
      pptShape({ x: 0.8, y: 5.8, w: 11.72, h: 0.42, lines: [{ text: `生成时间：${model.generatedAt} · MVP 自动生成`, size: 9, color: "6E7872" }] }, 121)
    ]));

    const slideFiles = slides.map((xml, index) => ({
      path: `ppt/slides/slide${index + 1}.xml`,
      content: xml
    }));
    const slideRels = slides.map((_, index) => ({
      path: `ppt/slides/_rels/slide${index + 1}.xml.rels`,
      content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
        <Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
          <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>
        </Relationships>`
    }));
    const slideEntries = slides.map((_, index) => `<p:sldId id="${256 + index}" r:id="rId${index + 2}"/>`).join("");
    const presentationRels = slides.map((_, index) => `<Relationship Id="rId${index + 2}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide${index + 1}.xml"/>`).join("");

    const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
      <Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
        <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
        <Default Extension="xml" ContentType="application/xml"/>
        <Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>
        <Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/>
        <Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>
        <Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>
        ${slides.map((_, index) => `<Override PartName="/ppt/slides/slide${index + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>`).join("")}
        <Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>
        <Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>
      </Types>`;

    const presentation = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
      <p:presentation xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
        xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
        xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
        <p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst>
        <p:sldIdLst>${slideEntries}</p:sldIdLst>
        <p:sldSz cx="${SLIDE_WIDTH}" cy="${SLIDE_HEIGHT}" type="screen16x9"/>
        <p:notesSz cx="6858000" cy="9144000"/>
        <p:defaultTextStyle><a:lvl1pPr><a:defRPr sz="1800"><a:latin typeface="Aptos"/><a:ea typeface="Microsoft YaHei"/></a:defRPr></a:lvl1pPr></p:defaultTextStyle>
      </p:presentation>`;

    const entries = [
      { path: "[Content_Types].xml", content: contentTypes },
      { path: "_rels/.rels", content: packageRels("ppt/presentation.xml") },
      { path: "docProps/core.xml", content: coreProperties(model.documentTitle) },
      { path: "docProps/app.xml", content: pptAppProperties(slides.length) },
      { path: "ppt/presentation.xml", content: presentation },
      {
        path: "ppt/_rels/presentation.xml.rels",
        content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
          <Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
            <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="slideMasters/slideMaster1.xml"/>
            ${presentationRels}
          </Relationships>`
      },
      { path: "ppt/slideMasters/slideMaster1.xml", content: pptMaster() },
      {
        path: "ppt/slideMasters/_rels/slideMaster1.xml.rels",
        content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
          <Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
            <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>
            <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="../theme/theme1.xml"/>
          </Relationships>`
      },
      { path: "ppt/slideLayouts/slideLayout1.xml", content: pptLayout() },
      {
        path: "ppt/slideLayouts/_rels/slideLayout1.xml.rels",
        content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
          <Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
            <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="../slideMasters/slideMaster1.xml"/>
          </Relationships>`
      },
      { path: "ppt/theme/theme1.xml", content: pptTheme() },
      ...slideFiles,
      ...slideRels
    ];

    return new Blob([createZip(entries)], {
      type: "application/vnd.openxmlformats-officedocument.presentationml.presentation"
    });
  }

  function wordParagraph(text, style = "", options = {}) {
    const styleXml = style ? `<w:pStyle w:val="${style}"/>` : "";
    const align = options.align ? `<w:jc w:val="${options.align}"/>` : "";
    const keepNext = options.keepNext ? "<w:keepNext/>" : "";
    const shading = options.shading
      ? `<w:shd w:val="clear" w:color="auto" w:fill="${options.shading}"/>`
      : "";
    return `<w:p><w:pPr>${styleXml}${align}${keepNext}${shading}</w:pPr><w:r><w:rPr>
      <w:rFonts w:ascii="Aptos" w:hAnsi="Aptos" w:eastAsia="Microsoft YaHei"/>
      ${options.bold ? "<w:b/>" : ""}${options.color ? `<w:color w:val="${options.color}"/>` : ""}
      ${options.size ? `<w:sz w:val="${options.size * 2}"/>` : ""}
    </w:rPr><w:t xml:space="preserve">${xmlEscape(text)}</w:t></w:r></w:p>`;
  }

  function wordTable(rows) {
    const cell = (text, header = false) => `<w:tc><w:tcPr><w:tcW w:w="0" w:type="auto"/>${header ? '<w:shd w:val="clear" w:color="auto" w:fill="F1EDE4"/>' : ""}</w:tcPr>
      <w:p><w:pPr><w:spacing w:after="80"/></w:pPr><w:r><w:rPr><w:rFonts w:eastAsia="Microsoft YaHei"/>${header ? "<w:b/>" : ""}</w:rPr><w:t>${xmlEscape(text)}</w:t></w:r></w:p></w:tc>`;
    return `<w:tbl><w:tblPr><w:tblW w:w="0" w:type="auto"/><w:tblBorders>
        <w:top w:val="single" w:sz="4" w:color="D8D1C3"/>
        <w:left w:val="single" w:sz="4" w:color="D8D1C3"/>
        <w:bottom w:val="single" w:sz="4" w:color="D8D1C3"/>
        <w:right w:val="single" w:sz="4" w:color="D8D1C3"/>
        <w:insideH w:val="single" w:sz="4" w:color="D8D1C3"/>
        <w:insideV w:val="single" w:sz="4" w:color="D8D1C3"/>
      </w:tblBorders></w:tblPr>${rows.map((row, rowIndex) => `<w:tr>${row.map((value) => cell(value, rowIndex === 0)).join("")}</w:tr>`).join("")}</w:tbl>`;
  }

  function buildDocx(model) {
    const sectionBreak = '<w:p><w:r><w:br w:type="page"/></w:r></w:p>';
    const casesXml = model.cases.slice(0, 5).map((item, index) =>
      wordParagraph(`${index + 1}. ${item.title}`, "Heading2") +
      wordParagraph(`${item.year} / ${item.theme} / ${item.location}`, "Caption") +
      wordParagraph(item.summary, "Normal") +
      wordParagraph(`阶段成效：${item.result}`, "Normal", { bold: true })
    ).join("");
    const themeCountRows = Object.entries(model.cases.reduce((counts, item) => {
      counts[item.theme] = (counts[item.theme] || 0) + 1;
      return counts;
    }, {}));
    const analysisXml = model.scene === "cases"
      ? `
        ${wordParagraph("二、官方案例综述", "Heading1")}
        ${wordParagraph(`统计时段：${model.periodLabel}。${model.metricNote || ""}`, "Normal")}
        ${wordParagraph("报告选用北京市官方年度发布中的真实项目，通过实施方式、开放利用和公众体验记录名城保护进展。", "Normal")}
        ${wordTable([
          ["案例主题", "案例数量（个）"],
          ...themeCountRows.map(([theme, count]) => [theme, String(count)])
        ])}
      `
      : `
        ${wordParagraph("二、保护对象家底", "Heading1")}
        ${wordParagraph(`统计时段：${model.periodLabel}。${model.metricNote || ""}`, "Normal")}
        ${wordParagraph(model.trendDescription, "Normal")}
        ${wordTable([
          ["保护对象", "数量", "单位"],
          ...model.snapshotRows.map((row) => [
            row.label,
            row.display || (Number.isFinite(row.value) ? new Intl.NumberFormat("zh-CN").format(row.value) : "—"),
            row.unit
          ])
        ])}
      `;

    const documentBody = `
      ${wordParagraph("北京名城体检", "Title", { color: "A92225" })}
      ${wordParagraph(model.coverSubtitle || "阶段工作成效报告", "Subtitle")}
      ${wordParagraph(model.periodLabel, "Caption")}
      ${wordParagraph("自动生成 MVP 报告 · 数据来源见文末官方公开资料", "Caption")}
      ${sectionBreak}
      ${wordParagraph("一、核心摘要", "Heading1")}
      ${wordParagraph(model.summary, "Normal")}
      ${wordParagraph(model.insight, "Normal", { bold: true, color: "A92225" })}
      ${wordTable([
        ["指标", "数值", "单位"],
        ...model.metrics.map((metric) => [metric.label, metric.value, metric.unit])
      ])}
      ${sectionBreak}
      ${analysisXml}
      ${sectionBreak}
      ${wordParagraph("三、分主题成效", "Heading1")}
      ${model.themes.map((theme, index) =>
        wordParagraph(`${index + 1}. ${theme.name}`, "Heading2") +
        wordParagraph(theme.description, "Normal") +
        wordParagraph(`本时段记录：${theme.value} ${theme.unit}`, "Normal", { bold: true })
      ).join("")}
      ${sectionBreak}
      ${wordParagraph("四、典型案例", "Heading1")}
      ${casesXml || wordParagraph("当前时段暂无可引用案例。", "Normal")}
      ${sectionBreak}
      ${wordParagraph("五、结语与工作展望", "Heading1")}
      ${wordParagraph("下一阶段应进一步统一指标定义、统计频率和数据来源，建立项目、指标、案例与图片之间的稳定关联，使时段选择和成果生成使用同一份经审核的数据快照。", "Normal")}
      ${wordParagraph("在数据基础完善后，可持续拓展区域对比、专题分析和空间可视化能力。", "Normal")}
      ${sectionBreak}
      ${wordParagraph("资料来源与说明", "Heading1")}
      ${model.sources.map((source) => wordParagraph(`• ${source}`, "Normal")).join("")}
      ${wordParagraph(`生成时间：${model.generatedAt}`, "Caption")}
      <w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="720" w:footer="720" w:gutter="0"/></w:sectPr>`;

    const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
      <w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"
        xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
        <w:body>${documentBody}</w:body>
      </w:document>`;

    const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
      <w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
        <w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Aptos" w:hAnsi="Aptos" w:eastAsia="Microsoft YaHei"/><w:sz w:val="22"/></w:rPr></w:rPrDefault>
          <w:pPrDefault><w:pPr><w:spacing w:after="160" w:line="360" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>
        <w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>
        <w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:spacing w:before="1200" w:after="280"/></w:pPr><w:rPr><w:b/><w:sz w:val="56"/><w:color w:val="A92225"/></w:rPr></w:style>
        <w:style w:type="paragraph" w:styleId="Subtitle"><w:name w:val="Subtitle"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:rPr><w:sz w:val="34"/><w:color w:val="34403B"/></w:rPr></w:style>
        <w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="320" w:after="180"/><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:b/><w:sz w:val="32"/><w:color w:val="1D2522"/></w:rPr></w:style>
        <w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="220" w:after="100"/><w:outlineLvl w:val="1"/></w:pPr><w:rPr><w:b/><w:sz w:val="26"/></w:rPr></w:style>
        <w:style w:type="paragraph" w:styleId="Caption"><w:name w:val="Caption"/><w:basedOn w:val="Normal"/><w:qFormat/><w:rPr><w:sz w:val="18"/><w:color w:val="6E7872"/></w:rPr></w:style>
      </w:styles>`;

    const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
      <Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
        <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
        <Default Extension="xml" ContentType="application/xml"/>
        <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
        <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
        <Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>
        <Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>
      </Types>`;

    const entries = [
      { path: "[Content_Types].xml", content: contentTypes },
      { path: "_rels/.rels", content: packageRels("word/document.xml") },
      { path: "word/document.xml", content: documentXml },
      {
        path: "word/_rels/document.xml.rels",
        content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
          <Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
            <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
          </Relationships>`
      },
      { path: "word/styles.xml", content: stylesXml },
      { path: "docProps/core.xml", content: coreProperties(model.documentTitle) },
      { path: "docProps/app.xml", content: wordAppProperties() }
    ];

    return new Blob([createZip(entries)], {
      type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    });
  }

  window.MVPExport = {
    downloadPptx(model) {
      const filename = `${safeFilename(model.documentTitle)}_${safeFilename(model.periodLabel)}.pptx`;
      downloadBlob(buildPptx(model), filename);
      return filename;
    },
    downloadDocx(model) {
      const filename = `${safeFilename(model.documentTitle)}_${safeFilename(model.periodLabel)}.docx`;
      downloadBlob(buildDocx(model), filename);
      return filename;
    }
  };
})();
