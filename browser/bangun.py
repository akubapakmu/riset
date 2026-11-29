"""Bangun panduan HTML lokal. Daftarkan halaman dan urutan baca di halaman.json."""
from html import escape
import json
from pathlib import Path
import re
from string import Template
import unicodedata
from urllib.parse import urlsplit

from bs4 import BeautifulSoup
import markdown
from modul_ifp import render_library

OUT = Path(__file__).resolve().parent
ROOT = OUT.parent
config = json.loads((OUT / "halaman.json").read_text(encoding="utf-8"))
pages = config["halaman"]
by_id = {page["id"]: page for page in pages}
by_source = {page["berkas"]: page for page in pages}
by_url = {page["alamat"]: page for page in pages}
topics = config["topik"]
shell = Template((OUT / "templates" / "application-shell-06.html").read_text(encoding="utf-8"))

if not len(by_id) == len(by_source) == len(by_url) == len(pages):
    raise ValueError("ID, berkas sumber, dan alamat halaman harus unik.")
for page in pages:
    if page.get("topik") and page["topik"] not in topics:
        raise ValueError(f'Topik belum terdaftar: {page["topik"]}')


def slug(title):
    ascii_title = unicodedata.normalize("NFKD", title).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", ascii_title.lower()).strip("-") or "bagian"


def link(page, title=None, attrs=""):
    return f'<a href="{escape(page["alamat"])}"{attrs}>{escape(title or page["judul"])}</a>'


def sidebar_for(current):
    def entry(page):
        active = ' aria-current="page"' if page is current else ""
        return link(page, attrs=active)

    groups = []
    for topic_id, label in topics.items():
        entries = [page for page in pages if page.get("topik") == topic_id]
        if not entries:
            continue
        opened = " open" if current in entries else ""
        menu = "".join(entry(page) for page in entries)
        groups.append(f'<details class="side-group"{opened}><summary>{escape(label)}</summary><div class="menu-sub">{menu}</div></details>')
    return entry(by_id["ringkasan"]) + "".join(groups) + entry(by_id["riwayat-riset"])


def convert_links(doc):
    for anchor in doc.find_all("a", href=True):
        address = urlsplit(anchor["href"])
        if not address.netloc and address.path in by_source:
            fragment = "#" + address.fragment if address.fragment else ""
            anchor["href"] = by_source[address.path]["alamat"] + fragment
        elif address.path.lower().endswith((".md", ".markdown")):
            if not address.netloc:
                raise ValueError(f'Berkas belum terdaftar: {address.path}')
            anchor.unwrap()


def index_sections(doc, page, search_index):
    toc = []
    section = None
    used = set()
    for element in doc.find_all(recursive=False):
        heading = element.name in ("h2", "h3")
        if section is None or heading:
            name = element.get_text(" ", strip=True) if heading else "Pengantar"
            anchor = slug(name)
            while anchor in used:
                anchor += "-2"
            used.add(anchor)
            element["id"] = anchor
            section = {"chapter": page["judul"], "title": name, "href": page["alamat"] + "#" + anchor, "body": ""}
            search_index.append(section)
            if heading:
                toc.append(f'<a href="#{anchor}">{escape(name)}</a>')
        if element.name == "details" and "ifp-concept" in element.get("class", []):
            search_index.append({"chapter": page["judul"], "title": element.summary.strong.get_text(" ", strip=True),
                                 "href": page["alamat"] + "#" + element["id"],
                                 "body": element.select_one(".ifp-method").get_text(" ", strip=True)})
            for reference in element.select("details.ifp-reference"):
                search_index.append({"chapter": page["judul"], "title": reference.summary.strong.get_text(" ", strip=True),
                                     "href": page["alamat"] + "#" + reference["id"],
                                     "body": reference.get_text(" ", strip=True)})
        elif element.name == "details" and {"module-detail", "curriculum-case"}.intersection(element.get("class", [])):
            title = element.summary.get_text(" ", strip=True)
            search_index.append({"chapter": page["judul"], "title": title,
                                 "href": page["alamat"] + "#" + element["id"],
                                 "body": element.get_text(" ", strip=True)})
        elif page["jenis"] == "katalog" and element.name == "table":
            for row in element.select("tbody tr"):
                title = row.select_one("a").get_text(" ", strip=True)
                anchor = "game-" + slug(title)
                while anchor in used:
                    anchor += "-2"
                used.add(anchor)
                row["id"] = anchor
        else:
            section["body"] += " " + element.get_text(" ", strip=True)
    return toc


def wrap_tables(doc):
    for table in doc.find_all("table"):
        columns = table.select("thead th")
        label = "Tabel " + ", ".join(cell.get_text(" ", strip=True) for cell in columns)
        table.wrap(doc.new_tag("div", attrs={"class": "table-wrap", "tabindex": "0", "role": "region", "aria-label": label}))
        for cell in columns:
            cell["scope"] = "col"


def add_curriculum_cases(doc, filename):
    records = json.loads((ROOT / filename).read_text(encoding="utf-8"))
    provinces = {case["provinsi"] for case in records}
    counts = " · ".join(f'{sum(case["jenjang"] == level for case in records)} {level}' for level in ("SD", "MI", "SMP"))
    doc.find(id="cakupan-kosp").string = f"{len(records)} praktik di {len(provinces)} provinsi · {counts}"
    slot = doc.find(id="daftar-kasus-kosp")
    entries = []
    for record in sorted(records, key=lambda item: (item["provinsi"], item["sekolah"], item["id"])):
        item = {key: escape(value) for key, value in record.items()}
        entries.append(
            f'<details class="curriculum-case" id="kasus-kosp-{item["id"]}"'
            f' data-jenjang="{item["jenjang"]}" data-provinsi="{item["provinsi"]}"'
            f' data-tema="{item["tema"]}">'
            f'<summary><strong>{item["sekolah"]}</strong><small>'
            f'{item["jenjang"]} · {item["wilayah"]}, {item["provinsi"]} · {item["tema"]}</small></summary>'
            f'<p class="curriculum-date">{item["waktu"]}</p><p>{item["praktik"]}</p>'
            f'<p><strong>Bukti publik.</strong> {item["bukti"]}</p>'
            f'<p><strong>Opsi adaptasi.</strong> {item["adaptasi"]}</p>'
            f'<p><a href="{item["url"]}">{item["sumber"]}</a></p></details>'
        )
    cards = BeautifulSoup("".join(entries), "html.parser")
    slot.replace_with(*list(cards.contents))


def game_id(source):
    return urlsplit(source).path.rstrip("/").removeprefix("/game-")


def link_game_profiles(doc):
    profile_page = by_id["rincian-permainan"]["alamat"]
    for row in doc.select("tbody tr"):
        title = row.find("a")
        source = title["href"]
        row["data-sumber"] = urlsplit(source).hostname
        title["href"] = profile_page + "#profil-" + game_id(source)


def add_directories(doc):
    directory = doc.find(id="daftar-halaman")
    if directory:
        directory.contents.clear()
        options = "".join(f'<option value="{key}">{escape(label)}</option>' for key, label in topics.items())
        items = []
        for page in pages:
            if page.get("topik"):
                summary = escape(page.get("uraian", ""))
                items.append(f'<li data-group="{page["topik"]}">{link(page)}{summary}</li>')
        fragment = """<div class="filters"><label>Cari halaman <input type="search" id="filter-text" placeholder="Judul atau ringkasan"></label>
<label>Topik <select id="filter-group"><option value="">Semua topik</option>""" + options + """</select></label>
<span role="status" id="filter-status"></span></div><ul class="directory">""" + "".join(items) + "</ul>"
        directory.append(BeautifulSoup(fragment, "html.parser"))

    history = doc.find(id="daftar-tahap")
    if history:
        stages = sorted((page for page in pages if page.get("tahap")), key=lambda page: page["tahap"])
        items = "".join(f'<li value="{page["tahap"]}">{link(page)}. {escape(page.get("uraian", ""))}</li>' for page in stages)
        history.append(BeautifulSoup(f"<ol>{items}</ol>", "html.parser"))


def starter_cards(toc):
    cards = []
    for card in config["mulai"]:
        label = f'<strong>{escape(card["judul"])}</strong>'
        summary = f'<span>{escape(card["uraian"])}</span><span class="card-arrow" aria-hidden="true">→</span>'
        cards.append(f'<a href="{by_id[card["id"]]["alamat"]}">{label}{summary}</a>')
    toc.insert(0, '<a href="#mulai-membaca">Mulai membaca</a>')
    return '<section class="recommended" id="mulai-membaca"><h2>Mulai membaca</h2><div>' + "".join(cards) + "</div></section>"


def neighbors_for(page):
    topic = page.get("topik")
    if not topic:
        return ""
    related = [item for item in pages if item.get("topik") == topic]
    index = related.index(page)
    links = []
    for position, label in ((index-1, "Sebelumnya"), (index+1, "Berikutnya")):
        if 0 <= position < len(related):
            other = related[position]
            links.append(f'<a href="{other["alamat"]}"><small>{label}</small><strong>{escape(other["judul"])}</strong></a>')
    return "".join(links)


search_index = []
rendered = []
for page in pages:
    source = (ROOT / page["berkas"]).read_text(encoding="utf-8-sig")
    doc = BeautifulSoup(markdown.markdown(source, extensions=["tables", "sane_lists"]), "html.parser")
    heading = doc.h1
    title = heading.get_text(" ", strip=True).split(" — ", 1)[-1]
    heading.decompose()
    subtitle = doc.p.extract().get_text(" ", strip=True)
    date = page.get("diperiksa")
    if date:
        subtitle = f"{subtitle} · Diperiksa {date}"
    stage = f'Tahap {page["tahap"]}' if page.get("tahap") else ""
    metadata = " · ".join(part for part in (stage, subtitle) if part)
    if page.get("data_kasus"):
        add_curriculum_cases(doc, page["data_kasus"])
    if page["jenis"] == "profil-game":
        render_library(doc, ROOT)
    convert_links(doc)
    toc = index_sections(doc, page, search_index)
    if page["jenis"] == "katalog":
        link_game_profiles(doc)
    wrap_tables(doc)
    add_directories(doc)
    home = page["jenis"] == "beranda"
    topic = topics.get(page.get("topik"))
    breadcrumb = f'<span>{escape(topic)}</span><span aria-hidden="true">/</span>' if topic else ""
    primary_source = page.get("sumber")
    source_uri = escape(primary_source) if primary_source else ""
    source_link = f'<a href="{source_uri}">Sumber utama</a>' if primary_source else ""
    body = shell.substitute(
        sidebar=sidebar_for(page), breadcrumb=breadcrumb, name=escape(page["judul"]),
        title=escape(title), metadata=escape(metadata), source=source_link,
        start=starter_cards(toc) if home else "",
        intro='<p class="intro">Riset pasar dan rancangan aplikasi untuk guru, kepala sekolah, dan pengawas SD/MI di Indonesia.</p>' if home else "",
        toc="".join(toc), article=str(doc), neighbors=neighbors_for(page)
    )
    script = page.get("skrip")
    extra_script = f'<script defer src="assets/{escape(script)}"></script>' if script else ""
    html = f"""<!doctype html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{escape(title)} · Riset SIGRAK</title><link rel="stylesheet" href="assets/reader.css"><link rel="stylesheet" href="assets/docs.css"><link rel="stylesheet" href="assets/application-shell-06.css">
<script defer src="assets/search-index.js"></script><script defer src="assets/reader.js"></script><script defer src="assets/navigation.js"></script>{extra_script}</head>
<body><a class="skip" href="#isi">Lewati ke isi laporan</a>
{body}
<button type="button" id="backdrop" aria-label="Tutup daftar bab" hidden></button>
<nav class="mobilebar" aria-label="Navigasi cepat"><a href="index.html">Ringkasan</a><button type="button" id="show-nav" aria-expanded="false" aria-controls="sidebar">Daftar bab</button><button type="button" id="find">Cari</button><button type="button" id="outline" aria-controls="page-outline" aria-expanded="false">Isi halaman</button></nav></body></html>"""
    rendered.append((OUT / page["alamat"], html))

for path, html in rendered:
    path.write_text(html, encoding="utf-8")
(OUT / "assets" / "search-index.js").write_text(
    "window.SIGRAK_SEARCH = " + json.dumps(search_index, ensure_ascii=False) + ";\n", encoding="utf-8")
print(f"{len(pages)} halaman, {len(search_index)} bagian dan permainan dalam indeks.")

