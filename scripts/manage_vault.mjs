#!/usr/bin/env node
/**
 * Vault CLI Manager for QueTallaDeBici.com (inspired by fuxion.site)
 * Usage:
 *   node scripts/manage_vault.mjs status
 *   node scripts/manage_vault.mjs release --count 10
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const INDEX_PATH = path.join(ROOT, "data", "article-index.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

const cmd = process.argv[2] || "status";
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const todayIso = new Date().toISOString().slice(0, 10);

function isPublished(item) {
  if (item.seoStatus === "indexed") return true;
  return item.seoStatus === "vault" && Boolean(item.releaseAt) && todayIso >= item.releaseAt;
}

if (cmd === "status") {
  const active = plan.filter(isPublished);
  const locked = plan.filter((p) => !isPublished(p));
  const completed = plan.filter((p) => p.status === "completed");
  const byMonth = new Map();
  for (const item of locked) {
    const ym = (item.releaseAt || "unknown").slice(0, 7);
    byMonth.set(ym, (byMonth.get(ym) || 0) + 1);
  }

  console.log("=== QUETALLADEBICI.COM — ESTADO DE BÓVEDA ISR ===");
  console.log(`Fecha UTC actual: ${todayIso}`);
  console.log(`Total planificados: ${plan.length} | Redactados: ${completed.length}`);
  console.log(`Activos/Indexables hoy: ${active.length} (${((active.length / plan.length) * 100).toFixed(1)}%)`);
  console.log(`En Bóveda (noindex, follow): ${locked.length}`);
  console.log("Calendario de liberación mensual pendiente:");
  for (const [ym, count] of [...byMonth.entries()].sort()) {
    console.log(`  - ${ym}: ${count} artículos`);
  }
  process.exit(0);
}

if (cmd === "release") {
  const idxArg = process.argv.indexOf("--count");
  const count = idxArg >= 0 ? Number(process.argv[idxArg + 1]) : 5;
  if (!Number.isInteger(count) || count <= 0) {
    console.error("Especifica un entero positivo con --count N");
    process.exit(1);
  }

  const locked = plan
    .filter((p) => p.seoStatus === "vault" && p.releaseAt > todayIso)
    .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt))
    .slice(0, count);

  for (const item of locked) {
    item.seoStatus = "indexed";
    item.releaseAt = todayIso;
    const fp = path.join(ARTICLES_DIR, `${item.slug}.json`);
    if (fs.existsSync(fp)) {
      const art = JSON.parse(fs.readFileSync(fp, "utf8"));
      art.seoStatus = "indexed";
      art.releaseAt = todayIso;
      art.publishedAt = todayIso;
      art.updatedAt = todayIso;
      fs.writeFileSync(fp, JSON.stringify(art, null, 2) + "\n", "utf8");
    }
  }

  fs.writeFileSync(
    PLAN_PATH,
    "[\n" + plan.map((x) => JSON.stringify(x)).join(",\n") + "\n]\n",
    "utf8"
  );

  if (fs.existsSync(INDEX_PATH)) {
    const idx = JSON.parse(fs.readFileSync(INDEX_PATH, "utf8"));
    const unlockedSet = new Set(locked.map((x) => x.slug));
    for (const row of idx) {
      if (unlockedSet.has(row.slug)) {
        row.seoStatus = "indexed";
        row.releaseAt = todayIso;
        row.publishedAt = todayIso;
        row.updatedAt = todayIso;
      }
    }
    fs.writeFileSync(INDEX_PATH, JSON.stringify(idx, null, 2) + "\n", "utf8");
  }

  console.log(`Liberados manualmente ${locked.length} artículos con fecha ${todayIso}.`);
  process.exit(0);
}

console.error(`Comando desconocido: ${cmd}. Usa "status" o "release --count N".`);
process.exit(1);
