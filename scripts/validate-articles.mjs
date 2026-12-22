#!/usr/bin/env node
/**
 * Validates written Spanish articles in src/content/articles/, syncs status="completed" in data/seo-plan.json,
 * enforces word-count & Spanish anti-cliché gates, computes wordCount/readTime, and rebuilds data/article-index.json.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const INDEX_PATH = path.join(ROOT, "data", "article-index.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const PUBLIC_DIR = path.join(ROOT, "public");
const MAX_IMAGE_BYTES = 100 * 1024;

const BANNED_CLICHES = [
  /\ben el mundo actual\b/i,
  /\ben la era digital actual\b/i,
  /\ben la era digital\b/i,
  /\bsum[eé]rgete en\b/i,
  /\bya seas un experto o un principiante\b/i,
  /\ben conclusi[oó]n\b/i,
  /\bes crucial destacar que\b/i,
];

function countWords(article) {
  const parts = [article.title, article.metaDescription, article.directAnswer];
  if (article.comparisonTable) {
    parts.push(...(article.comparisonTable.headers || []));
    for (const r of article.comparisonTable.rows || []) parts.push(...r);
  }
  for (const p of article.products || []) {
    parts.push(
      p.name,
      p.bestFor,
      p.compatibility,
      p.sizeOrWeight,
      p.keyMetric,
      p.analysis,
      ...(p.keySpecs || []),
      ...(p.pros || []),
      ...(p.cons || [])
    );
  }
  for (const s of article.sections || []) {
    parts.push(s.heading, ...(s.paragraphs || []), ...(s.bullets || []));
    if (s.callout) parts.push(s.callout.label, s.callout.text);
    if (s.table) {
      parts.push(...(s.table.headers || []));
      for (const r of s.table.rows || []) parts.push(...r);
    }
  }
  if (article.buyersGuide) {
    parts.push(article.buyersGuide.heading, ...(article.buyersGuide.paragraphs || []));
  }
  for (const f of article.faqs || []) {
    parts.push(f.question, f.answer);
  }
  const text = parts.filter(Boolean).join(" ");
  return {
    words: text.trim().split(/\s+/).filter(Boolean).length,
    text,
  };
}

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const bySlug = new Map(plan.map((p) => [p.slug, p]));
const filterSlugs = process.argv.slice(2).filter((a) => !a.startsWith("--"));

const files = fs.existsSync(ARTICLES_DIR)
  ? fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json")).sort()
  : [];

const targetSlugs = filterSlugs.length > 0 ? filterSlugs : files.map((f) => f.replace(/\.json$/, ""));
const failures = [];
let passed = 0;

for (const slug of targetSlugs) {
  const filePath = path.join(ARTICLES_DIR, `${slug}.json`);
  const item = bySlug.get(slug);
  if (!item) {
    failures.push(`${slug}: not found in data/seo-plan.json`);
    continue;
  }
  if (!fs.existsSync(filePath)) {
    failures.push(`${slug}: missing JSON file on disk`);
    continue;
  }
  let art;
  try {
    art = JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (err) {
    failures.push(`${slug}: invalid JSON (${err.message})`);
    continue;
  }

  // Enforce plan-aligned metadata strictly
  art.id = item.id;
  art.slug = item.slug;
  art.type = item.type;
  art.transactionalSubtype = item.type === "transactional" ? item.transactionalSubtype : null;
  art.cluster = item.cluster;
  art.title = item.title;
  art.metaDescription = item.metaDescription;
  art.primaryKeyword = item.primaryKeyword;
  art.secondaryKeywords = item.secondaryKeywords;
  art.amazonBrandsModels = item.amazonBrandsModels;
  art.seoStatus = item.seoStatus;
  art.releaseAt = item.releaseAt;
  art.publishedAt = item.releaseAt;
  art.updatedAt = item.releaseAt;
  art.requiresImage = item.requiresImage;
  art.relatedSlugs = (item.relatedClusterSlugs || []).filter((s) => {
    const t = bySlug.get(s);
    return t && t.releaseAt <= item.releaseAt;
  });

  if (!item.requiresImage) {
    art.image = null;
    art.imageAlt = null;
    art.imageWidth = null;
    art.imageHeight = null;
  } else {
    const expectedPath = `/images/articles/${slug}.webp`;
    const abs = path.join(PUBLIC_DIR, expectedPath.replace(/^\/+/, ""));
    if (fs.existsSync(abs) && fs.statSync(abs).size < MAX_IMAGE_BYTES) {
      art.image = expectedPath;
      art.imageWidth = art.imageWidth || 840;
      art.imageHeight = art.imageHeight || 560;
      art.imageAlt = art.imageAlt || `Fotografía editorial de ${item.title}`;
    } else {
      art.image = null;
    }
  }

  const { words, text } = countWords(art);
  art.wordCount = words;
  art.readTime = `${Math.max(4, Math.ceil(words / 210))} min de lectura`;

  const minAllowed = item.type === "transactional" ? 1100 : 850;
  const itemErrors = [];

  if (words < minAllowed) {
    itemErrors.push(`wordCount ${words} < strict minimum ${minAllowed}`);
  }
  if (!art.directAnswer || art.directAnswer.trim().length < 80) {
    itemErrors.push("missing or too short directAnswer");
  }
  if (!Array.isArray(art.sections) || art.sections.length < 3) {
    itemErrors.push("needs at least 3 sections");
  }
  if (!Array.isArray(art.faqs) || art.faqs.length < 3) {
    itemErrors.push("needs at least 3 FAQs");
  }
  if (item.type === "transactional") {
    if (!Array.isArray(art.products) || art.products.length < 2) {
      itemErrors.push("transactional needs at least 2 real Amazon products");
    }
    if (!art.comparisonTable || !Array.isArray(art.comparisonTable.rows) || art.comparisonTable.rows.length < 2) {
      itemErrors.push("transactional needs comparisonTable");
    }
  } else {
    if (!Array.isArray(art.products) || art.products.length < 1) {
      itemErrors.push("informational needs at least 1 contextual Amazon product");
    }
  }

  for (const re of BANNED_CLICHES) {
    if (re.test(text)) {
      itemErrors.push(`banned AI cliché matched: ${re}`);
    }
  }

  fs.writeFileSync(filePath, JSON.stringify(art, null, 2) + "\n", "utf8");

  if (itemErrors.length > 0) {
    failures.push(`${slug} (${words}w): ${itemErrors.join("; ")}`);
  } else {
    item.status = "completed";
    passed++;
  }
}

// Save updated seo-plan.json compactly (1 object per line)
fs.writeFileSync(
  PLAN_PATH,
  "[\n" + plan.map((x) => JSON.stringify(x)).join(",\n") + "\n]\n",
  "utf8"
);

// Rebuild lightweight article-index.json from ALL valid files on disk
const allIndex = [];
for (const f of fs.existsSync(ARTICLES_DIR) ? fs.readdirSync(ARTICLES_DIR).filter((x) => x.endsWith(".json")).sort() : []) {
  try {
    const a = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, f), "utf8"));
    allIndex.push({
      slug: a.slug,
      type: a.type,
      transactionalSubtype: a.type === "transactional" ? a.transactionalSubtype : null,
      cluster: a.cluster,
      title: a.title,
      metaDescription: a.metaDescription,
      primaryKeyword: a.primaryKeyword,
      wordCount: a.wordCount || 0,
      requiresImage: Boolean(a.requiresImage && a.image),
      image: a.image || null,
      imageWidth: a.image ? a.imageWidth || 840 : null,
      imageHeight: a.image ? a.imageHeight || 560 : null,
      imageAlt: a.image ? a.imageAlt || a.title : null,
      readTime: a.readTime || "5 min de lectura",
      seoStatus: a.seoStatus || "indexed",
      releaseAt: a.releaseAt,
      publishedAt: a.publishedAt || a.releaseAt,
      updatedAt: a.updatedAt || a.releaseAt,
    });
  } catch {
    // skip corrupt file
  }
}
fs.writeFileSync(INDEX_PATH, JSON.stringify(allIndex, null, 2) + "\n", "utf8");

const totalCompleted = plan.filter((p) => p.status === "completed").length;
console.log(`Validated ${targetSlugs.length} files: ${passed} passed, ${failures.length} failed.`);
console.log(`Progress in data/seo-plan.json: ${totalCompleted}/${plan.length} completed | article-index.json: ${allIndex.length} entries.`);

if (failures.length > 0) {
  console.error("\nFAILURES:");
  for (const f of failures) console.error("  - " + f);
  process.exit(1);
}
