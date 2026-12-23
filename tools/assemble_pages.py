"""Join a checked Pages build to its separately reviewed, public guide files.

Use a fresh staging directory, never the source checkout. This does not push.
"""
from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path

from characters import PAGES

READER_FILES = {
    ".nojekyll", "agent.json", "llms.txt", "llms-full.txt", "guide/index.html",
    "guide/app.js", "guide/styles.css", "guide/course.js", "guide/entries.js",
}
SEPARATOR = "\n// CountyUkiyoe reading index\n"


def checksum(file):
    return hashlib.sha256(file.read_bytes()).hexdigest()


def assemble(stage):
    stage = stage.resolve()
    inventory = stage / "release.sha256"
    if not inventory.is_file() or inventory.resolve() != inventory or inventory.stat().st_nlink != 1:
        raise ValueError("Use the generated release manifest")
    if (stage / ".git").exists() or (stage / "site/build.py").exists():
        raise ValueError("Choose the fresh release directory only")
    files = {}
    for file in stage.rglob("*"):
        if file.is_symlink() or file.is_junction():
            raise ValueError("Use regular files only")
        if file.is_file() and file != inventory:
            if file.stat().st_nlink != 1:
                raise ValueError("Do not use hard links")
            files[file.relative_to(stage).as_posix()] = file
    entries = [line.split("  ", 1) for line in inventory.read_text(encoding="utf-8").splitlines()]
    original = {rel: digest for digest, rel in entries}
    if (len(original) != len(entries) or READER_FILES.intersection(original)
            or set(files) != set(original).union(READER_FILES)):
        raise ValueError("Use a fresh build and exactly the approved guide files")
    if files[".nojekyll"].stat().st_size or not all(files[item].stat().st_size for item in READER_FILES - {".nojekyll"}):
        raise ValueError("Check the static marker and guide files")
    for rel, expected in original.items():
        if checksum(files[rel]) != expected:
            raise ValueError(f"Original build changed at {rel}")
    catalog = json.loads(files["characters.json"].read_bytes())
    if catalog["pages"] != PAGES:
        raise ValueError("The external Wiki keeps its own links")
    updates = {}
    for rel in ("site/index.html", "site/character.html"):
        page = files[rel].read_text(encoding="utf-8")
        old = 'class="reading-route" href="../agent-guide.md"'
        if page.count(old) != 1:
            raise ValueError(f"Review the reader link in {rel}")
        updates[rel] = page.replace(old, 'class="reading-route" href="../guide/"')
    # Refresh the data even if the separate page design did not change.
    course = files["guide/course.js"].read_text(encoding="utf-8").split(SEPARATOR)[0]
    data = json.dumps(catalog, ensure_ascii=False, separators=(",", ":"))
    updates["guide/course.js"] = course + SEPARATOR + "window.PRODUCT_DATA=" + data + ";\n"
    for rel, content in updates.items():
        files[rel].write_text(content, encoding="utf-8", newline="\n")
    result = "".join(f"{checksum(files[rel])}  {rel}\n" for rel in sorted(files))
    inventory.write_text(result, encoding="utf-8", newline="\n")
    print(f"Checked {len(original)} build files and {len(READER_FILES)} guide files.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("stage", type=Path, help="Fresh static build with reviewed guide files")
    assemble(parser.parse_args().stage)
