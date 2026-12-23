# -*- coding: utf-8 -*-
"""Generate WordPress migration package data from the Kayan Media Next.js source of truth.

Run from anywhere:  python export_wordpress_package.py
Outputs:
  - redirects-map.csv (also copied to repo root)
  - wordpress-export/routes-inventory.csv
  - wordpress-export/posts-inventory.csv
  - wordpress-export/pages-inventory.csv
  - wordpress-export/portfolio-inventory.csv
  - wordpress-export/sitemap-urls.txt
  - wordpress-export/MANIFEST.json
"""
import csv, json, os, io, sys
from urllib.parse import quote

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
OUT = os.path.join(HERE, "wordpress-export")
os.makedirs(OUT, exist_ok=True)


def load(rel):
    with open(os.path.join(ROOT, rel), encoding="utf-8") as f:
        return json.load(f)


redirects = load("src/data/redirects.json")
seo = load("src/data/kayan-seo-routes.json")
posts = load("src/data/wp-snapshot/posts.json")
pages = load("src/data/wp-snapshot/pages.json")
portfolio_media = load("src/data/portfolio-media.json")
portfolio_details = load("src/data/portfolio-details.json")
blog_cards = load("src/data/blog-cards.json")
featured_posts = load("src/data/featured-posts.json")

redirect_map = {r["source"]: r for r in redirects}


def redirect_source_key(value):
    try:
        from urllib.parse import unquote
        value = unquote(value)
    except Exception:
        pass
    return "/" + value.strip("/") + "/"


REDIRECT_SOURCES = {redirect_source_key(s) for s in redirect_map}


def is_redirected(path):
    return redirect_source_key(path) in REDIRECT_SOURCES


def write_csv(path, header, rows):
    with open(path, "w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(header)
        w.writerows(rows)


# 1) Redirects CSV (from, to, status)
redir_rows = [[r["source"], r["destination"], r["statusCode"]] for r in redirects]
write_csv(os.path.join(HERE, "redirects-map.csv"), ["old_path", "new_path", "status"], redir_rows)
write_csv(os.path.join(ROOT, "redirects-map.csv"), ["old_path", "new_path", "status"], redir_rows)

# 2) Routes inventory (official 277 routes + newly added pages)
SITEMAP_EXCLUDED = {"عن-كيان-ميديا", "about-us", "our-services-2", "فريق-العمل", "أعمالنا", "التسويق-الالكتروني"}
NEW_PAGES = [
    ("أنظمة-erp-و-crm", "خدمة جديدة: أنظمة ERP و CRM"),
    ("استضافة-مواقع-ودعم-فني", "خدمة جديدة: الاستضافة والدعم الفني"),
    ("الأسئلة-الشائعة", "صفحة جديدة: الأسئلة الشائعة"),
    ("طلب-عرض-سعر", "صفحة جديدة: أداة طلب عرض سعر"),
    ("سياسة-الخصوصية", "صفحة جديدة: سياسة الخصوصية"),
]


def route_row(group, path, title, in_sitemap=True):
    p = "/" + path.strip("/") + "/"
    r = redirect_map.get(p)
    status = r["statusCode"] if r else 200
    target = r["destination"] if r else ""
    in_sitemap = bool(in_sitemap) and not is_redirected(path)
    return [group, path, title, status, target, "نعم" if in_sitemap else "لا"]


rows = []
for x in seo["pages"]:
    rows.append(route_row("page", x["path"], x.get("title", ""), x["path"] not in SITEMAP_EXCLUDED))
for x in seo["demoPages"]:
    rows.append(route_row("demo/porto", x["path"], x.get("title", ""), False))
for x in seo["portfolio"]:
    rows.append(route_row("portfolio", x["path"], x.get("title", ""), True))
for x in seo["posts"]:
    rows.append(route_row("post", x["path"], x.get("title", ""), x["path"] not in SITEMAP_EXCLUDED))
for p, t in NEW_PAGES:
    rows.append(route_row("new-page", p, t, True))
write_csv(os.path.join(OUT, "routes-inventory.csv"), ["group", "route", "title", "status", "redirect_to", "in_sitemap"], rows)

# 3) Posts inventory (142 archived posts; 141 listed publicly because التسويق-الالكتروني 301-redirects)
post_rows = []
for x in seo["posts"]:
    e = posts.get(x["path"], {})
    p = "/" + x["path"].strip("/") + "/"
    card = blog_cards.get(x["path"], {})
    post_rows.append([
        x["path"], e.get("title", x.get("title", "")), e.get("date", ""), e.get("modified", ""),
        e.get("wordCount", ""), card.get("image", ""), e.get("sourceUrl", ""),
        redirect_map.get(p, {}).get("destination", ""),
    ])
write_csv(
    os.path.join(OUT, "posts-inventory.csv"),
    ["slug", "title", "date", "modified", "word_count", "card_image", "source_url", "redirect_to"],
    post_rows,
)

# 4) Pages inventory (38 snapshot pages + 36 indexed pages status)
page_rows = []
for slug, e in pages.items():
    p = "/" + slug.strip("/") + "/"
    indexed = any(x["path"] == slug for x in seo["pages"])
    page_rows.append([
        slug, e.get("title", ""), e.get("wordCount", ""), len(e.get("html", "") or ""),
        "نعم" if indexed else "لا", redirect_map.get(p, {}).get("destination", ""), e.get("sourceUrl", ""),
    ])
write_csv(
    os.path.join(OUT, "pages-inventory.csv"),
    ["slug", "title", "word_count", "html_chars", "indexed_official", "redirect_to", "source_url"],
    page_rows,
)

# 5) Portfolio inventory (59 projects with sector/market/scope/highlight)
port_rows = []
for x in seo["portfolio"]:
    d = portfolio_details.get(x["path"], {})
    media = next((m for m in portfolio_media if m["path"] == x["path"]), {})
    port_rows.append([
        x["path"], x.get("title", media.get("title", "")), media.get("liveUrl", ""), media.get("image", ""),
        d.get("sector", ""), d.get("market", ""), d.get("scope", ""), d.get("highlight", ""),
        "نعم" if d.get("featured") else "لا",
    ])
write_csv(
    os.path.join(OUT, "portfolio-inventory.csv"),
    ["path", "title", "live_url", "local_image", "sector", "market", "scope", "highlight", "featured"],
    port_rows,
)

# 6) Sitemap URLs (mirrors src/app/sitemap.ts)
base = "https://kayanmedia.com"
urls = [f"{base}/"]
for p, _ in NEW_PAGES:
    urls.append(f"{base}/" + "/".join(quote(seg, safe="") for seg in p.split("/")) + "/")
for x in seo["pages"]:
    if x["path"] in SITEMAP_EXCLUDED or is_redirected(x["path"]):
        continue
    urls.append(f"{base}/" + "/".join(quote(seg, safe="") for seg in x["path"].split("/")) + "/")
for x in seo["portfolio"]:
    if is_redirected(x["path"]):
        continue
    urls.append(f"{base}/" + "/".join(quote(seg, safe="") for seg in x["path"].split("/")) + "/")
listed_posts = [
    x for x in seo["posts"]
    if x["path"] not in SITEMAP_EXCLUDED and not is_redirected(x["path"])
]
for x in listed_posts:
    urls.append(f"{base}/" + "/".join(quote(seg, safe="") for seg in x["path"].split("/")) + "/")
blog_total_pages = max(1, -(-len(listed_posts) // 12))
for page_no in range(2, blog_total_pages + 1):
    urls.append(f"{base}/" + "/".join(quote(seg, safe="") for seg in ["أفضل-شركات-تصميم-مواقع-انترنت", "page", str(page_no)]) + "/")
seen = set(); sitemap = []
for u in urls:
    if u not in seen:
        seen.add(u); sitemap.append(u)
with open(os.path.join(OUT, "sitemap-urls.txt"), "w", encoding="utf-8", newline="\n") as f:
    f.write("\n".join(sitemap) + "\n")

# 7) Manifest summary
images_root = os.path.join(ROOT, "public", "images")
img_files = []
for dp, _, fs in os.walk(images_root):
    for fn in fs:
        img_files.append(os.path.join(dp, fn))
missing_details = [k for k, v in portfolio_details.items() if not (v.get("sector") and v.get("market") and v.get("scope"))]
missing_highlight = [k for k, v in portfolio_details.items() if not v.get("highlight")]
manifest = {
    "source_repo_root": ROOT,
    "official_routes_total": len(seo["pages"]) + len(seo["demoPages"]) + len(seo["portfolio"]) + len(seo["posts"]),
    "redirects_301": len(redirects),
    "sitemap_urls": len(sitemap),
    "posts_archived": len(posts),
    "posts_listed_in_blog": len(seo["posts"]) - 1,
    "pages_snapshot": len(pages),
    "pages_indexed_official": len(seo["pages"]),
    "portfolio_projects": len(seo["portfolio"]),
    "portfolio_with_metadata": len(portfolio_details) - len(missing_details),
    "portfolio_with_highlight": len(portfolio_details) - len(missing_highlight),
    "portfolio_missing_metadata": missing_details,
    "portfolio_missing_highlight": missing_highlight,
    "images_total_files": len(img_files),
    "images_breakdown": {
        "wp": len(os.listdir(os.path.join(images_root, "wp"))),
        "projects": len(os.listdir(os.path.join(images_root, "projects"))),
        "services": len(os.listdir(os.path.join(images_root, "services"))),
        "root": len([x for x in os.listdir(images_root) if os.path.isfile(os.path.join(images_root, x))]),
    },
    "featured_home_posts": len(featured_posts),
    "notes": [
        "جميع التحويلات 301 مصدرها الوحيد src/data/redirects.json وتنفذ عبر src/middleware.ts.",
        "6 مشاريع في سابقة الأعمال بانتظار بيانات القطاع/السوق/نطاق العمل من الشركة (PROJECTS_CONTENT_GAPS.csv).",
        f"معرض الصور الإضافي والأرقام الموثقة لكل المشاريع ({len(seo['portfolio'])}) بانتظار توريدها من الشركة قبل إضافتها في ووردبريس.",
        "المقال التسويق-الالكتروني مؤرشف ضمن 142 لكنه 301 إلى صفحة خدمة التسويق، لذلك القائمة العامة تعرض 141 مقالاً.",
        "مواقع-تعريفية صفحة 200 ومضافة لخريطة الموقع وموصولة من أعلى صفحة خدماتنا.",
    ],
}
with open(os.path.join(OUT, "MANIFEST.json"), "w", encoding="utf-8") as f:
    json.dump(manifest, f, ensure_ascii=False, indent=2)

print(json.dumps({k: manifest[k] for k in ["official_routes_total", "redirects_301", "sitemap_urls", "posts_archived", "pages_snapshot", "portfolio_projects", "portfolio_with_metadata", "portfolio_with_highlight", "images_total_files"]}, ensure_ascii=False, indent=2))
