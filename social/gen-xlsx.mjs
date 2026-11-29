// Build a real .xlsx (no deps): maps post # -> image files, caption, hashtags.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { deflateRawSync } from "node:zlib";

const dir = "C:/Users/sncka/OneDrive/Bureaublad/Projecten/carpriceradar/social";

// 1. captions (parse CAPTIONS.md: "## N. Title" then body until ---)
const md = readFileSync(dir + "/CAPTIONS.md", "utf8");
const cap = {};
for (const m of md.matchAll(/^## (\d+)\. (.+?)\n\n([\s\S]*?)\n\n---/gm)) {
  cap[+m[1]] = { title: m[2].trim(), caption: m[3].trim() };
}

// 2. image files per post (folder prefix "NN-")
const files = {};
for (const f of readdirSync(dir + "/posts")) {
  const n = +f.slice(0, 2);
  const pngs = readdirSync(`${dir}/posts/${f}`).filter(x => x.endsWith(".png")).sort();
  files[n] = { folder: f, pngs };
}

// 3. hashtags per post
const TAGS = {
  1: "#carrental #airportcarrental #rentalcar #hiddenfees #traveltips #travelhacks #roadtrip #budgettravel #traveldeals #rentalcartips",
  2: "#carrental #rentalcar #traveltips #traveltools #carhire #smarttravel #travelhacks #roadtrip #airportcarrental #traveltech",
  3: "#carrental #rentalcartips #usatravel #hiddenfees #traveltips #carhire #travelhacks #airportcarrental #roadtrip #budgettravel",
  4: "#carrental #lax #losangeles #laxairport #californiatravel #rentalcar #traveltips #visitcalifornia #airportcarrental #roadtrip",
  5: "#roadtrip #phoenix #grandcanyon #arizona #roadtripusa #carrental #rentalcar #aztravel #traveltips #usatravel",
  6: "#carrental #carhire #rentalcartips #insurancetips #traveltips #travel101 #travelhacks #airportcarrental #roadtrip #budgettravel",
  7: "#iceland #visiticeland #keflavik #ringroad #icelandtravel #carrental #rentalcar #traveltips #roadtrip #rentalcartips",
  8: "#barcelona #spain #barcelonatravel #spaintravel #visitspain #carrental #rentalcar #traveltips #europetravel #roadtrip",
  9: "#carrental #rentalcartips #traveltips #carhire #travelchecklist #travelhacks #airportcarrental #roadtrip #budgettravel #rentalcar",
  10: "#roadtrip #summertravel #desertdriving #carrental #rentalcar #traveltips #travelhacks #roadtripusa #airportcarrental #rentalcartips",
  11: "#carrental #usatravel #rentalcartips #hiddenfees #carhire #traveltips #travelhacks #airportcarrental #roadtrip #budgettravel",
  12: "#carrental #budgettravel #traveldeals #moneysavingtips #traveltips #rentalcartips #travelhacks #carhire #roadtrip #airportcarrental",
  13: "#heathrow #london #uktravel #visitlondon #londontravel #carrental #rentalcar #traveltips #airportcarrental #roadtrip",
  14: "#cancun #mexico #cancuntravel #mexicotravel #visitmexico #carrental #rentalcar #traveltips #rentalcartips #roadtrip",
  15: "#spain #portugal #algarve #iberia #europetravel #carrental #rentalcar #traveltips #spaintravel #roadtrip",
  16: "#faro #algarve #portugal #portugaltravel #visitportugal #carrental #rentalcar #roadtrip #traveltips #europetravel",
  17: "#carrental #traveltips #rentalcartips #carhire #travelmoney #travelhacks #airportcarrental #roadtrip #budgettravel #rentalcar",
  18: "#ireland #dublin #irelandtravel #visitireland #dublinairport #carrental #rentalcar #traveltips #rentalcartips #roadtrip",
  19: "#carrental #airporttravel #rentalcartips #traveltips #carhire #travelhacks #airportcarrental #roadtrip #rentalcar #usatravel",
  20: "#wintertravel #roadtrip #skitrip #iceland #carrental #rentalcar #rentalcartips #traveltips #travelhacks #airportcarrental",
  21: "#carrental #traveltips #rentalcartips #carhire #travelplanning #travelhacks #airportcarrental #roadtrip #budgettravel #rentalcar",
  22: "#phoenix #arizona #desertdriving #roadtripusa #aztravel #carrental #rentalcar #roadtrip #traveltips #usatravel",
  23: "#carrental #rentalcartips #traveltips #carhire #moneysavingtips #travelhacks #airportcarrental #roadtrip #budgettravel #rentalcar",
  24: "#carrental #traveltips #cartravel #roadtrip #traveltech #travelhacks #airportcarrental #rentalcar #rentalcartips #smarttravel",
  25: "#carrental #traveltips #rentalcartips #carhire #travelmoney #travelhacks #airportcarrental #roadtrip #budgettravel #rentalcar",
  26: "#roadtrip #roadtripusa #usatravel #adventuretravel #carrental #rentalcar #traveltips #travelhacks #airportcarrental #rentalcartips",
  27: "#barcelona #spain #spaintravel #visitspain #carrental #rentalcar #traveltips #europetravel #roadtrip #rentalcartips",
  28: "#carrental #usatravel #rentalcartips #hiddenfees #traveltips #carhire #travelhacks #airportcarrental #roadtrip #budgettravel",
  29: "#carrental #traveltips #budgettravel #offseasontravel #traveldeals #rentalcartips #travelhacks #carhire #roadtrip #airportcarrental",
  30: "#airportcarrental #carrental #traveltips #roadtrip #carhire #rentalcar #travelhacks #rentalcartips #usatravel #europetravel",
};

// rows
const header = ["Post #", "Format", "Image file(s)", "Title", "Caption", "Hashtags"];
const rows = [header];
for (let n = 1; n <= 30; n++) {
  const f = files[n], c = cap[n] || {};
  const fmt = f.pngs.length > 1 ? `Carousel (${f.pngs.length})` : "Single";
  const imgs = f.pngs.map(p => `${f.folder}/${p}`).join("\n");
  rows.push([String(n), fmt, imgs, c.title || "", c.caption || "", TAGS[n] || ""]);
}

// ---- minimal xlsx writer ----
const xe = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const colLetter = (i) => { let s = ""; i++; while (i) { s = String.fromCharCode(65 + (i - 1) % 26) + s; i = Math.floor((i - 1) / 26); } return s; };

const sheetRows = rows.map((r, ri) => {
  const cells = r.map((v, ci) => {
    const ref = colLetter(ci) + (ri + 1);
    const style = ri === 0 ? ' s="1"' : ' s="2"';
    const text = xe(v).replace(/\n/g, "&#10;");
    return `<c r="${ref}" t="inlineStr"${style}><is><t xml:space="preserve">${text}</t></is></c>`;
  }).join("");
  return `<row r="${ri + 1}">${cells}</row>`;
}).join("");

const cols = `<cols>` +
  `<col min="1" max="1" width="7" customWidth="1"/>` +
  `<col min="2" max="2" width="13" customWidth="1"/>` +
  `<col min="3" max="3" width="30" customWidth="1"/>` +
  `<col min="4" max="4" width="34" customWidth="1"/>` +
  `<col min="5" max="5" width="70" customWidth="1"/>` +
  `<col min="6" max="6" width="60" customWidth="1"/>` +
  `</cols>`;

const sheetXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>${cols}<sheetData>${sheetRows}</sheetData></worksheet>`;

const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF0C3346"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="3"><xf/><xf fontId="1" fillId="2" applyFont="1" applyFill="1" applyAlignment="1"><alignment vertical="center" horizontal="left" wrapText="1"/></xf><xf applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf></cellXfs></styleSheet>`;

const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="30 posts" sheetId="1" r:id="rId1"/></sheets></workbook>`;

const wbRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`;

const rootRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`;

const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`;

const entries = [
  ["[Content_Types].xml", contentTypes],
  ["_rels/.rels", rootRels],
  ["xl/workbook.xml", workbookXml],
  ["xl/_rels/workbook.xml.rels", wbRels],
  ["xl/styles.xml", stylesXml],
  ["xl/worksheets/sheet1.xml", sheetXml],
];

// CRC32
const crcTable = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = (buf) => { let c = 0xFFFFFFFF; for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };

// ZIP
const local = [], central = [];
let offset = 0;
for (const [nameS, dataS] of entries) {
  const name = Buffer.from(nameS, "utf8");
  const data = Buffer.from(dataS, "utf8");
  const comp = deflateRawSync(data);
  const crc = crc32(data);
  const lh = Buffer.alloc(30);
  lh.writeUInt32LE(0x04034b50, 0); lh.writeUInt16LE(20, 4); lh.writeUInt16LE(0, 6);
  lh.writeUInt16LE(8, 8); lh.writeUInt16LE(0, 10); lh.writeUInt16LE(0, 12);
  lh.writeUInt32LE(crc, 14); lh.writeUInt32LE(comp.length, 18); lh.writeUInt32LE(data.length, 22);
  lh.writeUInt16LE(name.length, 26); lh.writeUInt16LE(0, 28);
  local.push(lh, name, comp);
  const ch = Buffer.alloc(46);
  ch.writeUInt32LE(0x02014b50, 0); ch.writeUInt16LE(20, 4); ch.writeUInt16LE(20, 6); ch.writeUInt16LE(0, 8);
  ch.writeUInt16LE(8, 10); ch.writeUInt16LE(0, 12); ch.writeUInt16LE(0, 14);
  ch.writeUInt32LE(crc, 16); ch.writeUInt32LE(comp.length, 20); ch.writeUInt32LE(data.length, 24);
  ch.writeUInt16LE(name.length, 28); ch.writeUInt32LE(offset, 42);
  central.push(ch, name);
  offset += lh.length + name.length + comp.length;
}
const centralBuf = Buffer.concat(central);
const localBuf = Buffer.concat(local);
const eocd = Buffer.alloc(22);
eocd.writeUInt32LE(0x06054b50, 0); eocd.writeUInt16LE(entries.length, 8); eocd.writeUInt16LE(entries.length, 10);
eocd.writeUInt32LE(centralBuf.length, 12); eocd.writeUInt32LE(localBuf.length, 16);
writeFileSync(dir + "/CarPriceRadar-30-posts.xlsx", Buffer.concat([localBuf, centralBuf, eocd]));
console.log("wrote CarPriceRadar-30-posts.xlsx (" + (rows.length - 1) + " posts)");
