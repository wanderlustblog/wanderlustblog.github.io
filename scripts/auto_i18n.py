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


def infer_blog_category(rel, title):
    text = f"{rel} {title}".lower()
    rules = [
        ("india", "India", ("india", "ladakh", "goa", "jaipur", "rajasthan", "kerala", "andaman", "agatti", "aizawl", "haridwar", "char-dham", "varanasi", "mumbai", "delhi", "upi")),
        ("europe", "Europe", ("europe", "paris", "france", "italy", "rome", "amalfi", "spain", "switzerland", "swiss", "austria", "hallstatt", "iceland", "greece", "albania", "belgrade", "faroe", "schengen", "norway")),
        ("asia", "Asia", ("japan", "kyoto", "tokyo", "bali", "indonesia", "thailand", "vietnam", "bhutan", "saudi", "asian", "maldives", "sri-lanka", "georgia")),
        ("africa", "Africa", ("africa", "morocco", "marrakech", "madagascar", "cape-town", "safari", "egypt", "kenya")),
        ("americas", "Americas", ("usa", "america", "brazil", "mexico", "patagonia", "peru", "canada", "national-park")),
        ("oceania", "Oceania", ("australia", "new-zealand", "fiji")),
        ("visa", "Visa Guide", ("visa", "passport", "etias")),
        ("business", "Business", ("advertise", "credit-card", "forex")),
    ]
    for cat, badge, words in rules:
        if any(w in text for w in words):
            return cat, badge
    return "tips", "Travel Guide"


def sync_blog_cards(en_files, en_cache):
    import datetime
    blog_index_path = os.path.join(REPO_ROOT, "blog.html")
    if not os.path.exists(blog_index_path):
        return
    with open(blog_index_path, "r", encoding="utf-8") as f:
        blog_html = f.read()

    marker_m = re.search(r'(<div\s+class=["\']g3["\']\s+id=["\']postsGrid["\']\s*>)', blog_html, re.I)
    if not marker_m:
        return

    new_cards = []
    today_str = datetime.date.today().strftime("%b %d, %Y")
    for rel in en_files:
        if not rel.startswith("blog/"):
            continue
        if rel in blog_html:
            continue
        post_html = en_cache.get(rel, "")
        t, d, h1 = extract_meta(post_html)
        card_title = h1 or (t.split("|")[0].strip() if t else rel)
        card_desc = d or "Read our latest travel guide and on-the-ground tips."
        img_m = re.search(r'<meta\s+property=["\']og:image["\']\s+content=["\']([^"\']+)["\']', post_html, re.I)
        if not img_m:
            img_m = re.search(r'<img[^>]+src=["\'](https?://[^"\']+)["\']', post_html, re.I)
        img_url = img_m.group(1) if img_m else "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=80"
        words = len(re.sub(r"<[^>]+>", " ", post_html).split())
        mins = max(3, min(18, round(words / 220)))
        cat, badge = infer_blog_category(rel, card_title)

        card = (
            f'\n    <article class="pcard" data-cat="{cat}" itemscope itemtype="https://schema.org/BlogPosting">\n'
            f'  <a href="{rel}">\n'
            f'    <div class="pcard-img">\n'
            f'      <img src="{html_lib.escape(img_url, quote=True)}" alt="{html_lib.escape(card_title, quote=True)}" loading="lazy" decoding="async" itemprop="image"/>\n'
            f'      <span class="cat-badge">{badge}</span>\n'
            f'    </div>\n'
            f'    <div class="pcard-body">\n'
            f'      <h3 itemprop="headline">{html_lib.escape(card_title, quote=False)}</h3>\n'
            f'      <p>{html_lib.escape(card_desc, quote=False)}</p>\n'
            f'      <div class="pmeta"><span itemprop="datePublished">{today_str}</span><span class="dot"></span><span>{mins} min</span></div>\n'
            f'    </div>\n'
            f'  </a>\n'
            f'</article>'
        )
        new_cards.append(card)

    if not new_cards:
        return

    cards_block = "".join(new_cards)
    idx = marker_m.end()
    updated_blog = blog_html[:idx] + cards_block + blog_html[idx:]
    with open(blog_index_path, "w", encoding="utf-8") as f:
        f.write(updated_blog)
    en_cache["blog.html"] = updated_blog
    print(f"Auto-added {len(new_cards)} new blog card(s) to blog.html.")

    # Sync new cards into all 11 localized blog.html files
    for lc in LANGS:
        loc_blog_path = os.path.join(REPO_ROOT, lc, "blog.html")
        if not os.path.exists(loc_blog_path):
            continue
        with open(loc_blog_path, "r", encoding="utf-8") as f:
            loc_html = f.read()
        lm = re.search(r'(<div\s+class=["\']g3["\']\s+id=["\']postsGrid["\']\s*>)', loc_html, re.I)
        if not lm:
            continue
        loc_cards = re.sub(r'href="(blog/[^"]+)"', rf'href="/{lc}/\1"', cards_block)
        loc_html = loc_html[:lm.end()] + loc_cards + loc_html[lm.end():]
        with open(loc_blog_path, "w", encoding="utf-8") as f:
            f.write(loc_html)


def sync_pages_manifest(en_files, en_cache):
    manifest_path = os.path.join(REPO_ROOT, "pages-manifest.json")
    pages = []
    for rel in en_files:
        t, _d, _h1 = extract_meta(en_cache.get(rel, ""))
        ptype = "blog" if rel.startswith("blog/") else ("visa" if rel.startswith("visa/") else "core")
        pages.append({"url": "" if rel == "index.html" else rel, "title": t or rel, "type": ptype})
    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump(pages, f, ensure_ascii=False, separators=(",", ":"))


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

    sync_blog_cards(en_files, en_cache)
    sync_pages_manifest(en_files, en_cache)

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
