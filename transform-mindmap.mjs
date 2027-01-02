import { readFileSync, writeFileSync } from "fs"
import { slug } from "github-slugger"

const SRC = "C:/Users/frank/Documents/HKDSE-Chemistry-Quick-Revision/00 Mind Map.html"
const DST = "quartz/static/mindmap.html"
const BASE = "https://tianfangyuanyi.github.io/hkdse-chemistry/"

// mirror quartz/util/path.ts sluggify()
const seg = (s) =>
  s
    .replace(/\s/g, "-")
    .replace(/&/g, "-and-")
    .replace(/%/g, "-percent")
    .replace(/\?/g, "")
    .replace(/#/g, "")

function siteUrl(enc) {
  const dec = decodeURIComponent(enc)
  const i = dec.indexOf("#")
  let pathPart = i === -1 ? dec : dec.slice(0, i)
  const anchor = i === -1 ? null : dec.slice(i + 1)
  pathPart = pathPart.replace(/\.md$/i, "")
  let u = BASE + pathPart.split("/").map(seg).join("/") + ".html"
  if (anchor) u += "#" + slug(anchor)
  return u
}

let html = readFileSync(SRC, "utf8")
let n = 0
html = html.replace(/obsidian:\/\/open\?vault=HKDSE-Chemistry-Quick-Revision&file=([^"'\\\s]+)/g, (m, f) => {
  n++
  return siteUrl(f)
})
// title tweak
html = html.replace("<title>HKDSE Chemistry · 脑图</title>", "<title>HKDSE Chemistry · Mind Map</title>")
html = html.replace(/HKDSE Chemistry · Quick Revision/, "HKDSE Chemistry · Mind Map")
// site wording (vault copy keeps the Obsidian wording)
html = html.replaceAll("点击 → 在 Obsidian 打开", "点击 → 打开笔记页面")
html = html.replaceAll("→ 正在打开 Obsidian：", "→ 正在打开页面：")
html = html.replaceAll("→ 在 Obsidian 打开该篇 / 该书标题", "→ 打开对应的笔记页面")
html = html.replaceAll("正在打开 Obsidian", "正在打开页面")
html = html.replaceAll("→ 在 Obsidian 打开该篇 / 该书标题", "→ 打开对应的笔记页面")
html = html.replaceAll("正在打开 Obsidian", "正在打开页面")
writeFileSync(DST, html)
console.log("rewritten links:", n, "size:", html.length)
