#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for QueTallaDeBici.com
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `quetalladebici-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) and logs distinct visual specs in data/used-image-prompts.json.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/quetalladebici-images";
const TOKEN = process.env.QTDB_IMG_TOKEN || "qtdb-img-2026";
const MAX_BYTES = 100 * 1024;
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm editorial eye-level cycling road photography",
  "50mm shallow depth-of-field close-up highlighting machined alloy and carbon weave",
  "three-quarter wide minimalist bike mechanic workbench perspective",
  "clean 45-degree diagonal outdoor cycling gear review framing",
  "85mm crisp detail shot focusing on ergonomic saddle contours and anodized rails",
  "overhead flat-lay neatly arranged bicycle tools and accessories on workbench",
  "low-angle dramatic mountain trail perspective with crisp morning dust",
  "side-profile framing emphasizing clean bicycle frame geometry and wheels",
  "candid three-quarter sunlit urban courtyard framing beside brick architecture",
  "tight horizontal editorial product framing on natural travertine bench",
];

const LIGHTINGS = [
  "soft diffused golden morning sunlight across mountain tarmac",
  "crisp neutral 5000K architectural bike studio lighting with clean shadows",
  "warm late-afternoon alpine golden-hour light raking across forest path",
  "cool overcast Scandinavian daylight illuminating matte cycling finishes",
  "bright natural skylight illumination inside a tidy home cycling workshop",
  "subtle directional side-lighting revealing brushed aluminum and leather textures",
  "soft twilight blue-hour ambient glow highlighting crisp beam optics",
];

const SETTINGS = [
  "clean Scandinavian wooden cycling workshop workbench with pegboard",
  "scenic Mediterranean paved mountain pass shoulder at sunrise",
  "minimalist bright indoor home cycling pain-cave with oak flooring",
  "sun-dappled pine forest gravel singletrack trail",
  "modern European city cobblestone bike lane near stone archway",
  "brushed concrete architectural bike studio pedestal",
  "warm walnut workbench with precision hex keys neatly lined up",
  "coastal asphalt cycling path overlooking calm morning horizon",
  "dark matte slate gear inspection table with subtle natural fill",
  "airy contemporary apartment hallway beside a sleek wall bike rack",
];

const PALETTES = [
  "matte carbon charcoal, tour amber gold accent, cool asphalt gray",
  "forest pine green, warm terracotta dirt, anodized black alloy, crisp off-white",
  "natural oak wood, graphite slate, satin silver steel, soft emerald accent",
  "midnight navy, warm honey leather, brushed aluminum, stone cream",
  "obsidian black, titanium gray, subtle copper reflection, clean ivory",
  "coastal sky blue, warm sandstone, charcoal matte, satin aluminum",
  "deep walnut, gunmetal black, subtle ruby taillight accent, crisp white",
  "cool arctic silver, matte slate, warm golden sunlight, forest shadow",
  "warm concrete, matte black polycarbonate, brushed chrome, soft sage",
  "dark basalt, anodized titanium, muted amber glow, pale birch",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function countExistingImagesOnDisk() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

function buildUniquePromptParts(item, index, usedPrompts) {
  const usedSignatures = new Set(usedPrompts.map((u) => u.signature));
  let chosen = null;

  for (let offset = 0; offset < 140; offset++) {
    const aIdx = (index + offset) % CAMERA_ANGLES.length;
    const lIdx = (index * 3 + offset + 1) % LIGHTINGS.length;
    const sIdx = (index * 5 + offset + 2) % SETTINGS.length;
    const pIdx = (index * 7 + offset + 3) % PALETTES.length;
    const signature = `${aIdx}-${lIdx}-${sIdx}-${pIdx}`;
    if (!usedSignatures.has(signature) || offset === 139) {
      chosen = {
        angle: CAMERA_ANGLES[aIdx],
        lighting: LIGHTINGS[lIdx],
        setting: SETTINGS[sIdx],
        palette: PALETTES[pIdx],
        signature,
      };
      break;
    }
  }

  const subject = item.uniqueVisualBrief || item.title;
  const action = "precisely staged for authentic real-world editorial cycling review photography";
  const prompt = `${subject}, ${chosen.angle}, set in a ${chosen.setting}, ${chosen.lighting}, color palette of ${chosen.palette}`;

  return {
    slug: item.slug,
    subject,
    action,
    setting: chosen.setting,
    lighting: chosen.lighting,
    palette: chosen.palette,
    angle: chosen.angle,
    signature: chosen.signature,
    prompt,
  };
}

async function optimizeWebpUnder100KB(buffer) {
  let width = 840;
  let quality = 74;
  let out = await sharp(buffer)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, effort: 6 })
    .toBuffer();

  while (out.length >= MAX_BYTES && quality >= 30) {
    quality -= 6;
    if (quality < 42 && width > 680) {
      width -= 60;
      quality = 58;
    }
    out = await sharp(buffer)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }

  const meta = await sharp(out).metadata();
  return {
    buffer: out,
    bytes: out.length,
    width: meta.width || width,
    height: meta.height || Math.round((width * 2) / 3),
    quality,
  };
}

async function generateOne(item, index, usedPrompts) {
  if (item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(`BLOCKED: ${item.slug} is not an eligible transactional requiresImage:true item.`);
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath) && fs.statSync(outPath).size < MAX_BYTES) {
    const meta = await sharp(outPath).metadata();
    console.log(`[SKIP] ${item.slug}.webp already exists (${(fs.statSync(outPath).size / 1024).toFixed(1)} KB)`);
    return {
      slug: item.slug,
      image: `/images/articles/${item.slug}.webp`,
      width: meta.width || 840,
      height: meta.height || 560,
      bytes: fs.statSync(outPath).size,
    };
  }

  const existingCount = countExistingImagesOnDisk();
  if (existingCount >= MAX_TOTAL_IMAGES) {
    throw new Error(`HARD CAP REACHED: ${existingCount}/${MAX_TOTAL_IMAGES} images already exist. Refusing API call.`);
  }

  const parts = buildUniquePromptParts(item, index, usedPrompts);
  console.log(`[GEN ${existingCount + 1}/${MAX_TOTAL_IMAGES}] Calling gpt-image-2.5-flare (low) for ${item.slug}...`);

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-qtdb-token": TOKEN,
    },
    body: JSON.stringify({
      slug: item.slug,
      prompt: parts.prompt,
      size: "landscape",
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok || !data?.b64_json) {
    throw new Error(`Image API failed for ${item.slug} (HTTP ${res.status}): ${JSON.stringify(data)}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const opt = await optimizeWebpUnder100KB(rawBuf);
  if (opt.bytes >= MAX_BYTES) {
    throw new Error(`Failed to compress ${item.slug}.webp under 100 KB (got ${opt.bytes} bytes)`);
  }

  fs.writeFileSync(outPath, opt.buffer);

  const filteredUsed = usedPrompts.filter((u) => u.slug !== item.slug);
  filteredUsed.push({
    ...parts,
    model: "gpt-image-2.5-flare",
    quality: "low",
    bytes: opt.bytes,
    width: opt.width,
    height: opt.height,
    createdAt: new Date().toISOString(),
  });
  usedPrompts.length = 0;
  usedPrompts.push(...filteredUsed);
  saveUsedPrompts(usedPrompts);

  // Sync article JSON on disk if already written
  const artPath = path.join(ARTICLES_DIR, `${item.slug}.json`);
  if (fs.existsSync(artPath)) {
    const art = JSON.parse(fs.readFileSync(artPath, "utf8"));
    art.image = `/images/articles/${item.slug}.webp`;
    art.imageWidth = opt.width;
    art.imageHeight = opt.height;
    art.imageAlt = art.imageAlt || `Fotografía editorial de ${item.title}`;
    fs.writeFileSync(artPath, JSON.stringify(art, null, 2) + "\n", "utf8");
  }

  console.log(`  ✓ Saved ${item.slug}.webp (${(opt.bytes / 1024).toFixed(1)} KB, ${opt.width}x${opt.height}, q=${opt.quality})`);
  return {
    slug: item.slug,
    image: `/images/articles/${item.slug}.webp`,
    width: opt.width,
    height: opt.height,
    bytes: opt.bytes,
  };
}

async function main() {
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const eligible = plan.filter((p) => p.type === "transactional" && p.requiresImage === true);
  if (eligible.length > MAX_TOTAL_IMAGES) {
    throw new Error(`Plan violates MAX_TOTAL_IMAGES: ${eligible.length} > ${MAX_TOTAL_IMAGES}`);
  }

  const args = process.argv.slice(2);
  const runAll = args.includes("--all");
  const slugs = args.filter((a) => !a.startsWith("--"));

  const targets = runAll
    ? eligible
    : eligible.filter((p) => slugs.includes(p.slug));

  if (targets.length === 0) {
    console.log("Usage: node scripts/generate-image.mjs <slug...>  OR  node scripts/generate-image.mjs --all");
    process.exit(0);
  }

  const usedPrompts = loadUsedPrompts();
  for (let i = 0; i < targets.length; i++) {
    const item = targets[i];
    const planIdx = eligible.findIndex((e) => e.slug === item.slug);
    await generateOne(item, planIdx >= 0 ? planIdx : i, usedPrompts);
  }
  console.log(`\nDone. Total WebP images on disk: ${countExistingImagesOnDisk()}/${MAX_TOTAL_IMAGES}`);
}

main().catch((err) => {
  console.error("IMAGE PIPELINE ERROR:", err.message);
  process.exit(1);
});
