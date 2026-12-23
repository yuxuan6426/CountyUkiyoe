# CountyUkiyoe · Lookup and reuse

[简体中文](agent.md) · [README](../README.en.md) · [Pages](https://yuxuan6426.github.io/CountyUkiyoe/guide/?lang=en) · [JSON](../agent.json)

Cards describe fictional characters and composites. The work index supplies direct references. The dossier can also discuss background material.

Run these from the repository root. Lookup reads task metadata and the selected file. It does not run the example commands. Python 3.10+

```sh
python tools/reuse.py list
python tools/reuse.py search chairs
python tools/reuse.py show chairs
```

Read one JSON object on success (exit 0). Empty search results are valid. Invalid input or unknown IDs return 2. Missing or stale sources return 1. Errors go to stderr. Cite `source.path` and `source.line` from your checkout.

## chairs · Where does the previous barber appear?

Read only card 0414. Find its work number, full dossier and link. Distinguish the customer’s experience from what is said about the previous barber.

```sh
python tools/reuse.py show chairs
```

Use the card number to locate the original dossier and portraits. [`gallery/characters/0414-previous-barber/dossier.md`](https://github.com/yuxuan6426/CountyUkiyoe/blob/main/gallery/characters/0414-previous-barber/dossier.md#L1)

0414 is the previous barber. Work 260 is the sole direct source. Reported speech does not provide a biography.

Verify at the root

```sh
python tools/characters.py show 0414
```


## work · Find the five cards indexed under work 260

Give the five card IDs and links for work 260. Explain the shared reference without assuming the characters know each other.

```sh
python tools/reuse.py show work
```

Look up the work number in the public index, separately from background citations. [`tools/characters.py`](https://github.com/yuxuan6426/CountyUkiyoe/blob/main/tools/characters.py#L132)

0005, 0414, 0866, 1122 and 2675 cite work 260 in the index.

Verify at the root

```sh
python tools/characters.py work 260
```


## names · How do you tell two namesakes apart?

Compare the two cards named 县城陆国富 by ID, slug and number of direct works. Keep their histories separate.

```sh
python tools/reuse.py show names
```

A general search finds three candidates. Matching the complete name returns two. [`tools/characters.py`](https://github.com/yuxuan6426/CountyUkiyoe/blob/main/tools/characters.py#L127)

0005 lists 31 works. 2978 lists one. Cite the cards separately.

Verify at the root

```sh
python tools/characters.py search 县城陆国富 --exact-name
```


## sources · Why does one work have 17 reference notes?

Count index_sources and dossier_coverage separately for 1122. Locate work 260 and preserve the role of each reference.

```sh
python tools/reuse.py show sources
```

Ask an agent for two separate lists of source records. [`tools/characters.py`](https://github.com/yuxuan6426/CountyUkiyoe/blob/main/tools/characters.py#L148)

One direct work and 17 coverage notes. The notes do not establish 17 appearances.

Verify at the root

```sh
python tools/characters.py sources 1122
```


## credit · How do I credit the noodle vendor’s card?

Return the original link and credit for 0206. Distinguish the gallery assets, third-party works and code. Return text only.

```sh
python tools/reuse.py show credit
```

Collect the original card, attribution, project and content license. [`ASSET-LICENSE.md`](https://github.com/yuxuan6426/CountyUkiyoe/blob/main/ASSET-LICENSE.md#L7)

Keep eligible art credited, noncommercial and unchanged. Code uses AGPL-3.0-only. Third-party rights remain separate.

Verify at the root

```sh
python tools/characters.py cite 0206
```


## validate · How do I check every ID and dossier?

Run the standard-library index tests. Report the counts, invalid queries and how to verify the two builds. Do not publish.

```sh
python tools/reuse.py show validate
```

Check card IDs, source files and reference scopes before verifying each build manifest. [`tests/test_characters.py`](https://github.com/yuxuan6426/CountyUkiyoe/blob/main/tests/test_characters.py#L37)

427 cards, 931 images, 263 indexed works and 1,031 direct associations. Verify the release directory with release.sha256.

Verify at the root

```sh
python -m unittest discover -s tests -p test_characters.py
```

## Scope and maintenance

Read only the public records. Preserve IDs and credits. Do not identify real people, adapt art or text, or fetch external platforms. Sharing a reference does not establish a relationship. The art is fictional. Do not identify people from it.

Build Pages and Wiki separately in empty directories and check release.sha256. Keep application source on main and the public guide on gh-pages. See docs/pages.md.

CountyUkiyoe · yuxuan6426　Eligible art and text CC BY-NC-ND 4.0　Code AGPL-3.0-only
