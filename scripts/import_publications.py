#!/usr/bin/env python3
"""Import the publication table and teaser images from Donglai Wei's homepage."""

from __future__ import annotations

import argparse
import html
import json
import re
import shutil
from pathlib import Path
from urllib.parse import urljoin


TAG_RE = re.compile(r"<[^>]+>")
SPACE_RE = re.compile(r"\s+")


def clean(fragment: str) -> str:
    return SPACE_RE.sub(" ", html.unescape(TAG_RE.sub(" ", fragment))).strip()


def hrefs(fragment: str) -> list[tuple[str, str]]:
    matches = re.findall(
        r"<a\b[^>]*href\s*=\s*([\"'])(.*?)\1[^>]*>(.*?)</a>",
        fragment,
        flags=re.I | re.S,
    )
    return [(url, clean(label).strip("[]")) for _, url, label in matches]


def absolute_url(url: str) -> str:
    return urljoin("https://donglaiw.github.io/", url)


def parse_publications(source: Path, image_source: Path, image_destination: Path) -> list[dict]:
    document = source.read_text(encoding="utf-8")
    table_match = re.search(r"<table\b[^>]*class=['\"]pub['\"][^>]*>(.*?)</table>", document, re.I | re.S)
    if not table_match:
        raise RuntimeError("Could not find the publication table")

    rows = re.findall(r"<tr\b[^>]*>(.*?)</tr>", table_match.group(1), re.I | re.S)
    papers: list[dict] = []
    current_year: int | None = None
    image_destination.mkdir(parents=True, exist_ok=True)

    type_map = {"sci": "Neuroscience", "data": "Data", "cas": "Discovery"}

    for row in rows:
        year_heading = re.search(r"<i>\s*(20\d{2})\s*</i>", row, re.I)
        if year_heading:
            current_year = int(year_heading.group(1))

        title_match = re.search(r"<h3\b[^>]*>(.*?)</h3>", row, re.I | re.S)
        details_match = re.search(r"<h4\b[^>]*>(.*?)</h4>", row, re.I | re.S)
        if not title_match or not details_match:
            continue

        title_html = title_match.group(1)
        details_html = details_match.group(1)
        title = clean(title_html)
        if not title:
            continue

        title_links = hrefs(title_html)
        links: list[dict[str, str]] = []
        if title_links:
            links.append({"label": "Paper", "url": absolute_url(title_links[0][0])})

        extra_match = re.search(r"<span\b[^>]*class=['\"][^'\"]*links[^'\"]*['\"][^>]*>(.*?)</span>", details_html, re.I | re.S)
        if extra_match:
            for url, label in hrefs(extra_match.group(1)):
                normalized_label = label or "Link"
                normalized_url = absolute_url(url)
                if not any(item["url"] == normalized_url for item in links):
                    links.append({"label": normalized_label, "url": normalized_url})

        first_break = re.split(r"<br\s*/?>", details_html, maxsplit=1, flags=re.I)[0]
        authors = clean(first_break)

        venue_match = re.search(r"<em\b[^>]*>(.*?)</em>", details_html, re.I | re.S)
        venue = clean(venue_match.group(1)) if venue_match else ""
        year_match = re.search(r"\b(20\d{2})\b", venue)
        year = int(year_match.group(1)) if year_match else current_year

        topic_match = re.search(r"topic_(sci|data|cas)", row, re.I)
        paper_type = type_map.get(topic_match.group(1).lower(), "Modeling") if topic_match else "Modeling"

        image_match = re.search(r"<img\b[^>]*src\s*=\s*([\"'])(.*?)\1", row, re.I | re.S)
        public_image = ""
        if image_match:
            source_name = Path(image_match.group(2)).name
            source_image = image_source / source_name
            if source_image.exists():
                shutil.copy2(source_image, image_destination / source_name)
                public_image = f"/publication-images/{source_name}"

        papers.append(
            {
                "title": title,
                "authors": authors,
                "venue": venue,
                "year": year,
                "type": paper_type,
                "image": public_image,
                "links": links,
            }
        )

    return papers


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("source_html", type=Path)
    parser.add_argument("output_json", type=Path)
    parser.add_argument("image_source", type=Path)
    parser.add_argument("image_destination", type=Path)
    args = parser.parse_args()

    publications = parse_publications(
        args.source_html,
        args.image_source,
        args.image_destination,
    )
    args.output_json.write_text(
        json.dumps(publications, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )
    print(f"Imported {len(publications)} publications")


if __name__ == "__main__":
    main()
