#!/usr/bin/env node
/**
 * Deep SEO Anti-Cannibalization & ISR Vault Calendar Auditor for QueTallaDeBici.com (320 articles).
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const VALID_SUBTYPES = new Set(["single-product", "brand", "product-type", "top-ranking", "vs-comparison"]);
const VALID_CLUSTERS = new Set([
  "tallas-geometria-fabricantes",
  "ebikes-plegables-movilidad",
  "sillines-potencias-biomecanica",
  "ciclocomputadores-gps-sensores",
  "cascos-gafas-proteccion",
  "pedales-calas-zapatillas",
  "rodillos-entrenamiento-indoor",
  "luces-visibilidad-seguridad",
  "herramientas-mecanica-limpieza",
  "bombas-cubiertas-antirrobos",
]);

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const errors = [];

const trans = plan.filter((x) => x.type === "transactional");
const info = plan.filter((x) => x.type === "informational");
const indexed = plan.filter((x) => x.seoStatus === "indexed");
const vault = plan.filter((x) => x.seoStatus === "vault");
const withImages = plan.filter((x) => x.requiresImage === true);

if (plan.length !== 320) errors.push(`Expected 320 total articles, found ${plan.length}`);
if (trans.length !== 160) errors.push(`Expected 160 transactional, found ${trans.length}`);
if (info.length !== 160) errors.push(`Expected 160 informational, found ${info.length}`);
if (withImages.length !== 20) errors.push(`Expected exactly 20 requiresImage:true, found ${withImages.length}`);
if (indexed.length !== 64) errors.push(`Expected exactly 64 Day-1 indexed (20%), found ${indexed.length}`);
if (vault.length !== 256) errors.push(`Expected exactly 256 vault (80%), found ${vault.length}`);

const slugs = new Set();
const titles = new Set();
const keywords = new Set();
const metas = new Set();
const bySlug = new Map(plan.map((x) => [x.slug, x]));

const day1ByCluster = new Map();
const vaultByDate = new Map();
const vaultClusterByDate = new Map();
const subtypeCounts = {};

for (const item of plan) {
  if (!VALID_CLUSTERS.has(item.cluster)) errors.push(`Invalid cluster ${item.cluster} on ${item.slug}`);
  if (!/^[a-z0-9-]+$/.test(item.slug)) errors.push(`Invalid slug format: ${item.slug}`);
  if (/(^|-)202[0-9](-|$)/.test(item.slug)) errors.push(`Evergreen violation: year in slug ${item.slug}`);
  if (slugs.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  slugs.add(item.slug);

  const normTitle = item.title.trim().toLowerCase();
  if (titles.has(normTitle)) errors.push(`Duplicate title: ${item.title}`);
  titles.add(normTitle);

  const normKw = item.primaryKeyword.trim().toLowerCase();
  if (keywords.has(normKw)) errors.push(`Duplicate primaryKeyword: ${item.primaryKeyword}`);
  keywords.add(normKw);

  const normMeta = item.metaDescription.trim().toLowerCase();
  if (metas.has(normMeta)) errors.push(`Duplicate metaDescription on ${item.slug}`);
  metas.add(normMeta);

  if (item.type === "transactional") {
    if (!VALID_SUBTYPES.has(item.transactionalSubtype)) {
      errors.push(`Invalid transactionalSubtype on ${item.slug}`);
    }
    subtypeCounts[item.transactionalSubtype] = (subtypeCounts[item.transactionalSubtype] || 0) + 1;
    if (!Array.isArray(item.amazonBrandsModels) || item.amazonBrandsModels.length === 0) {
      errors.push(`Missing amazonBrandsModels on ${item.slug}`);
    }
    if (item.minWords < 1100) errors.push(`minWords < 1100 on transactional ${item.slug}`);
  } else {
    if (item.requiresImage) errors.push(`FORBIDDEN: informational item has requiresImage:true (${item.slug})`);
    if (item.transactionalSubtype !== null) errors.push(`informational must have transactionalSubtype:null (${item.slug})`);
    if (item.minWords < 850) errors.push(`minWords < 850 on informational ${item.slug}`);
  }

  if (item.requiresImage) {
    if (item.seoStatus !== "indexed") errors.push(`Image item ${item.slug} MUST be in Day-1 indexed wave`);
    if (!item.uniqueVisualBrief || item.uniqueVisualBrief.length < 30) {
      errors.push(`Image item ${item.slug} missing detailed uniqueVisualBrief`);
    }
  }

  if (item.seoStatus === "indexed") {
    if (item.releaseAt !== "2026-12-22") errors.push(`Day-1 indexed item ${item.slug} has wrong releaseAt ${item.releaseAt}`);
    day1ByCluster.set(item.cluster, (day1ByCluster.get(item.cluster) || 0) + 1);
  } else {
    if (item.releaseAt < "2026-12-23") errors.push(`Vault item ${item.slug} releaseAt ${item.releaseAt} is not in future (>= 2026-12-23)`);
    vaultByDate.set(item.releaseAt, (vaultByDate.get(item.releaseAt) || 0) + 1);
    const key = `${item.releaseAt}::${item.cluster}`;
    if (vaultClusterByDate.has(key)) {
      errors.push(`Same-day same-cluster collision on ${item.releaseAt} (${item.cluster}): ${item.slug}`);
    }
    vaultClusterByDate.set(key, item.slug);
  }

  for (const rel of item.relatedClusterSlugs || []) {
    const target = bySlug.get(rel);
    if (!target) {
      errors.push(`Missing relatedClusterSlug ${rel} in ${item.slug}`);
    } else if (target.releaseAt > item.releaseAt) {
      errors.push(`FORWARD LINK VIOLATION: ${item.slug} (${item.releaseAt}) links to ${rel} (${target.releaseAt})`);
    }
  }
}

for (const c of VALID_CLUSTERS) {
  const n = day1ByCluster.get(c) || 0;
  if (n < 3) errors.push(`Cluster ${c} has fewer than 3 Day-1 active articles (${n})`);
}

let maxPerDay = 0;
for (const [d, count] of vaultByDate.entries()) {
  if (count > maxPerDay) maxPerDay = count;
  if (count > 3) errors.push(`Vault spike on ${d}: ${count} articles (expected <= 3)`);
}

console.log("=== QUETALLADEBICI.COM SEO PLAN AUDIT ===");
console.log(`Total: ${plan.length} | Transactional: ${trans.length} | Informational: ${info.length}`);
console.log(`Day-1 Indexed: ${indexed.length} (${((indexed.length / plan.length) * 100).toFixed(1)}%) | Vault: ${vault.length}`);
console.log(`RequiresImage: ${withImages.length} (all Day-1)`);
console.log("Transactional Subtypes:", subtypeCounts);
console.log("Day-1 per cluster:", Object.fromEntries(day1ByCluster));
console.log(`Vault release days: ${vaultByDate.size} (max ${maxPerDay}/day)`);

if (errors.length > 0) {
  console.error(`\nFAILED WITH ${errors.length} ERRORS:`);
  for (const e of errors.slice(0, 40)) console.error("  - " + e);
  process.exit(1);
}
console.log("\nSEO PLAN AUDIT PASSED (0 errors, 0% cannibalization, 0 forward vault links)!");
