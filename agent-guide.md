# 县城浮世绘人物图鉴导读

## 从街边小店开始读

理发师说上一位剪得不好，那一位是谁？先看 [0414 上一位理发师](https://yuxuan6426.github.io/CountyUkiyoe/site/character.html?card=0414-previous-barber)，再读 [1122 县城理发师](https://yuxuan6426.github.io/CountyUkiyoe/site/character.html?card=1122-county-barber)。两张卡都直接列出作品 260。后者的档案还讨论其他资料。同篇出现只说明索引中有共同出处，不能据此断言人物关系。

逛到步行街，再看 [0206 县城烤冷面摊主](https://yuxuan6426.github.io/CountyUkiyoe/site/character.html?card=0206-grilled-noodle-vendor)。人物索引直接列出两篇，档案另有三条资料说明。这里记录虚构人物和复合群像。肖像是原创设定，不能据此识别真人。

## 按需要读文件

从[项目仓库](https://github.com/yuxuan6426/CountyUkiyoe)根目录运行以下命令。只需 Python 标准库，查资料时不会联网。

```sh
python tools/characters.py search 县城陆国富 --exact-name
python tools/characters.py show 0414
python tools/characters.py work 260
python tools/characters.py sources 1122
python tools/characters.py cite 0206
```

- 先读 `gallery/index.json` 的四位编号和英文代号。人物详情地址为 `https://yuxuan6426.github.io/CountyUkiyoe/site/character.html?card=<slug>`。同名卡片按编号分开。
- `show` 只返回入口和本地文件名。需要正文时再查对应人物目录下的 `dossier.md` 和 `dossier.json`。一条结论配一处原文，分别标明故事、资料与推断。
- `work` 按索引列出的作品编号反查人物。`sources` 把 `index_sources` 与档案的 `dossier_coverage` 分开，后者可能包含背景资料。没有来源时保留未知。
- `cite` 生成一段署名。分享可再授权的原创图文须原样、非商业并保留署名、项目和[内容许可](https://yuxuan6426.github.io/CountyUkiyoe/ASSET-LICENSE.md)。出处作品权利归原权利人。用户自行决定是否分享。维护代码请先读 [AGENTS.md](https://github.com/yuxuan6426/CountyUkiyoe/blob/main/AGENTS.md)。
