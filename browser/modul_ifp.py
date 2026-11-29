"""Render pustaka IFP dari data riset lokal, tanpa permintaan jaringan saat dibuka."""
from collections import Counter, defaultdict
from html import escape
import json
from urllib.parse import urlsplit

from bs4 import BeautifulSoup


def definition_list(entries):
    return "<dl>" + "".join(f"<div><dt>{escape(label)}</dt><dd>{escape(value)}</dd></div>" for label, value in entries) + "</dl>"


def render_reference(record, sources, digied):
    links = record["sumber"]
    publishers = list(dict.fromkeys(link["id"] for link in links))
    source_names = " · ".join(sources[key]["nama"] for key in publishers)
    metadata = " · ".join(value for value in (source_names, record["bentuk"], record["mapel"], record.get("label_jenjang")) if value)
    attributes = {
        "data-sumber": " ".join(publishers),
        "data-bentuk": record["bentuk"],
        "data-mapel": record["mapel"],
        "data-jenjang": " ".join(record.get("jenjang", [])),
    }
    if record.get("kurikulum"):
        attributes["data-kurikulum"] = "ya"
    attrs = " ".join(f'{name}="{escape(value)}"' for name, value in attributes.items())

    if record["bentuk"] == "Lembar kerja" and len(links) == 1:
        url = escape(links[0]["url"])
        return (f'<div class="ifp-worksheet" id="{escape(record["id"])}" {attrs}>'
                f'<a href="{url}">{escape(record["nama"])}</a><small>{escape(metadata)}</small></div>')

    profile = digied.get(record.get("digied"))
    if profile:
        documented = definition_list((name, profile[key]) for name, key in (
            ("Materi", "materi"), ("Persiapan", "persiapan"), ("Alur bermain", "langkah"),
            ("Hasil dan aturan ronde", "hasil"),
        ))
        classroom = definition_list((name, profile[key]) for name, key in (
            ("Contoh tujuan belajar", "tujuan"), ("Bukti yang dapat dicatat", "bukti"), ("Tugas lanjutan", "tindak_lanjut"),
        ))
        content = ('<div class="game-profile-sections">'
                   f'<section><h3>Cara main menurut sumber</h3>{documented}</section>'
                   f'<section><h3>Penerapan di kelas</h3>{classroom}</section></div>')
    else:
        content = "".join(f"<p>{escape(line)}</p>" for line in record["catatan"])

    source_links = []
    for source in links:
        source_label = escape(sources[source["id"]]["nama"])
        alias = escape(source["nama"])
        href = escape(source["url"])
        proof = escape(source["status"])
        source_links.append(f'<li><a href="{href}">{source_label} · {alias}</a><small>{proof}</small></li>')
    for related in record.get("tautan_tambahan", []):
        href = escape(related["url"])
        label = escape(related["nama"])
        source_links.append(f'<li><a href="{href}">{label}</a></li>')
    links_html = "".join(source_links)
    return (f'<details class="ifp-reference" id="{escape(record["id"])}" {attrs}>'
            f'<summary><strong>{escape(record["nama"])}</strong><small>{escape(metadata)}</small></summary>'
            f'<div class="ifp-reference-body">{content}<ul class="ifp-reference-links">{links_html}</ul></div></details>')


def render_library(doc, root):
    data = json.loads((root / "pustaka-ifp.json").read_text(encoding="utf-8"))
    digied = {row["id"]: row for row in json.loads((root / "rincian-permainan.json").read_text(encoding="utf-8"))}
    sources = data["sumber"]
    concepts = {row["id"]: row for row in data["konsep"]}
    references = data["rujukan"]
    groups = defaultdict(list)
    counts = Counter()
    if len(concepts) != len(data["konsep"]) or len({row["id"] for row in references}) != len(references):
        raise ValueError("ID konsep dan rujukan IFP harus unik.")
    if {row["digied"] for row in references if "digied" in row} != digied.keys():
        raise ValueError("Seluruh profil Game DigiEd harus tersedia di pustaka.")
    for row in references:
        if row["konsep"] not in concepts or not row["sumber"]:
            raise ValueError(f'Konsep atau sumber belum lengkap untuk {row["id"]}')
        for link in row["sumber"]:
            if link["id"] not in sources or urlsplit(link["url"]).scheme not in ("https", "http"):
                raise ValueError(f'Sumber tidak valid untuk {row["id"]}')
            counts[link["id"]] += 1
        if any(urlsplit(link["url"]).scheme != "https" for link in row.get("tautan_tambahan", [])):
            raise ValueError(f'Tautan tambahan tidak valid untuk {row["id"]}')
        groups[row["konsep"]].append(row)

    filters = doc.find(id="ifp-sumber")
    for source_id, source in sources.items():
        option = doc.new_tag("option", value=source_id)
        option.string = source["nama"]
        filters.append(option)

    overview = [f'<p><strong>{len(groups)} konsep · {len(references)} rujukan unik · {len(sources)} platform</strong></p>',
                '<ul class="ifp-source-list">']
    for source_id, source in sources.items():
        overview.append(f'<li><a href="{escape(source["url"])}">{escape(source["nama"])}</a>'
                        f'<span>{counts[source_id]} catatan sumber</span></li>')
    overview.append('</ul>')
    insert_nodes(doc.find(id="ringkasan-pustaka-ifp"), "".join(overview))

    format_order = {label: index for index, label in enumerate((
        "Permainan", "Simulasi", "Laboratorium", "Media interaktif", "Alat kelas", "Paket konten",
        "Bahan baca/tonton", "Lembar kerja", "Panduan guru", "Rujukan platform",
    ))}
    cards = []
    for key, concept in concepts.items():
        variants = groups[key]
        if not variants:
            continue
        name, family = escape(concept["nama"]), escape(concept["jenis"])
        method = definition_list((label, concept[field]) for label, field in (
            ("Alur kegiatan", "alur"), ("Ilustrasi atau tampilan", "ilustrasi"),
            ("Bukti yang dicatat", "bukti"), ("Adaptasi untuk kelas", "alih"),
        ))
        ordered = sorted(variants, key=lambda row: format_order.get(row["bentuk"], len(format_order)))
        entries = "".join(render_reference(row, sources, digied) for row in ordered)
        cards.append(f'<details class="module-detail ifp-concept" id="konsep-{escape(key)}" data-kelompok="{family}">'
                     f'<summary><strong>{name}</strong><small>{family} · <span data-ifp-count>{len(variants)}</span> rujukan</small></summary>'
                     f'<div class="ifp-method">{method}</div><div class="ifp-variants">'
                     f'<h3>Contoh dari sumber</h3>{entries}</div></details>')
    insert_nodes(doc.find(id="daftar-profil-game"), "".join(cards))


def insert_nodes(slot, html):
    fragment = BeautifulSoup(html, "html.parser")
    slot.replace_with(*list(fragment.contents))
