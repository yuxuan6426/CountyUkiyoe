# CountyUkiyoe · 检索与复用

[English](agent.en.md) · [README](../README.md) · [Pages](https://yuxuan6426.github.io/CountyUkiyoe/guide/) · [JSON](../agent.json)

人物卡记录虚构叙事和复合群像。图鉴的直接出处与档案里的背景资料分别列出，关联来自作品索引。

在仓库根目录运行以下命令。检索只读取任务元数据和选中的文件，不执行示例中的命令。 Python 3.10+

```sh
python tools/reuse.py list
python tools/reuse.py search chairs
python tools/reuse.py show chairs
```

成功时返回一行 JSON，退出码 0。空搜索结果有效。未知任务或空查询返回 2，文件缺失或来源变化返回 1。错误写入标准错误流。用 `source.path` 和 `source.line` 标注本地出处。

## chairs · 上一位理发师出现在哪一篇？

只读 0414，找到作品编号、档案全文和单卡入口。区分顾客的经历与叙事里对上一位理发师的评价。

```sh
python tools/reuse.py show chairs
```

从人物编号查到原始档案与完整造像。 [`gallery/characters/0414-previous-barber/dossier.md`](https://github.com/yuxuan6426/CountyUkiyoe/blob/main/gallery/characters/0414-previous-barber/dossier.md#L1)

0414 对应上一位理发师，直接出处只有 260。故事里的转述不足以补出独立生平。

在根目录复核

```sh
python tools/characters.py show 0414
```


## work · 从作品 260 找到同篇的五张卡

列出作品 260 的人物编号和入口，说明共同出处能支持什么。不要推断这些角色彼此认识。

```sh
python tools/reuse.py show work
```

用图鉴索引列出的作品编号反查，不把背景引用当作出场。 [`tools/characters.py`](https://github.com/yuxuan6426/CountyUkiyoe/blob/main/tools/characters.py#L132)

0005、0414、0866、1122、2675 共同列出作品 260。

在根目录复核

```sh
python tools/characters.py work 260
```


## names · 两个陆国富该怎么区分？

核对县城陆国富的两张同名卡。比较编号、代号、各自直接列出的作品数。不要拼接成一份生平。

```sh
python tools/reuse.py show names
```

宽泛搜索返回三张相关卡，精确匹配保留两个同名条目。 [`tools/characters.py`](https://github.com/yuxuan6426/CountyUkiyoe/blob/main/tools/characters.py#L127)

0005 收录 31 篇，2978 收录 1 篇。两者分开引用。

在根目录复核

```sh
python tools/characters.py search 县城陆国富 --exact-name
```


## sources · 一篇直接出处，为什么有 17 条说明？

分别统计 1122 的 index_sources 和 dossier_coverage，追到作品 260 的条目，保留每条资料自己的用途。

```sh
python tools/reuse.py show sources
```

让 Agent 按需返回主索引和档案引用的两份列表。 [`tools/characters.py`](https://github.com/yuxuan6426/CountyUkiyoe/blob/main/tools/characters.py#L148)

图鉴直接列出 1 篇。档案有 17 条资料说明，不能作为 17 次出场。

在根目录复核

```sh
python tools/characters.py sources 1122
```


## credit · 分享烤冷面摊主的原卡，怎样署名？

给出 0206 的原卡链接和署名示例。区分可再授权图文、第三方出处及程序代码的许可。只输出文本。

```sh
python tools/reuse.py show credit
```

复制原卡、作者、项目和内容许可的链接。 [`ASSET-LICENSE.md`](https://github.com/yuxuan6426/CountyUkiyoe/blob/main/ASSET-LICENSE.md#L7)

图文须署名、非商业、原样分享。程序代码适用 AGPL-3.0-only。第三方作品另有权利人。

在根目录复核

```sh
python tools/characters.py cite 0206
```


## validate · 怎样核对所有编号和档案？

在仓库根目录用标准库运行索引测试，列出数量、异常分支和两种站点的下一步核验。不要发布。

```sh
python tools/reuse.py show validate
```

检查所有原卡、图文文件与资料层级，并在两个部署目录分别生成清单。 [`tests/test_characters.py`](https://github.com/yuxuan6426/CountyUkiyoe/blob/main/tests/test_characters.py#L37)

427 张卡、931 张图、263 篇索引作品和 1,031 条直接关联。发布目录另按 release.sha256 校验。

在根目录复核

```sh
python -m unittest discover -s tests -p test_characters.py
```

## 使用范围与维护

只读公开档案，保留原编号与署名。不要识别真人、改编图文或自动访问来源平台。 共同出处不能证明两人认识。肖像属于艺术设定，请勿据此识别真人或传播现实指认。

分别构建 Pages 和 Wiki，在空目录核对 release.sha256。应用源码在 main，导览和整站从 gh-pages 发布，步骤见 docs/pages.md。

县城浮世绘人物图鉴 · yuxuan6426　原创授权图文 CC BY-NC-ND 4.0　代码 AGPL-3.0-only
