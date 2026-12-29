// story.txt を読み、コード例を検証して index.html を作る。 使い方: node build.mjs [作品のフォルダ]
import { annotate } from "./notes.mjs";
import fs from "node:fs"; import path from "node:path"; import os from "node:os";
import { execFile } from "node:child_process";
const run = (cmd, args, cwd) => new Promise((ok) => execFile(cmd, args, { cwd, encoding: "utf8" }, (err, stdout, stderr) => ok({ stdout, stderr })));
const here = path.resolve(process.argv[2] ?? import.meta.dirname), eps = [];
let me = ""; // 「! 名前」で指定した人の台詞は右側に出す
let e, code;
for (const l of fs.readFileSync(here + "/story.txt", "utf8").split("\n")) {
  if (code) { if (l === "```") { e.code = code; code = null; } else code.lines.push(l); continue; }
  if (l.startsWith("```")) { code = { lang: l.slice(3), lines: [] }; continue; }
  if (!l.trim()) continue;
  const cut = (n) => { const p = l.slice(2).split(" | "); return n && p.length > n ? [...p.slice(0, n - 1), p.slice(n - 1).join(" | ")] : p; };
  if (l.startsWith("! ")) me = l.slice(2);
  else if (l.startsWith("# ")) { const [title, chap, room] = cut(3); eps.push(e = { title, chap, room, scene: [], notes: [], puns: [], quiz: null }); }
  else if (l.startsWith("+ ")) e.notes.push(l.slice(2));
  else if (l.startsWith("= ")) e.puns.push(cut(3));
  else if (l.startsWith("? ")) { const s = l.slice(2), i = s.indexOf(" | "); e.quiz = [s.slice(0, i), s.slice(i + 3)]; }
  else if (l.startsWith("@ ")) e.scene.push(["", l.slice(2)]);
  else { const i = l.indexOf(": "); e.scene.push([l.slice(0, i), l.slice(i + 2)]); }
}
// --- 検証: NG の行だけがエラーになるか、→ の出力が合うか
let bad = 0;
const check = async (ep, n) => {
  const { lang, lines } = ep.code, src = lines.join("\n");
  if (lang === "json") { JSON.parse(src); return; }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "drama-")), files = [];
  if (lang === "files") for (const part of src.split("// === ").slice(1)) { const i = part.indexOf("\n"); files.push([part.slice(0, i), part.slice(i + 1)]); }
  else files.push(["main." + lang, src + "\nexport {};"]);
  for (const [f, s] of files) fs.writeFileSync(path.join(dir, f), s);
  if (lang === "tsx") fs.writeFileSync(dir + "/jsx.d.ts", "declare namespace JSX { interface Element {} interface IntrinsicElements { [k: string]: any } }");
  const r = await run("tsc", ["--strict", "--target", "es2022", "--module", "esnext", "--moduleResolution", "bundler", "--lib", "es2023,dom", "--jsx", "preserve", "--outDir", "out", "--pretty", "false", ...fs.readdirSync(dir)], dir);
  const got = [...r.stdout.matchAll(/^(\S+?)\((\d+),/gm)].map((m) => m[1] + ":" + m[2]);
  const want = files.flatMap(([f, s]) => s.split("\n").flatMap((l, i) => /\/\/ NG/.test(l) ? [f + ":" + (i + 1)] : []));
  if ([...new Set(got)].sort().join() !== want.sort().join()) { bad++; console.log(`第${n + 1}話 型: 期待 ${want} / 実際\n${r.stdout}`); }
  const exp = lines.flatMap((l) => l.match(/\/\/ → (.*)/)?.[1] ?? []);
  if (exp.length) {
    // わざと落ちる行と NG 行を除いて実行する
    const main = files.at(-1)[0].replace(".ts", ".js"), p = dir + "/out/" + main;
    for (const f of fs.readdirSync(dir + "/out")) { const q = dir + "/out/" + f; fs.writeFileSync(q, fs.readFileSync(q, "utf8").split("\n").filter((l) => !/\/\/ NG|実行すると落ちる/.test(l)).join("\n").replace(/from "(\.\/\w+)"/g, 'from "$1.js"')); }
    fs.writeFileSync(dir + "/out/package.json", '{"type":"module"}');
    fs.writeFileSync(dir + "/out/pre.mjs", "const o=console.log;console.log=(...a)=>o(...a.map(x=>Array.isArray(x)?JSON.stringify(x):x))");
    const ran = await run("node", ["--import", "./pre.mjs", main], dir + "/out");
    if (ran.stderr) { bad++; console.log(ran.stderr); }
    const out = ran.stdout.trim().split("\n");
    if (out.toSorted().join("|") !== exp.toSorted().join("|")) { bad++; console.log(`第${n + 1}話 出力: 期待`, exp, "実際", out); }
    if (n === 9) console.log("第10話の実行順:", out.join(" / "));
  }
  fs.rmSync(dir, { recursive: true });
};
eps.forEach((ep) => annotate(ep.code)); // 注の漏れは、時間のかかる型の検証より先に調べる
const queue = [...eps.entries()];
await Promise.all(Array.from({ length: Math.min(4, os.availableParallelism()) }, async () => { for (let q; (q = queue.shift()); ) await check(q[1], q[0]); }));
if (bad) { console.error(bad + "件の不一致"); process.exit(1); }
// --- 組み立て
const h = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const paint = (l) => { const x = h(l); return /\/\/ NG/.test(l) ? `<mark>${x}</mark>` : x.replace(/(\/\/ .*)$/, "<i>$1</i>"); };
const codeHtml = (c) => { const notes = annotate(c); return c.lines.map((l, i) => `<span class="line">${paint(l) || " "}</span>${notes[i].map(([a, b]) => `<span class="note"><b>${h(a)}</b>${h(b)}</span>`).join("")}`).join(""); };
const article = (ep, n) => `<article id="ep-${n + 1}"><header><p>第${n + 1}話　${h(ep.room)}</p><h2>${h(ep.title)}</h2><p>学ぶこと：${h(ep.chap)}</p></header>
<div class="scene">${ep.scene.map(([w, t]) => w ? `<p class="say${w === me ? " me" : ""}"><b>${w}</b><span>${h(t)}</span></p>` : `<p class="act">${h(t)}</p>`).join("")}</div>
<div class="study"><section><h3>種明かし<button type="button" class="notes-toggle" aria-pressed="true">注を隠す</button></h3><pre tabindex="0"><code>${codeHtml(ep.code)}</code></pre><ul>${ep.notes.map((t) => `<li>${h(t)}</li>`).join("")}</ul></section>
<section><h3>ダジャレ帳</h3><dl>${ep.puns.map(([a, b, c]) => `<div><dt>${h(a)}</dt><dd><strong>${h(b)}</strong>${h(c)}</dd></div>`).join("")}</dl>
<details><summary>思い出しクイズ：${h(ep.quiz[0])}</summary><p>${h(ep.quiz[1])}</p></details></section></div></article>`;
const cards = eps.flatMap((ep, n) => ep.puns.map(([a, b, c]) => `<li><button type="button" aria-expanded="false"><strong>${h(b.replace(/（[^）]*）/g, ""))}</strong><span>${h(a)}<small>${h(c)}（第${n + 1}話）</small></span></button></li>`));
const rooms = eps.map((ep, n) => `<a href="#ep-${n + 1}"><small>第${n + 1}話　${h(ep.room)}</small>${h(ep.chap)}</a>`).join("");
fs.writeFileSync(here + "/index.html", fs.readFileSync(here + "/template.html", "utf8").replace("{{rooms}}", () => rooms).replace("{{eps}}", () => eps.map(article).join("\n")).replace("{{cards}}", () => cards.join("")).replaceAll("{{count}}", cards.length));
console.log(`${eps.length}話、ダジャレ${cards.length}個。検証OK`);
