// Regenerate the three Obsidian mind-map files from the vault headings.
//   00 Mind Map.canvas              (Obsidian Canvas: root -> topics -> H2 sections)
//   HKDSE Chemistry Mind Map.xmind  (XMind: topics -> H2 -> H3 -> H4, hyperlinked)
//   00 Mind Map.html                (standalone HTML mind map; TREE data replaced, JS kept)
// Pure Node.js — no dependencies. Run:  node rebuild-mindmaps.mjs
import fs from "fs";
import path from "path";
import zlib from "zlib";
import { randomBytes } from "crypto";

const VAULT = "C:\\Users\\frank\\Documents\\HKDSE-Chemistry-Quick-Revision";
const VNAME = "HKDSE-Chemistry-Quick-Revision";

const listMd = (dir) =>
  fs.readdirSync(dir)
    .filter((f) => f.toLowerCase().endsWith(".md"))
    .map((f) => path.join(dir, f))
    .sort();

const uri = (relfile, anchor) => {
  const s = relfile.replace(/\\/g, "/").split("/").map(encodeURIComponent).join("/");
  let u = "obsidian://open?vault=" + encodeURIComponent(VNAME) + "&file=" + s;
  if (anchor) u += "%23" + encodeURIComponent(anchor);
  return u;
};

function parseNote(file) {
  const rel = path.relative(VAULT, file).replace(/\\/g, "/");
  const lines = fs.readFileSync(file, "utf-8").split("\n");
  let title = null;
  const nodes = [];
  for (const l of lines) {
    const m = /^(#{1,4})\s+(.*\S)\s*$/.exec(l);
    if (!m) continue;
    const lvl = m[1].length, txt = m[2].trim();
    if (lvl === 1) title = txt;
    else nodes.push([lvl, txt]);
  }
  return { rel, title, nodes };
}

function buildTree() {
  const files = [
    ...listMd(path.join(VAULT, "Topics")),
    ...listMd(path.join(VAULT, "Toolkit")),
  ];
  const root = { t: "HKDSE Chemistry · Quick Revision", h: "", c: [] };
  for (const f of files) {
    const { rel, title, nodes } = parseNote(f);
    const tnode = { t: title, h: uri(rel), c: [] };
    const stack = [[1, tnode]];
    for (const [lvl, txt] of nodes) {
      const nd = { t: txt, h: uri(rel, txt), c: [] };
      while (stack.length && stack[stack.length - 1][0] >= lvl) stack.pop();
      stack[stack.length - 1][1].c.push(nd);
      stack.push([lvl, nd]);
    }
    root.c.push(tnode);
  }
  return root;
}

const count = (t) => 1 + t.c.reduce((a, c) => a + count(c), 0);
const hid = () => randomBytes(8).toString("hex");

function writeHtml(root) {
  const p = path.join(VAULT, "00 Mind Map.html");
  let s = fs.readFileSync(p, "utf-8");
  const i = s.indexOf("TREE = ");
  const end = s.indexOf("};\n", i) + 3;
  s = s.slice(0, i) + "TREE = " + JSON.stringify(root) + ";\n" + s.slice(end);
  fs.writeFileSync(p, s, "utf-8");
  console.log("  00 Mind Map.html      -> " + count(root) + " nodes");
}

function writeCanvas(root) {
  const PALETTE = ["1", "2", "3", "5", "6"];
  const items = root.c;
  const half = Math.floor(items.length / 2);
  const sides = [["left", items.slice(0, half)], ["right", items.slice(half)]];
  const nodes = [{
    id: hid(), type: "text",
    text: "## HKDSE Chemistry\n**Quick Revision · Compulsory Part**\n12 topics · 4 toolkits · click any card → open note at that heading",
    x: -150, y: -60, width: 300, height: 120, color: "4",
  }];
  const edges = [];
  const rootid = nodes[0].id;
  for (const [side, group] of sides) {
    const card_x = side === "left" ? -640 : 660;
    const sec_x = side === "left" ? -1200 : 1220;
    const blocks = group.map((it) => [it, it.c, 90 + 10 + it.c.length * 64 + 36]);
    let cur = -blocks.reduce((a, b) => a + b[2], 0) / 2 | 0;
    for (const [it, secs, h] of blocks) {
      const colour = PALETTE[items.indexOf(it) % PALETTE.length];
      const cid = hid();
      const f = decodeURIComponent(/file=([^&]+)/.exec(it.h)[1]);
      nodes.push({ id: cid, type: "file", file: f, x: card_x, y: cur, width: 260, height: 90, color: colour });
      edges.push({ id: hid(), fromNode: rootid, fromSide: side, fromEnd: "none", toNode: cid, toSide: side === "left" ? "right" : "left", toEnd: "none", color: colour });
      let y = cur + 100;
      for (const s_ of secs) {
        const f2 = decodeURIComponent(/file=([^&]+)/.exec(s_.h)[1]);
        const k = f2.indexOf("#");
        const filepart = k === -1 ? f2 : f2.slice(0, k);
        const anchor = k === -1 ? s_.t : f2.slice(k + 1);
        const sid = hid();
        nodes.push({ id: sid, type: "file", file: filepart, subpath: "#" + anchor, x: sec_x, y, width: 400, height: 56, color: colour });
        edges.push({ id: hid(), fromNode: cid, fromSide: side, fromEnd: "none", toNode: sid, toSide: side === "left" ? "right" : "left", toEnd: "none", color: colour });
        y += 64;
      }
      cur += h;
    }
  }
  fs.writeFileSync(path.join(VAULT, "00 Mind Map.canvas"), JSON.stringify({ nodes, edges }), "utf-8");
  console.log("  00 Mind Map.canvas    -> " + nodes.length + " nodes, " + edges.length + " edges");
}

/* ---------- minimal ZIP writer for .xmind (deflate) ---------- */
const crcTable = (() => {
  const t = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c;
  }
  return t;
})();
const crc32 = (buf) => {
  let c = 0 ^ -1;
  for (let i = 0; i < buf.length; i++) c = (c >>> 8) ^ crcTable[(c ^ buf[i]) & 0xff];
  return (c ^ -1) >>> 0;
};

function makeZip(entries) {
  // entries: [{name, data:Buffer}]
  const chunks = [];
  const central = [];
  let offset = 0;
  for (const { name, data } of entries) {
    const nameBuf = Buffer.from(name, "utf-8");
    const crc = crc32(data);
    const comp = zlib.deflateRawSync(data, { level: 9 });
    const local = Buffer.alloc(30);
    local.write("PK\x03\x04", 0, "latin1");
    local.writeUInt16LE(20, 4);           // version needed
    local.writeUInt16LE(0, 6);            // flags
    local.writeUInt16LE(8, 8);            // method = deflate
    local.writeUInt16LE(0, 10);           // mtime
    local.writeUInt16LE(0x21, 12);        // mdate (1980-01-01)
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(comp.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28);
    chunks.push(local, nameBuf, comp);
    const cen = Buffer.alloc(46);
    cen.write("PK\x01\x02", 0, "latin1");
    cen.writeUInt16LE(20, 4); cen.writeUInt16LE(20, 6);
    cen.writeUInt16LE(0, 8); cen.writeUInt16LE(8, 10);
    cen.writeUInt16LE(0, 12); cen.writeUInt16LE(0x21, 14);
    cen.writeUInt32LE(crc, 16);
    cen.writeUInt32LE(comp.length, 20);
    cen.writeUInt32LE(data.length, 24);
    cen.writeUInt16LE(nameBuf.length, 28);
    cen.writeUInt16LE(0, 30); cen.writeUInt16LE(0, 32);
    cen.writeUInt16LE(0, 34); cen.writeUInt16LE(0, 36);
    cen.writeUInt32LE(0, 38);
    cen.writeUInt32LE(offset, 42);
    central.push(Buffer.concat([cen, nameBuf]));
    offset += 30 + nameBuf.length + comp.length;
  }
  const cenBuf = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.write("PK\x05\x06", 0, "latin1");
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(cenBuf.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...chunks, cenBuf, end]);
}

function writeXmind(root) {
  const conv = (n) => ({
    id: hid(), class: "topic", title: n.t,
    ...(n.h ? { href: n.h } : {}),
    children: { attached: n.c.map(conv) },
  });
  const sheet = {
    id: hid(), class: "sheet",
    title: "HKDSE Chemistry · Mind Map (Compulsory Part)",
    rootTopic: conv(root),
  };
  const zip = makeZip([
    { name: "manifest.json", data: Buffer.from(JSON.stringify({ "file-entries": { "content.json": {}, "metadata.json": {} } })) },
    { name: "content.json", data: Buffer.from(JSON.stringify([sheet]), "utf-8") },
    { name: "metadata.json", data: Buffer.from(JSON.stringify({ creator: { name: "rebuild-mindmaps", version: "1.0" }, activeSheetId: sheet.id })) },
  ]);
  fs.writeFileSync(path.join(VAULT, "HKDSE Chemistry Mind Map.xmind"), zip);
  console.log("  HKDSE ... Mind Map.xmind -> " + count(root) + " nodes");
}

const root = buildTree();
console.log("Regenerating mind maps from " + VAULT + " ...");
writeHtml(root);
writeCanvas(root);
writeXmind(root);
console.log("Done.");
