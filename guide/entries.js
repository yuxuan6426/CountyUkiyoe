window.ENTRIES = [
  {
    "id": "chairs",
    "title": "上一位理发师出现在哪一篇？",
    "en": "Where does the previous barber appear?",
    "path": "gallery/characters/0414-previous-barber/dossier.md",
    "anchor": "# 上一位理发师",
    "tags": [
      "理发店",
      "0414",
      "理发师",
      "barber",
      "260",
      "人物"
    ],
    "evidence": [
      "从人物编号查到原始档案与完整造像。",
      "Use the card number to locate the original dossier and portraits."
    ],
    "request": [
      "只读 0414，找到作品编号、档案全文和单卡入口。区分顾客的经历与叙事里对上一位理发师的评价。",
      "Read only card 0414. Find its work number, full dossier and link. Distinguish the customer’s experience from what is said about the previous barber."
    ],
    "expected": [
      "0414 对应上一位理发师，直接出处只有 260。故事里的转述不足以补出独立生平。",
      "0414 is the previous barber. Work 260 is the sole direct source. Reported speech does not provide a biography."
    ],
    "command": "python tools/characters.py show 0414",
    "url": "https://github.com/yuxuan6426/CountyUkiyoe/blob/main/gallery/characters/0414-previous-barber/dossier.md#L1",
    "lookup": "python tools/reuse.py show chairs"
  },
  {
    "id": "work",
    "title": "从作品 260 找到同篇的五张卡",
    "en": "Find the five cards indexed under work 260",
    "path": "tools/characters.py",
    "anchor": "if args.action == \"work\":",
    "tags": [
      "作品索引",
      "同篇",
      "出处",
      "work",
      "260",
      "source"
    ],
    "evidence": [
      "用图鉴索引列出的作品编号反查，不把背景引用当作出场。",
      "Look up the work number in the public index, separately from background citations."
    ],
    "request": [
      "列出作品 260 的人物编号和入口，说明共同出处能支持什么。不要推断这些角色彼此认识。",
      "Give the five card IDs and links for work 260. Explain the shared reference without assuming the characters know each other."
    ],
    "expected": [
      "0005、0414、0866、1122、2675 共同列出作品 260。",
      "0005, 0414, 0866, 1122 and 2675 cite work 260 in the index."
    ],
    "command": "python tools/characters.py work 260",
    "url": "https://github.com/yuxuan6426/CountyUkiyoe/blob/main/tools/characters.py#L132",
    "lookup": "python tools/reuse.py show work"
  },
  {
    "id": "names",
    "title": "两个陆国富该怎么区分？",
    "en": "How do you tell two namesakes apart?",
    "path": "tools/characters.py",
    "anchor": "if args.exact_name:",
    "tags": [
      "同名",
      "陆国富",
      "0005",
      "2978",
      "namesakes",
      "search"
    ],
    "evidence": [
      "宽泛搜索返回三张相关卡，精确匹配保留两个同名条目。",
      "A general search finds three candidates. Matching the complete name returns two."
    ],
    "request": [
      "核对县城陆国富的两张同名卡。比较编号、代号、各自直接列出的作品数。不要拼接成一份生平。",
      "Compare the two cards named 县城陆国富 by ID, slug and number of direct works. Keep their histories separate."
    ],
    "expected": [
      "0005 收录 31 篇，2978 收录 1 篇。两者分开引用。",
      "0005 lists 31 works. 2978 lists one. Cite the cards separately."
    ],
    "command": "python tools/characters.py search 县城陆国富 --exact-name",
    "url": "https://github.com/yuxuan6426/CountyUkiyoe/blob/main/tools/characters.py#L127",
    "lookup": "python tools/reuse.py show names"
  },
  {
    "id": "sources",
    "title": "一篇直接出处，为什么有 17 条说明？",
    "en": "Why does one work have 17 reference notes?",
    "path": "tools/characters.py",
    "anchor": "result[\"dossier_coverage\"] =",
    "tags": [
      "资料",
      "档案",
      "背景",
      "1122",
      "coverage",
      "evidence"
    ],
    "evidence": [
      "让 Agent 按需返回主索引和档案引用的两份列表。",
      "Ask an agent for two separate lists of source records."
    ],
    "request": [
      "分别统计 1122 的 index_sources 和 dossier_coverage，追到作品 260 的条目，保留每条资料自己的用途。",
      "Count index_sources and dossier_coverage separately for 1122. Locate work 260 and preserve the role of each reference."
    ],
    "expected": [
      "图鉴直接列出 1 篇。档案有 17 条资料说明，不能作为 17 次出场。",
      "One direct work and 17 coverage notes. The notes do not establish 17 appearances."
    ],
    "command": "python tools/characters.py sources 1122",
    "url": "https://github.com/yuxuan6426/CountyUkiyoe/blob/main/tools/characters.py#L148",
    "lookup": "python tools/reuse.py show sources"
  },
  {
    "id": "credit",
    "title": "分享烤冷面摊主的原卡，怎样署名？",
    "en": "How do I credit the noodle vendor’s card?",
    "path": "ASSET-LICENSE.md",
    "anchor": "分享时请标注",
    "tags": [
      "0206",
      "署名",
      "禁止演绎",
      "授权",
      "credit",
      "CC BY-NC-ND",
      "noncommercial"
    ],
    "evidence": [
      "复制原卡、作者、项目和内容许可的链接。",
      "Collect the original card, attribution, project and content license."
    ],
    "request": [
      "给出 0206 的原卡链接和署名示例。区分可再授权图文、第三方出处及程序代码的许可。只输出文本。",
      "Return the original link and credit for 0206. Distinguish the gallery assets, third-party works and code. Return text only."
    ],
    "expected": [
      "图文须署名、非商业、原样分享。程序代码适用 AGPL-3.0-only。第三方作品另有权利人。",
      "Keep eligible art credited, noncommercial and unchanged. Code uses AGPL-3.0-only. Third-party rights remain separate."
    ],
    "command": "python tools/characters.py cite 0206",
    "url": "https://github.com/yuxuan6426/CountyUkiyoe/blob/main/ASSET-LICENSE.md#L7",
    "lookup": "python tools/reuse.py show credit"
  },
  {
    "id": "validate",
    "title": "怎样核对所有编号和档案？",
    "en": "How do I check every ID and dossier?",
    "path": "tests/test_characters.py",
    "anchor": "def test_public_files_and_attribution",
    "tags": [
      "构建",
      "档案",
      "校验",
      "release",
      "manifest",
      "validation"
    ],
    "evidence": [
      "检查所有原卡、图文文件与资料层级，并在两个部署目录分别生成清单。",
      "Check card IDs, source files and reference scopes before verifying each build manifest."
    ],
    "request": [
      "在仓库根目录用标准库运行索引测试，列出数量、异常分支和两种站点的下一步核验。不要发布。",
      "Run the standard-library index tests. Report the counts, invalid queries and how to verify the two builds. Do not publish."
    ],
    "expected": [
      "427 张卡、931 张图、263 篇索引作品和 1,031 条直接关联。发布目录另按 release.sha256 校验。",
      "427 cards, 931 images, 263 indexed works and 1,031 direct associations. Verify the release directory with release.sha256."
    ],
    "command": "python -m unittest discover -s tests -p test_characters.py",
    "url": "https://github.com/yuxuan6426/CountyUkiyoe/blob/main/tests/test_characters.py#L37",
    "lookup": "python tools/reuse.py show validate"
  }
];
