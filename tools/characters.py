"""Read the public character index and local dossiers without a network connection."""
from __future__ import annotations

import argparse
import json
from pathlib import Path
import re
import sys
from unicodedata import normalize

ROOT = Path(__file__).resolve().parents[1]
GALLERY = ROOT / "gallery"
REPO = "https://github.com/yuxuan6426/CountyUkiyoe"
PAGES = "https://yuxuan6426.github.io/CountyUkiyoe/"
CC = "https://creativecommons.org/licenses/by-nc-nd/4.0/"
CREDIT = "县城浮世绘人物图鉴 · yuxuan6426"


def load(path):
    return json.loads(path.read_bytes())


def clean(value):
    return normalize("NFKC", value.strip()).lower()


def records(cards=None):
    if cards is None:
        cards = load(GALLERY / "index.json")["cards"]
    seen, slugs, refs, urls = set(), set(), {}, {}
    for c in cards:
        number, slug = c["id"], c["slug"]
        if (type(number) is not int or not 1 <= number <= 9999 or number in seen
                or not re.fullmatch(rf"{number:04d}-[a-z0-9-]+", slug) or slug in slugs):
            raise ValueError("Invalid or duplicate character identifier")
        seen.add(number)
        slugs.add(slug)
        local = set()
        for source in c["sources"]:
            index, url = source["index"], source["url"]
            if (type(index) is not int or index in local
                    or not re.fullmatch(r"https://www\.douyin\.com/video/\d{18,20}", url)
                    or refs.setdefault(index, url) != url or urls.setdefault(url, index) != index):
                raise ValueError(f"Inconsistent work reference in {slug}")
            local.add(index)
        if not local or len(local) != c["appearance_count"]:
            raise ValueError(f"Review source count for {slug}")
    return cards


def summary(c):
    return {
        "id": f"{c['id']:04d}", "slug": c["slug"], "name": c["name"],
        "category": c["category"], "works": [s["index"] for s in c["sources"]],
        "url": PAGES + "site/character.html?card=" + c["slug"],
    }


def matches(c, value):
    if re.fullmatch(r"[0-9]{1,4}", value):
        return c["id"] == int(value)
    if re.match(r"[0-9]{4}-", value):
        return c["slug"] == value
    return any(value in clean(s) for s in (
        c["name"], c["slug"], *c["aliases"], *c.get("tags", []), c["summary"]
    ))


def exact(cards, value):
    value = clean(value)
    if not re.fullmatch(r"[0-9]{1,4}|[0-9]{4}-[a-z0-9-]+", value):
        raise ValueError("Use a number or an exact slug. Use search for names.")
    match = next((c for c in cards if matches(c, value)), None)
    if not match:
        raise ValueError("Unknown character number or slug")
    return match


def dossier(c):
    folder = GALLERY / "characters" / c["slug"]
    path = folder / "dossier.json"
    if path.resolve() != path or not path.is_file():
        raise ValueError("Missing local dossier")
    return load(path)


def cite(c):
    row = summary(c)
    return "\n".join([
        f"{CREDIT}｜{row['id']} {row['name']}", row["url"], REPO,
        "CC BY-NC-ND 4.0 · " + CC,
        REPO + "/blob/main/ASSET-LICENSE.md",
    ])


def publication_index(cards):
    """Small route index. Keep published works separate from dossier references."""
    items = []
    refs = {}
    different = 0
    for c in cards:
        info = summary(c)
        notes = dossier(c)["source_coverage"]
        actual = {(s["index"], s["url"]) for s in c["sources"]}
        annotated = {(s["index"], s["url"]) for s in notes}
        different += int(actual != annotated)
        for s in c["sources"]:
            refs[s["index"]] = s["url"]
        items.append({
            "id": info["id"], "slug": c["slug"], "name": c["name"],
            "type": c["category"], "aliases": c["aliases"], "tags": c.get("tags", []),
            "works": info["works"], "notes": len(notes), "variants": len(c["variants"]),
            "image": f"gallery/characters/{c['slug']}/{c['portrait']}",
        })
    return {"cards": items, "works": refs, "different": different, "credit": CREDIT,
            "pages": PAGES, "repository": REPO, "license": CC}


def execute(args):
    cards = records()
    if args.action == "index":
        return publication_index(cards)
    if args.action == "search":
        query = clean(args.query)
        if not query:
            raise ValueError("Provide a name, number, slug or keyword")
        if args.exact_name:
            rows = [summary(c) for c in cards if clean(c["name"]) == query]
        else:
            rows = [summary(c) for c in cards if matches(c, query)]
        return {"matches": len(rows), "cards": rows}
    if args.action == "work":
        rows = [summary(c) for c in cards if args.number in summary(c)["works"]]
        if not rows:
            raise ValueError("No such work in the public index")
        source = next(s for c in cards for s in c["sources"] if s["index"] == args.number)
        return {"work": source, "cards": rows}
    c = exact(cards, args.character)
    if args.action == "cite":
        return cite(c)
    result = summary(c)
    folder = f"gallery/characters/{c['slug']}/"
    result["files"] = [folder + name for name in (
        "dossier.md", "dossier.json", c["portrait"], *(v["image"] for v in c["variants"])
    )]
    if args.action == "sources":
        result["index_sources"] = c["sources"]
        result["dossier_coverage"] = dossier(c)["source_coverage"]
    return result


def main():
    p = argparse.ArgumentParser(description=__doc__)
    commands = p.add_subparsers(dest="action", required=True)
    search = commands.add_parser("search", help="Find candidates by name, number, alias, tag or slug")
    search.add_argument("query")
    search.add_argument("--exact-name", action="store_true", help="Compare only complete index names")
    commands.add_parser("work", help="Cards explicitly indexed under one work").add_argument("number", type=int)
    commands.add_parser("index", help="Build the small gallery route index")
    for command, description in (
        ("show", "Identify one card and its local files"),
        ("sources", "Review index and dossier references separately"),
        ("cite", "Print attribution for one card"),
    ):
        commands.add_parser(command, help=description).add_argument("character")
    try:
        output = execute(p.parse_args())
    except (ValueError, KeyError, TypeError, OSError) as exc:
        print(json.dumps({"error": str(exc)}, ensure_ascii=True), file=sys.stderr)
        return 2
    print(output if isinstance(output, str) else json.dumps(output, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", newline="\n")
    raise SystemExit(main())
