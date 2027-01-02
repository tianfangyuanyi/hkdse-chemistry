"""Regenerate the three Obsidian mind-map files from the vault headings.

  - 00 Mind Map.canvas              (Obsidian Canvas: root -> topics -> H2 sections)
  - HKDSE Chemistry Mind Map.xmind  (XMind: topics -> H2 -> H3 -> H4, every node hyperlinked)
  - 00 Mind Map.html                (standalone HTML mind map; replaces the embedded TREE data,
                                     keeps all interactive JS: search / zoom / collapse)

Run:  python rebuild_mindmaps.py
"""
import os, re, json, glob, zipfile, random, urllib.parse

VAULT = r"C:\Users\frank\Documents\HKDSE-Chemistry-Quick-Revision"
VNAME = "HKDSE-Chemistry-Quick-Revision"


def uri(relfile, anchor=None):
    s = urllib.parse.quote(relfile.replace("\\", "/"), safe="")
    if anchor:
        s += "%23" + urllib.parse.quote(anchor, safe="")
    return "obsidian://open?vault=%s&file=%s" % (urllib.parse.quote(VNAME, safe=""), s)


def parse_note(path):
    rel = os.path.relpath(path, VAULT).replace("\\", "/")
    lines = open(path, encoding="utf-8").read().split("\n")
    title, nodes = None, []
    for l in lines:
        m = re.match(r"^(#{1,4})\s+(.*\S)\s*$", l)
        if not m:
            continue
        lvl, txt = len(m.group(1)), m.group(2).strip()
        if lvl == 1:
            title = txt
        else:
            nodes.append((lvl, txt))
    return rel, title, nodes


def build_tree():
    files = sorted(glob.glob(os.path.join(VAULT, "Topics", "*.md"))) + \
            sorted(glob.glob(os.path.join(VAULT, "Toolkit", "*.md")))
    root = {"t": "HKDSE Chemistry · Quick Revision", "h": "", "c": []}
    for f in files:
        rel, title, nodes = parse_note(f)
        tnode = {"t": title, "h": uri(rel), "c": []}
        stack = [(1, tnode)]
        for lvl, txt in nodes:
            nd = {"t": txt, "h": uri(rel, txt), "c": []}
            while stack and stack[-1][0] >= lvl:
                stack.pop()
            stack[-1][1]["c"].append(nd)
            stack.append((lvl, nd))
        root["c"].append(tnode)
    return root


def count(tree):
    return 1 + sum(count(c) for c in tree["c"])


def hid(n):
    return "".join(random.choice("0123456789abcdef") for _ in range(n))


def write_html(root):
    p = os.path.join(VAULT, "00 Mind Map.html")
    s = open(p, encoding="utf-8").read()
    i = s.index("TREE = ")
    j = s.index("};\n", i) + 3
    s = s[:i] + "TREE = " + json.dumps(root, ensure_ascii=False) + ";\n" + s[j:]
    open(p, "w", encoding="utf-8", newline="\n").write(s)
    print("  00 Mind Map.html      -> %d nodes" % count(root))


def write_canvas(root):
    PALETTE = ["1", "2", "3", "5", "6"]
    items = root["c"]
    half = len(items) // 2
    sides = [("left", items[:half]), ("right", items[half:])]
    nodes = [{"id": hid(16), "type": "text",
              "text": "## HKDSE Chemistry\n**Quick Revision · Compulsory Part**\n12 topics · 4 toolkits · click any card → open note at that heading",
              "x": -150, "y": -60, "width": 300, "height": 120, "color": "4"}]
    edges = []
    rootid = nodes[0]["id"]
    for side, group in sides:
        card_x = -640 if side == "left" else 660
        sec_x = -1200 if side == "left" else 1220
        blocks = [(it, it["c"], 90 + 10 + len(it["c"]) * 64 + 36) for it in group]
        cur = -sum(b[2] for b in blocks) // 2
        for it, secs, h in blocks:
            colour = PALETTE[(items.index(it)) % len(PALETTE)]
            cid = hid(16)
            f = urllib.parse.unquote(re.search(r"file=([^&]+)", it["h"]).group(1))
            nodes.append({"id": cid, "type": "file", "file": f,
                          "x": card_x, "y": cur, "width": 260, "height": 90, "color": colour})
            edges.append({"id": hid(16), "fromNode": rootid, "fromSide": side, "fromEnd": "none",
                          "toNode": cid, "toSide": "right" if side == "left" else "left",
                          "toEnd": "none", "color": colour})
            y = cur + 100
            for s_ in secs:
                f2 = urllib.parse.unquote(re.search(r"file=([^&]+)", s_["h"]).group(1))
                filepart, _, anchor = f2.partition("#")
                nodes.append({"id": hid(16), "type": "file", "file": filepart, "subpath": "#" + anchor,
                              "x": sec_x, "y": y, "width": 400, "height": 56, "color": colour})
                edges.append({"id": hid(16), "fromNode": cid, "fromSide": side, "fromEnd": "none",
                              "toNode": nodes[-1]["id"], "toSide": "right" if side == "left" else "left",
                              "toEnd": "none", "color": colour})
                y += 64
            cur += h
    open(os.path.join(VAULT, "00 Mind Map.canvas"), "w", encoding="utf-8", newline="\n").write(
        json.dumps({"nodes": nodes, "edges": edges}, ensure_ascii=False))
    print("  00 Mind Map.canvas    -> %d nodes, %d edges" % (len(nodes), len(edges)))


def write_xmind(root):
    def conv(n):
        d = {"id": hid(24), "class": "topic", "title": n["t"]}
        if n.get("h"):
            d["href"] = n["h"]
        d["children"] = {"attached": [conv(c) for c in n["c"]]}
        return d
    xp = os.path.join(VAULT, "HKDSE Chemistry Mind Map.xmind")
    try:
        old = zipfile.ZipFile(xp)
        man, meta = old.read("manifest.json"), old.read("metadata.json")
        old.close()
    except Exception:
        man = b'{"file-entries": {"content.json": {}, "metadata.json": {}}}'
        meta = json.dumps({"creator": {"name": "rebuild_mindmaps", "version": "1.0"},
                           "activeSheetId": hid(24)}).encode()
    with zipfile.ZipFile(xp, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("manifest.json", man)
        z.writestr("content.json", json.dumps([{
            "id": hid(24), "class": "sheet",
            "title": "HKDSE Chemistry · Mind Map (Compulsory Part)",
            "rootTopic": conv(root)}], ensure_ascii=False))
        z.writestr("metadata.json", meta)
    print("  HKDSE ... Mind Map.xmind -> %d nodes" % count(root))


if __name__ == "__main__":
    random.seed(42)
    root = build_tree()
    print("Regenerating mind maps from %s ..." % VAULT)
    write_html(root)
    write_canvas(root)
    write_xmind(root)
    print("Done.")
