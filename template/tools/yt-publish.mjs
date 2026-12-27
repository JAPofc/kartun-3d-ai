#!/usr/bin/env node
// Susun metadata publikasi (judul, deskripsi, hashtag, timestamp) dari naskah + shots.
//
//   node tools/yt-publish.mjs <ID>      → publish/<ID>.md dan publish/<ID>.json
//
// Catatan: skrip ini TIDAK mengunggah video. Unggah manual di YouTube Studio
// (atau API-mu sendiri), lalu tempel metadata dari publish/<ID>.md.
import { readFile, writeFile, mkdir } from "node:fs/promises";

const ID = process.argv[2];
if (!ID) { console.error("pakai: node tools/yt-publish.mjs <ID>"); process.exit(1); }

const naskah = await readFile(`naskah/${ID}.md`, "utf8").catch(() => null);
const shots = await readFile(`shots/${ID}.md`, "utf8").catch(() => null);
if (!naskah) { console.error(`error: naskah/${ID}.md tidak ada`); process.exit(1); }

const heading = (naskah.match(/^#\s+.*?·\s*(.+)$/m) || [])[1]?.trim() || ID;
const sumber = (naskah.match(/^- Sumber:\s*(\S+)/m) || [])[1] || "";
const brand = process.env.BRAND || "Kartun 3D";

// Judul: maks 100 karakter (batas YouTube), kapital di awal, tanpa tanda seru berlebih.
let judul = `${heading} · ${brand}`.replace(/!{2,}/g, "!");
if (judul.length > 100) judul = judul.slice(0, 97).trimEnd() + "...";

// Timestamp dari tabel shot: | # | detik | visual | ... |
const chapters = [];
if (shots) {
  for (const line of shots.split("\n")) {
    const m = line.match(/^\|\s*\d+\s*\|\s*(\d+)\s*-\s*\d+\s*\|\s*([^|]+)\|/);
    if (m) {
      const s = Number(m[1]);
      const t = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
      chapters.push({ t, label: m[2].trim() });
    }
  }
}
// YouTube butuh timestamp mulai 0:00 dan minimal 3 bab; kalau kurang, lewati daftar bab.
const bab = chapters.length >= 3 && chapters[0].t === "0:00" ? chapters : [];

const hashtags = ["#kartun3d", "#shorts", "#sejarah", "#fakta"];
const deskripsi = [
  `${heading}. Cerita absurd berdasarkan kejadian nyata.`,
  sumber ? `\nSumber bahan: ${sumber}` : "",
  bab.length ? `\nBab:\n${bab.map((c) => `${c.t} ${c.label}`).join("\n")}` : "",
  `\n${hashtags.join(" ")}`,
].filter(Boolean).join("\n");

await mkdir("publish", { recursive: true });
await writeFile(`publish/${ID}.json`, JSON.stringify({ id: ID, judul, deskripsi, hashtags, bab, sumber }, null, 2));
await writeFile(`publish/${ID}.md`, `# Publikasi · ${ID}\n\n**Judul** (${judul.length}/100)\n\n${judul}\n\n**Deskripsi**\n\n${deskripsi}\n`);
console.log(`OK: publish/${ID}.md  (judul ${judul.length} karakter, bab ${bab.length})`);
if (!bab.length) console.log("  catatan: bab tidak dibuat — tabel shots/<ID>.md belum berisi ≥3 baris dimulai 0:00");
