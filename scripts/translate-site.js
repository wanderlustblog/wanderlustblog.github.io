#!/usr/bin/env node
/**
 * translate-site.js
 *
 * Automatically translates EVERY English .html file in the repo
 * (including subfolders like blog/ and visa/) into each language listed
 * in LANGUAGES, mirrors the folder structure under /<lang>/, rewrites
 * canonical/og:url/asset paths so translated pages are valid and indexable,
 * and injects reciprocal <link rel="alternate" hreflang="..."> tags into
 * every language version (including the English original).
 *
 * Supported APIs:
 *   - DEEPL_API_KEY            (used for ar, fr, de, pt, ro, ru, es, tr)
 *   - GOOGLE_TRANSLATE_API_KEY (used for af, bn, ms — or all 11 if no DeepL key)
 *
 * Usage:
 *   DEEPL_API_KEY=xxxx GOOGLE_TRANSLATE_API_KEY=yyyy node scripts/translate-site.js
 */

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const cheerio = require("cheerio");
const fetch = require("node-fetch");

// ---------------------------------------------------------------------------
// CONFIG
// ---------------------------------------------------------------------------

const SITE_ROOT = path.resolve(__dirname, ".."); // repo root
const BASE_URL = "https://wanderlustblog.github.io"; // no trailing slash

// Folder/hreflang code -> { deepl: DeepL target code or null, google: Google Translate code, locale: og:locale }
const LANGUAGES = {
  af: { deepl: null, google: "af", locale: "af_ZA" },
  ar: { deepl: "AR", google: "ar", locale: "ar_AR" },
  bn: { deepl: null, google: "bn", locale: "bn_BD" },
  fr: { deepl: "FR", google: "fr", locale: "fr_FR" },
  de: { deepl: "DE", google: "de", locale: "de_DE" },
  pt: { deepl: "PT-BR", google: "pt", locale: "pt_BR" },
  ro: { deepl: "RO", google: "ro", locale: "ro_RO" },
  ru: { deepl: "RU", google: "ru", locale: "ru_RU" },
  es: { deepl: "ES", google: "es", locale: "es_ES" },
  tr: { deepl: "TR", google: "tr", locale: "tr_TR" },
  ms: { deepl: null, google: "ms", locale: "ms_MY" },
};

const DEEPL_API_KEY = process.env.DEEPL_API_KEY || "";
const DEEPL_ENDPOINT =
  process.env.DEEPL_FREE === "false"
    ? "https://api.deepl.com/v2/translate"
    : "https://api-free.deepl.com/v2/translate";

const GOOGLE_TRANSLATE_API_KEY = process.env.GOOGLE_TRANSLATE_API_KEY || "";
const GOOGLE_ENDPOINT = "https://translation.googleapis.com/language/translate/v2";

if (!DEEPL_API_KEY && !GOOGLE_TRANSLATE_API_KEY) {
  console.error(
    "ERROR: Set DEEPL_API_KEY and/or GOOGLE_TRANSLATE_API_KEY environment variable."
  );
  process.exit(1);
}

// Folders we never walk into
const EXCLUDE_DIRS = new Set([
  ".git",
  ".github",
  "node_modules",
  "scripts",
  "videos",
  "images",
  ...Object.keys(LANGUAGES),
]);

// Specific filenames we never translate/copy
const EXCLUDE_FILENAMES = new Set(["sidemap.html", "404.html"]);

// Filename prefixes we never translate/copy (site-verification files etc.)
const EXCLUDE_PREFIXES = ["google", "yandex_", "pinterest-", "bing", "BingSiteAuth"];

// Languages that read right-to-left
const RTL_LANGUAGES = new Set(["ar"]);

const SKIP_TAGS = new Set(["script", "style", "code", "pre"]);

const CACHE_PATH = path.join(SITE_ROOT, "scripts", ".translation-cache.json");

function loadCache() {
  try {
    return JSON.parse(fs.readFileSync(CACHE_PATH, "utf8"));
  } catch {
    return {};
  }
}

function saveCache(cache) {
  fs.writeFileSync(CACHE_PATH, JSON.stringify(cache, null, 2));
}

function hashContent(str) {
  return crypto.createHash("sha256").update(str, "utf8").digest("hex");
}

function urlFor(lang, relPath) {
  if (lang === "en") {
    return relPath === "index.html" ? `${BASE_URL}/` : `${BASE_URL}/${relPath}`;
  }
  return relPath === "index.html"
    ? `${BASE_URL}/${lang}/`
    : `${BASE_URL}/${lang}/${relPath}`;
}

function toRootRelativeAsset(assetUrl, pageRelPath) {
  if (
    !assetUrl ||
    assetUrl.startsWith("/") ||
    assetUrl.startsWith("#") ||
    /^(https?:|data:|mailto:|tel:|javascript:)/i.test(assetUrl)
  ) {
    return assetUrl;
  }
  const pageDir = path.posix.dirname(pageRelPath);
  const joined = pageDir === "." ? assetUrl : path.posix.join(pageDir, assetUrl);
  return "/" + path.posix.normalize(joined).replace(/^(\.\.\/)+/, "");
}

// ---------------------------------------------------------------------------
// Discover every translatable HTML file in the repo, recursively
// ---------------------------------------------------------------------------

function findHtmlFiles() {
  const found = [];

  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        if (entry.name.startsWith(".")) continue;
        if (EXCLUDE_DIRS.has(entry.name)) continue;
        walk(path.join(dir, entry.name));
        continue;
      }
      if (!entry.name.endsWith(".html")) continue;
      if (EXCLUDE_FILENAMES.has(entry.name)) continue;
      if (EXCLUDE_PREFIXES.some((p) => entry.name.startsWith(p))) continue;

      const relPath = path
        .relative(SITE_ROOT, path.join(dir, entry.name))
        .split(path.sep)
        .join("/");
      found.push(relPath);
    }
  }

  walk(SITE_ROOT);
  return found.sort();
}

// ---------------------------------------------------------------------------
// Translation helpers (DeepL + Google Cloud Translation v2)
// ---------------------------------------------------------------------------

async function translateBatchDeepL(texts, deeplTarget) {
  const params = new URLSearchParams();
  params.append("target_lang", deeplTarget);
  params.append("tag_handling", "html");
  texts.forEach((t) => params.append("text", t));

  const res = await fetch(DEEPL_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: `DeepL-Auth-Key ${DEEPL_API_KEY}`,
    },
    body: params,
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`DeepL API error ${res.status}: ${body}`);
  }

  const data = await res.json();
  return data.translations.map((t) => t.text);
}

async function translateBatchGoogle(texts, googleTarget) {
  const res = await fetch(`${GOOGLE_ENDPOINT}?key=${encodeURIComponent(GOOGLE_TRANSLATE_API_KEY)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      q: texts,
      source: "en",
      target: googleTarget,
      format: "text",
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Google Translate API error ${res.status}: ${body}`);
  }

  const data = await res.json();
  return data.data.translations.map((t) => t.translatedText);
}

function canTranslateLang(lang) {
  const cfg = LANGUAGES[lang];
  if (DEEPL_API_KEY && cfg.deepl) return "deepl";
  if (GOOGLE_TRANSLATE_API_KEY && cfg.google) return "google";
  return null;
}

async function translateBatch(texts, lang) {
  if (texts.length === 0) return [];
  const backend = canTranslateLang(lang);
  if (backend === "deepl") {
    return translateBatchDeepL(texts, LANGUAGES[lang].deepl);
  }
  if (backend === "google") {
    return translateBatchGoogle(texts, LANGUAGES[lang].google);
  }
  throw new Error(`No translation backend configured for language "${lang}".`);
}

function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

// ---------------------------------------------------------------------------
// HTML translation: walk text nodes + key attributes, translate, fix SEO/assets
// ---------------------------------------------------------------------------

async function translateHtmlFile(srcPath, relPath, targetLang, allRelPaths) {
  const html = fs.readFileSync(srcPath, "utf8");
  const $ = cheerio.load(html, { decodeEntities: false });

  const textNodes = [];
  $("*")
    .contents()
    .each((_, el) => {
      if (el.type !== "text") return;
      const parentTag = el.parent && el.parent.tagName;
      if (SKIP_TAGS.has(parentTag)) return;
      const trimmed = el.data.trim();
      if (trimmed.length === 0) return;
      textNodes.push(el);
    });

  const attrTargets = [];
  $("img[alt]").each((_, el) => attrTargets.push({ el, attr: "alt" }));
  $("meta[name='description'], meta[property^='og:'], meta[name^='twitter:']")
    .filter((_, el) => {
      const prop = $(el).attr("property") || $(el).attr("name");
      return /description|title/i.test(prop || "");
    })
    .each((_, el) => attrTargets.push({ el, attr: "content" }));
  $("title").each((_, el) => {
    if (el.children && el.children[0]) textNodes.push(el.children[0]);
  });

  const rawStrings = [
    ...textNodes.map((n) => n.data || $(n).text()),
    ...attrTargets.map((t) => $(t.el).attr(t.attr) || ""),
  ];

  const translated = [];
  for (const group of chunk(rawStrings, 50)) {
    const out = await translateBatch(group, targetLang);
    translated.push(...out);
  }

  let i = 0;
  for (const node of textNodes) {
    if (node.data !== undefined) node.data = translated[i];
    i++;
  }
  for (const t of attrTargets) {
    $(t.el).attr(t.attr, translated[i]);
    i++;
  }

  // Self-referencing canonical & og:url so Google indexes each translated page
  const selfUrl = urlFor(targetLang, relPath);
  const canonicalEl = $("link[rel='canonical']");
  if (canonicalEl.length) {
    canonicalEl.attr("href", selfUrl);
  } else {
    $("head").append(`\n  <link rel="canonical" href="${selfUrl}"/>`);
  }
  $("meta[property='og:url']").attr("content", selfUrl);
  $("meta[property='og:locale']").attr("content", LANGUAGES[targetLang].locale);

  // Rewrite relative asset URLs to root-relative so they resolve under /<lang>/
  $("img[src], source[src], video[src]").each((_, el) => {
    $(el).attr("src", toRootRelativeAsset($(el).attr("src"), relPath));
  });
  $("video[poster]").each((_, el) => {
    $(el).attr("poster", toRootRelativeAsset($(el).attr("poster"), relPath));
  });
  $("link[rel='icon'][href], link[rel='apple-touch-icon'][href]").each((_, el) => {
    $(el).attr("href", toRootRelativeAsset($(el).attr("href"), relPath));
  });

  // Rewrite internal absolute links so they point at the translated equivalent
  $("a[href]").each((_, el) => {
    const href = $(el).attr("href");
    if (!href) return;

    if (href.startsWith(BASE_URL)) {
      const relFromSite = href.replace(BASE_URL, "").replace(/^\//, "") || "index.html";
      if (allRelPaths.includes(relFromSite)) {
        $(el).attr("href", urlFor(targetLang, relFromSite));
      }
    }
  });

  // Set <html lang="..."> and dir="rtl" for RTL languages
  $("html").attr("lang", targetLang);
  if (RTL_LANGUAGES.has(targetLang)) {
    $("html").attr("dir", "rtl");
  } else {
    $("html").removeAttr("dir");
  }

  return $.html();
}

// ---------------------------------------------------------------------------
// hreflang injection — runs AFTER all translations exist on disk
// ---------------------------------------------------------------------------

function injectHreflangTags(allRelPaths) {
  for (const relPath of allRelPaths) {
    const versions = [{ lang: "en", filePath: path.join(SITE_ROOT, relPath) }];
    for (const lang of Object.keys(LANGUAGES)) {
      versions.push({
        lang,
        filePath: path.join(SITE_ROOT, lang, relPath),
      });
    }

    const existing = versions.filter((v) => fs.existsSync(v.filePath));
    const tagLines = existing.map(
      (v) => `<link rel="alternate" hreflang="${v.lang}" href="${urlFor(v.lang, relPath)}" />`
    );
    tagLines.push(
      `<link rel="alternate" hreflang="x-default" href="${urlFor("en", relPath)}" />`
    );
    const block = tagLines.join("\n");

    for (const v of existing) {
      const html = fs.readFileSync(v.filePath, "utf8");
      const $ = cheerio.load(html, { decodeEntities: false });
      $("head link[rel='alternate'][hreflang]").remove();
      $("head").append("\n" + block + "\n");
      fs.writeFileSync(v.filePath, $.html());
    }
  }
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main() {
  const allRelPaths = findHtmlFiles();
  console.log(`Found ${allRelPaths.length} English HTML pages.`);

  const activeLangs = Object.keys(LANGUAGES).filter((lang) => {
    const ok = Boolean(canTranslateLang(lang));
    if (!ok) {
      console.warn(
        `Skipping "${lang}": requires GOOGLE_TRANSLATE_API_KEY (not supported by DeepL).`
      );
    }
    return ok;
  });

  if (activeLangs.length === 0) {
    console.error("No languages can be translated with the provided API keys.");
    process.exit(1);
  }

  const cache = loadCache(); // { "relPath": "sha256hash" }
  let translatedCount = 0;
  let skippedCount = 0;

  try {
    for (const relPath of allRelPaths) {
      const srcPath = path.join(SITE_ROOT, relPath);
      const sourceHtml = fs.readFileSync(srcPath, "utf8");
      const currentHash = hashContent(sourceHtml);
      const cachedHash = cache[relPath];

      const langsNeeded = activeLangs.filter((lang) => {
        if (cachedHash !== currentHash) return true;
        return !fs.existsSync(path.join(SITE_ROOT, lang, relPath));
      });

      if (langsNeeded.length === 0) {
        skippedCount++;
        continue;
      }

      for (const lang of langsNeeded) {
        const outPath = path.join(SITE_ROOT, lang, relPath);
        fs.mkdirSync(path.dirname(outPath), { recursive: true });

        console.log(`Translating ${relPath} -> ${lang} ...`);
        const translatedHtml = await translateHtmlFile(srcPath, relPath, lang, allRelPaths);
        fs.writeFileSync(outPath, translatedHtml);
      }

      if (langsNeeded.length === Object.keys(LANGUAGES).length) {
        cache[relPath] = currentHash;
      }
      translatedCount++;
    }
  } finally {
    saveCache(cache);
    console.log(
      `\nTranslated ${translatedCount} page(s), skipped ${skippedCount} unchanged page(s).`
    );
  }

  console.log("Injecting hreflang tags across all language versions...");
  injectHreflangTags(allRelPaths);

  console.log("Done. Translated files written under /<lang>/ folders.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
