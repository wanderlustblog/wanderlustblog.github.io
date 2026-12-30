#!/usr/bin/env python3
"""
Automatically ensures every English HTML page has canonical + all 13 hreflang
alternate tags + SEO/speed hints + /i18n-client.js, and generates any missing
localized copies under /<lang>/ with pre-translated title, description, and H1.
"""

import html as html_lib
import json
import os
import re
import urllib.parse
import urllib.request

SITE_URL = "https://wanderlustblog.github.io"
REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

LANGS = ["af", "ar", "bn", "fr", "de", "pt", "ro", "ru", "es", "tr", "ms"]
ALL_LANGS = ["en"] + LANGS
LOCALES = {
    "en": "en_US", "af": "af_ZA", "ar": "ar_AR", "bn": "bn_BD",
    "fr": "fr_FR", "de": "de_DE", "pt": "pt_BR", "ro": "ro_RO",
    "ru": "ru_RU", "es": "es_ES", "tr": "tr_TR", "ms": "ms_MY",
}

EXCLUDE_FILENAMES = {"sidemap.html", "404.html", "admin.html"}
EXCLUDE_PREFIXES = ("google", "yandex_", "pinterest-", "bing", "BingSiteAuth")
EXCLUDE_DIRS = {".git", ".github", "node_modules", "scripts", "images", "videos", *LANGS}

PERF_TAGS = (
    '  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>\n'
    '  <link rel="preconnect" href="https://images.unsplash.com" crossorigin/>\n'
    '  <link rel="dns-prefetch" href="https://translate.googleapis.com"/>'
)


def find_english_html_files():
    found = []
    for dirpath, dirnames, filenames in os.walk(REPO_ROOT):
        dirnames[:] = [d for d in dirnames if d not in EXCLUDE_DIRS and not d.startswith(".")]
        for fname in filenames:
            if not fname.endswith(".html"):
                continue
            if fname in EXCLUDE_FILENAMES or fname.startswith(EXCLUDE_PREFIXES):
                continue
            rel_dir = os.path.relpath(dirpath, REPO_ROOT)
            rel = fname if rel_dir == "." else f"{rel_dir}/{fname}"
            found.append(rel.replace(os.sep, "/"))
    return sorted(found)


def translate_batch(strings, target_lang):
    out = {}
    clean_list = [s for s in dict.fromkeys(strings) if s]
    if not clean_list:
        return out
    sep = "\n|||WL_M|||\n"
    for i in range(0, len(clean_list), 15):
        batch = clean_list[i:i + 15]
        q = urllib.parse.quote(sep.join(batch))
        url = f"https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl={target_lang}&dt=t&q={q}"
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(req, timeout=20) as resp:
                data = json.loads(resp.read().decode("utf-8"))
            joined = "".join(part[0] for part in data[0] if part and part[0])
            parts = re.split(r"\s*\|\|\|\s*WL_M\s*\|\|\|\s*", joined)
            if len(parts) == len(batch):
                for src, tr in zip(batch, parts):
                    out[src] = tr.strip()
        except Exception:
            pass
    return out


def build_hreflang_block(rel):
    en_url = f"{SITE_URL}/" if rel == "index.html" else f"{SITE_URL}/{rel}"
    lines = []
    for lc in ALL_LANGS:
        if lc == "en":
            u = en_url
        elif rel == "index.html":
            u = f"{SITE_URL}/{lc}/"
        else:
            u = f"{SITE_URL}/{lc}/{rel}"
        lines.append(f'  <link rel="alternate" hreflang="{lc}" href="{u}"/>')
    lines.append(f'  <link rel="alternate" hreflang="x-default" href="{en_url}"/>')
    return "\n".join(lines)


def ensure_english_seo(rel, raw):
    en_url = f"{SITE_URL}/" if rel == "index.html" else f"{SITE_URL}/{rel}"
    needs_update = (
        'hreflang="x-default"' not in raw
        or "/i18n-client.js" not in raw
        or 'rel="canonical"' not in raw
        or 'http-equiv="content-language"' not in raw
    )
    if not needs_update:
        return raw, False

    s = re.sub(r'\s*<link\s+rel=["\']alternate["\']\s+hreflang=["\'][^"\']+["\'][^>]*>\s*', "\n", raw, flags=re.I)
    s = re.sub(r'\s*<script\s+src=["\']/i18n-client\.js["\'][^>]*></script>\s*', "\n", s, flags=re.I)
    s = re.sub(r'\s*<meta\s+http-equiv=["\']content-language["\'][^>]*>\s*', "\n", s, flags=re.I)
    s = re.sub(
        r'\s*<link\s+rel=["\'](?:preconnect|dns-prefetch)["\']\s+href=["\']https://(?:fonts\.gstatic\.com|images\.unsplash\.com|translate\.googleapis\.com)["\'][^>]*>\s*',
        "\n", s, flags=re.I,
    )

    if 'rel="canonical"' not in s:
        s = re.sub(r"(<head[^>]*>)", rf'\1\n  <link rel="canonical" href="{en_url}"/>', s, count=1, flags=re.I)

    s = re.sub(r"(<head[^>]*>)", rf'\1\n  <meta http-equiv="content-language" content="en"/>\n{PERF_TAGS}', s, count=1, flags=re.I)
    s = re.sub(r"</head>", f"{build_hreflang_block(rel)}\n</head>", s, count=1, flags=re.I)
    s = re.sub(r"</body>", '  <script src="/i18n-client.js" defer></script>\n</body>', s, count=1, flags=re.I)
    s = re.sub(r"<img\b(?![^>]*\bloading=)([^>]*)>", r'<img loading="lazy" decoding="async"\1>', s, flags=re.I)
    return s, True


def extract_meta(html):
    t = d = h1 = ""
    m = re.search(r"<title>(.*?)</title>", html, re.I | re.S)
    if m:
        t = html_lib.unescape(re.sub(r"\s+", " ", m.group(1)).strip())
    m = re.search(r'<meta\s+name=["\']description["\']\s+content=(["\'])(.*?)\1', html, re.I | re.S)
    if m:
        d = html_lib.unescape(re.sub(r"\s+", " ", m.group(2)).strip())
    m = re.search(r"<h1[^>]*>([^<]+)</h1>", html, re.I | re.S)
    if m:
        h1 = html_lib.unescape(re.sub(r"\s+", " ", m.group(1)).strip())
    return t, d, h1


def build_localized_html(en_html, rel, lc, tr_map, meta):
    lang_url = f"{SITE_URL}/{lc}/" if rel == "index.html" else f"{SITE_URL}/{lc}/{rel}"
    sub_dir = rel.rsplit("/", 1)[0] if "/" in rel else ""

    s = en_html
    s = re.sub(
        r'((?:href|src|poster)=["\'])\.\./(favicon\.svg|logo\.svg|hero-poster\.jpg|hero-video\.mp4|testi-video\.mp4|visa-video\.mp4|images/|videos/)',
        r"\1/\2", s,
    )
    s = re.sub(
        r'((?:href|src|poster)=["\'])(favicon\.svg|logo\.svg|hero-poster\.jpg|hero-video\.mp4|testi-video\.mp4|visa-video\.mp4|images/|videos/)',
        r"\1/\2", s,
    )

    if lc == "ar":
        s = re.sub(r'<html\s+lang=["\'][^"\']*["\']([^>]*)>', r'<html lang="ar" dir="rtl"\1>', s, count=1, flags=re.I)
    else:
        s = re.sub(r'<html\s+lang=["\'][^"\']*["\']', f'<html lang="{lc}"', s, count=1, flags=re.I)

    s = re.sub(r'<meta\s+http-equiv=["\']content-language["\']\s+content=["\'][^"\']*["\']', f'<meta http-equiv="content-language" content="{lc}"', s, count=1, flags=re.I)
    s = re.sub(r'(<link\s+rel=["\']canonical["\']\s+href=["\'])[^"\']*(["\'])', rf"\1{lang_url}\2", s, count=1, flags=re.I)
    s = re.sub(r'(<meta\s+property=["\']og:url["\']\s+content=["\'])[^"\']*(["\'])', rf"\1{lang_url}\2", s, count=1, flags=re.I)
    s = re.sub(r'(<meta\s+property=["\']og:locale["\']\s+content=["\'])[^"\']*(["\'])', rf"\1{LOCALES[lc]}\2", s, count=1, flags=re.I)

    def rewrite_a(m):
        pre, href, post = m.group(1), m.group(2), m.group(3)
        if re.match(r"^(https?:|mailto:|tel:|javascript:|#|/)", href, re.I):
            return m.group(0)
        if href.startswith("../"):
            target = href[3:]
            if target in ("", "index.html"):
                return f"{pre}/{lc}/{post}"
            return f"{pre}/{lc}/{target}{post}"
        if sub_dir and not re.match(r"^(index\.html|blog\.html|visa\.html|about\.html|contact\.html|thank-you\.html|sidemap\.html|blog/|visa/)", href):
            return f"{pre}/{lc}/{sub_dir}/{href}{post}"
        if href == "index.html":
            return f"{pre}/{lc}/{post}"
        return f"{pre}/{lc}/{href}{post}"

    s = re.sub(r'(<a\b[^>]*?\bhref=["\'])([^"\']+)(["\'])', rewrite_a, s, flags=re.I)

    t, d, h1 = meta
    if t and t in tr_map:
        tr_t = html_lib.escape(tr_map[t], quote=True)
        s = re.sub(r"<title>.*?</title>", lambda _m: f"<title>{tr_t}</title>", s, count=1, flags=re.I | re.S)
        s = re.sub(r'(<meta\s+property=["\']og:title["\']\s+content=["\'])[^"\']*(["\'])', lambda m: f"{m.group(1)}{tr_t}{m.group(2)}", s, count=1, flags=re.I)
        s = re.sub(r'(<meta\s+name=["\']twitter:title["\']\s+content=["\'])[^"\']*(["\'])', lambda m: f"{m.group(1)}{tr_t}{m.group(2)}", s, count=1, flags=re.I)
    if d and d in tr_map:
        tr_d = html_lib.escape(tr_map[d], quote=True)
        s = re.sub(r'(<meta\s+name=["\']description["\']\s+content=["\'])[^"\']*(["\'])', lambda m: f"{m.group(1)}{tr_d}{m.group(2)}", s, count=1, flags=re.I)
        s = re.sub(r'(<meta\s+property=["\']og:description["\']\s+content=["\'])[^"\']*(["\'])', lambda m: f"{m.group(1)}{tr_d}{m.group(2)}", s, count=1, flags=re.I)
        s = re.sub(r'(<meta\s+name=["\']twitter:description["\']\s+content=["\'])[^"\']*(["\'])', lambda m: f"{m.group(1)}{tr_d}{m.group(2)}", s, count=1, flags=re.I)
    if h1 and h1 in tr_map:
        tr_h = html_lib.escape(tr_map[h1], quote=False)
        s = re.sub(r"(<h1[^>]*>)[^<]+(</h1>)", lambda m: f"{m.group(1)}{tr_h}{m.group(2)}", s, count=1, flags=re.I)

    s = re.sub(r'("@type":"(?:WebSite|WebPage|BlogPosting|Article)")(?![^}]*"inLanguage")', rf'\1,"inLanguage":"{lc}"', s, flags=re.I)
    return s


def main():
    en_files = find_english_html_files()
    missing_jobs = []
    en_cache = {}

    for rel in en_files:
        fp = os.path.join(REPO_ROOT, rel.replace("/", os.sep))
        with open(fp, "r", encoding="utf-8") as f:
            raw = f.read()
        updated, changed = ensure_english_seo(rel, raw)
        if changed:
            with open(fp, "w", encoding="utf-8") as f:
                f.write(updated)
            print(f"Updated English SEO/hreflang: {rel}")

        en_cache[rel] = updated
        for lc in LANGS:
            loc_fp = os.path.join(REPO_ROOT, lc, rel.replace("/", os.sep))
            if not os.path.exists(loc_fp):
                missing_jobs.append((rel, lc, loc_fp))

    if not missing_jobs:
        print("All localized pages are up to date.")
        return

    by_lang = {}
    meta_by_rel = {}
    for rel, lc, loc_fp in missing_jobs:
        if rel not in meta_by_rel:
            meta_by_rel[rel] = extract_meta(en_cache[rel])
        by_lang.setdefault(lc, []).append((rel, loc_fp))

    for lc, items in by_lang.items():
        strings = []
        for rel, _ in items:
            strings.extend(x for x in meta_by_rel[rel] if x)
        tr_map = translate_batch(strings, lc)
        for rel, loc_fp in items:
            os.makedirs(os.path.dirname(loc_fp), exist_ok=True)
            loc_html = build_localized_html(en_cache[rel], rel, lc, tr_map, meta_by_rel[rel])
            with open(loc_fp, "w", encoding="utf-8") as f:
                f.write(loc_html)
        print(f"Generated {len(items)} missing /{lc}/ pages.")


if __name__ == "__main__":
    main()
