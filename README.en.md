[简体中文](README.md) · [Product tour](https://yuxuan6426.github.io/CountyUkiyoe/guide/?lang=en) · [Source lookup](docs/agent.en.md) · [Agent](AGENTS.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/cover-en-dark.svg">
  <img src="docs/reuse/cover-en-light.svg" width="100%" alt="Character gallery · NO. 0414   /   260">
</picture>

# CountyUkiyoe · A walk through county life

A barber blames the previous haircut. Who was behind the scissors last time? Start with a remark in a small shop and follow shared references through 427 illustrated character cards.

[Open the gallery](https://yuxuan6426.github.io/CountyUkiyoe/) · [Take a walk](https://yuxuan6426.github.io/CountyUkiyoe/guide/?lang=en&walk=barber#walk) · [Get the public index](https://yuxuan6426.github.io/CountyUkiyoe/characters.json)

## Read two sides of a story

Card [0414](https://yuxuan6426.github.io/CountyUkiyoe/site/character.html?card=0414-previous-barber) is a barber mentioned by someone else. Card [1122](https://yuxuan6426.github.io/CountyUkiyoe/site/character.html?card=1122-county-barber) presents the trade at the center of work 260. Follow that reference to three more cards. Original names and stories remain in Chinese. The English tour explains how to follow them.

From a local checkout with Python 3.13, use the standard library to find a card or get its attribution.

```sh
python tools/characters.py work 260
python tools/characters.py show 0414
python tools/characters.py sources 1122
python tools/characters.py cite 0414
```

The 427 cards link to 263 works through 1,031 associations. A dossier can discuss additional material. Card 1122 has one indexed work and 17 reference notes. Keep these counts distinct.

Self-hosting instructions are in [the release guide](docs/pages.md). The code uses [AGPL-3.0-only](LICENSE). Eligible original images and text use [CC BY-NC-ND 4.0](ASSET-LICENSE.md). Credit 县城浮世绘人物图鉴 · yuxuan6426 and keep the work unchanged and noncommercial. Third-party works remain with their owners.

## Ask an agent

> Use a checkout of https://github.com/yuxuan6426/CountyUkiyoe. Read AGENTS.md, preserve local changes and run `python tools/reuse.py show chairs` at the root. Read only card 0414. Find its work number, full dossier and link. Distinguish the customer’s experience from what is said about the previous barber. Cite the command and source lines. Identify anything unverified. Read only the public records. Preserve IDs and credits. Do not identify real people, adapt art or text, or fetch external platforms.

Local lookup requires Python 3.10+ and works offline.

```sh
python tools/reuse.py list
python tools/reuse.py show chairs
python tools/characters.py show 0414
```

0414 is the previous barber. Work 260 is the sole direct source. Reported speech does not provide a biography. [Inspect source](https://github.com/yuxuan6426/CountyUkiyoe/blob/main/gallery/characters/0414-previous-barber/dossier.md#L1)

[agent.json](agent.json) · [llms.txt](llms.txt) · [llms-full.txt](llms-full.txt) · [Tasks and checks](docs/agent.en.md)

## Where to start

### Where does the previous barber appear?

Use the card number to locate the original dossier and portraits. [`gallery/characters/0414-previous-barber/dossier.md`](https://github.com/yuxuan6426/CountyUkiyoe/blob/main/gallery/characters/0414-previous-barber/dossier.md#L1)

### Find the five cards indexed under work 260

Look up the work number in the public index, separately from background citations. [`tools/characters.py`](https://github.com/yuxuan6426/CountyUkiyoe/blob/main/tools/characters.py#L132)

### How do you tell two namesakes apart?

A general search finds three candidates. Matching the complete name returns two. [`tools/characters.py`](https://github.com/yuxuan6426/CountyUkiyoe/blob/main/tools/characters.py#L127)

### Why does one work have 17 reference notes?

Ask an agent for two separate lists of source records. [`tools/characters.py`](https://github.com/yuxuan6426/CountyUkiyoe/blob/main/tools/characters.py#L148)

### How do I credit the noodle vendor’s card?

Collect the original card, attribution, project and content license. [`ASSET-LICENSE.md`](https://github.com/yuxuan6426/CountyUkiyoe/blob/main/ASSET-LICENSE.md#L7)

### How do I check every ID and dossier?

Check card IDs, source files and reference scopes before verifying each build manifest. [`tests/test_characters.py`](https://github.com/yuxuan6426/CountyUkiyoe/blob/main/tests/test_characters.py#L37)

Cards describe fictional characters and composites. The work index supplies direct references. The dossier can also discuss background material.

Sharing a reference does not establish a relationship. The art is fictional. Do not identify people from it.

CountyUkiyoe · yuxuan6426　Eligible art and text CC BY-NC-ND 4.0　Code AGPL-3.0-only
