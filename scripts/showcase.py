#!/usr/bin/env python3
"""Aset galeri tema & template untuk landing page (`public/showcase/` + `src/constants/showcase.ts`).

Sumber gambar = render aplikasi booth (bukan mockup):
  - tema   : ../fotobox-app/build/shots/srv_<slug>_<landscape|portrait>.png
             (E2E_PIXEL_RATIO=1 … flutter test tool/render_server_themes_test.dart)
  - template: ../fotobox-app/build/shots/tpl_srv_<id>.png
             (E2E_PHOTOS=<folder foto contoh> … flutter test tool/render_templates_test.dart)
             Foto contoh = 4 pose pasangan fiktif buatan AI (Gemini), latar peach — sumber di
             public/showcase/template/CREDITS.txt; file ada di fotobox-service/data/sample-photos/contoh-*.jpg.
Data (nama, kategori, format) dari API admin server lokal.

Pakai: ADMIN_TOKEN=… python3 scripts/showcase.py [--api http://127.0.0.1:8090]
"""
import argparse
import json
import os
import urllib.request

from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..")
SHOTS = os.path.join(ROOT, "..", "fotobox-app", "build", "shots")
OUT = os.path.join(ROOT, "public", "showcase")
TS = os.path.join(ROOT, "src", "constants", "showcase.ts")

# Urutan kategori di galeri (slug template_categories).
CAT_ORDER = ["umum", "wedding", "ulang-tahun", "wisuda", "corporate", "pesta", "imut", "retro", "koboi", "koran",
             "lebaran", "natal-tahun-baru"]
FORMAT_LABEL = {"strip_2x6": "Strip 2×6", "4r_portrait": "4R", "4r_landscape": "4R mendatar",
                "5x7_portrait": "5×7", "5x7_landscape": "5×7 mendatar", "6x8_portrait": "6×8",
                "6x8_landscape": "6×8 mendatar"}


def get(api, path, token):
    r = urllib.request.Request(api.rstrip("/") + "/api/v1" + path, headers={"Authorization": f"Bearer {token}"})
    return json.load(urllib.request.urlopen(r, timeout=30))["data"]


def save(src, dst, width):
    im = Image.open(src).convert("RGB")
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(dst, "WEBP", quality=82, method=6)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--api", default="http://127.0.0.1:8090")
    a = ap.parse_args()
    token = os.environ["ADMIN_TOKEN"]
    os.makedirs(os.path.join(OUT, "tema"), exist_ok=True)
    os.makedirs(os.path.join(OUT, "template"), exist_ok=True)
    cats = {c["slug"]: c["name"] for c in get(a.api, "/admin/template-categories", token)["categories"]}

    themes = []
    for t in get(a.api, "/admin/themes", token)["themes"]:
        src = os.path.join(SHOTS, f"srv_{t['slug']}_landscape.png")
        if not t.get("ready") or not t.get("active") or not os.path.exists(src):
            continue
        save(src, os.path.join(OUT, "tema", f"{t['slug']}.webp"), 960)
        portrait = os.path.join(SHOTS, f"srv_{t['slug']}_portrait.png")
        if os.path.exists(portrait):
            save(portrait, os.path.join(OUT, "tema", f"{t['slug']}-p.webp"), 540)
        cat = (t.get("categories") or [{}])[0].get("slug", "umum")
        themes.append({"slug": t["slug"], "name": t["name"], "category": cat if cat in cats else "umum",
                       "description": t.get("description") or ""})
    themes.sort(key=lambda t: (CAT_ORDER.index(t["category"]) if t["category"] in CAT_ORDER else 99, t["name"]))

    templates = []
    for t in get(a.api, "/admin/templates?per_page=100", token)["templates"]:
        src = os.path.join(SHOTS, f"tpl_srv_{t['id']}.png")
        # Hanya template katalog (nama "Judul · Format" dari fotobox-service/scripts/template_catalog.py).
        if not t.get("active") or not os.path.exists(src) or not t.get("categories") or " · " not in t["name"]:
            continue
        slug = t["id"]
        save(src, os.path.join(OUT, "template", f"{slug}.webp"), 520)
        templates.append({"id": slug, "name": t["name"].split(" · ")[0], "format": FORMAT_LABEL.get(t["format"], t["format"]),
                          "photos": len(t["slots"]), "category": t["categories"][0]["slug"]})
    templates.sort(key=lambda t: (CAT_ORDER.index(t["category"]) if t["category"] in CAT_ORDER else 99, t["format"]))

    used = {t["category"] for t in themes} | {t["category"] for t in templates}
    categories = [{"slug": s, "name": cats[s]} for s in CAT_ORDER if s in used and s in cats]
    ts = (
        "/**\n * Galeri tema booth & template cetak di landing page. DIBUAT OTOMATIS oleh `scripts/showcase.py`\n"
        " * (gambar = render aplikasi booth di `public/showcase/`). Jangan diubah manual — jalankan ulang skripnya.\n */\n\n"
        "export type ShowcaseCategory = { slug: string; name: string };\n"
        "export type ShowcaseTheme = { slug: string; name: string; category: string; description: string };\n"
        "export type ShowcaseTemplate = { id: string; name: string; format: string; photos: number; category: string };\n\n"
        f"export const showcaseCategories: ShowcaseCategory[] = {json.dumps(categories, ensure_ascii=False, indent=2)};\n\n"
        f"export const showcaseThemes: ShowcaseTheme[] = {json.dumps(themes, ensure_ascii=False, indent=2)};\n\n"
        f"export const showcaseTemplates: ShowcaseTemplate[] = {json.dumps(templates, ensure_ascii=False, indent=2)};\n"
    )
    open(TS, "w").write(ts)
    print(f"{len(themes)} tema, {len(templates)} template, {len(categories)} kategori")


if __name__ == "__main__":
    main()
