#!/usr/bin/env node
// Ambil bahan dari satu tautan berita → kerangka naskah/<ID>.md.
//
//   node tools/story-from-url.mjs <url> [ID]
//
// PENTING: hasilnya BAHAN MENTAH, bukan naskah jadi. Tulis ulang dengan kata-katamu
// sendiri; jangan salin paragraf berita. Sumber selalu dicantumkan di kerangka.
import { writeFile, mkdir, access } from "node:fs/promises";

const [, , url, idArg] = process.argv;
if (!url || !/^https?:\/\//.test(url)) {
  console.error("pakai: node tools/story-from-url.mjs <https://...> [ID]");
  process.exit(1);
}
const ID = idArg || "S" + Date.now().toString(36).slice(-4).toUpperCase();

const decode = (s) =>
  s.replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"')
   .replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
   .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));
const strip = (s) => decode(s.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, "")
  .replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const meta = (html, name) => {
  const m = html.match(new RegExp(`<meta[^>]+(?:property|name)=["']${name}["'][^>]+content=["']([^"']+)["']`, "i"))
        || html.match(new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${name}["']`, "i"));
  return m ? decode(m[1]).trim() : "";
};

const res = await fetch(url, {
  headers: { "user-agent": "kartun-3d-ai/1.2 (bahan naskah; contact: repo issues)", accept: "text/html" },
  redirect: "follow",
  signal: AbortSignal.timeout(20000),
});
if (!res.ok) { console.error(`gagal ambil: HTTP ${res.status}`); process.exit(2); }
const html = await res.text();

const title = meta(html, "og:title") || strip((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || "");
const desc = meta(html, "og:description") || meta(html, "description");
const site = meta(html, "og:site_name") || new URL(url).hostname;
const pub = meta(html, "article:published_time") || "";

const paras = [...html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
  .map((m) => strip(m[1])).filter((p) => p.length > 60).slice(0, 6);
const fakta = paras.slice(0, 4).map((p) => `- ${p.slice(0, 220)}${p.length > 220 ? "…" : ""}`);

const body = `# ${ID} · ${title || "(judul tidak ditemukan)"}

## Fakta
- Sumber: ${url}  (${site}${pub ? ", " + pub.slice(0, 10) : ""})
- Tahun & tempat: <!-- isi dari bahan -->
- Kenapa lucu: <!-- tulis sendiri: bagian paling absurd -->

## Bahan mentah (JANGAN disalin — tulis ulang)
${desc ? `- Ringkasan sumber: ${desc}` : "- (tidak ada deskripsi meta)"}
${fakta.length ? fakta.join("\n") : "- (paragraf tidak terdeteksi — buka tautan dan catat fakta manual)"}

## Naskah (75-90 kata, ±2,8 kata/detik)
<!-- hook 1 kalimat → setting → eskalasi 3 beat → puncak → "Untungnya…/Sayangnya…" → twist -->

## Catatan narasi
- Durasi target: 30-35 detik
- Dipercepat 1,07×? ya/tidak
- Musik: music_k1.mp3
`;

await mkdir("naskah", { recursive: true });
const out = `naskah/${ID}.md`;
try { await access(out); console.error(`error: ${out} sudah ada`); process.exit(1); } catch {}
await writeFile(out, body, "utf8");
console.log(`OK: ${out}  (${paras.length} paragraf bahan, judul: "${title}")`);
