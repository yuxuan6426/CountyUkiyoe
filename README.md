[English](README.en.md) · [产品与用法](https://yuxuan6426.github.io/CountyUkiyoe/guide/) · [检索与复用](docs/agent.md) · [Agent](AGENTS.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/cover-zh-dark.svg">
  <img src="docs/reuse/cover-zh-light.svg" width="100%" alt="人物图鉴 · NO. 0414   /   260">
</picture>

# 县城浮世绘 · 街角人物导览

理发师说，上一位把头发剪坏了。那个人是谁？从小店里的一句闲话出发，翻读 427 张人物卡，循着同一篇作品，看看还有谁在场。

[翻阅全部人物](https://yuxuan6426.github.io/CountyUkiyoe/) · [从理发店开始](https://yuxuan6426.github.io/CountyUkiyoe/guide/?walk=barber#walk) · [找同名卡](https://yuxuan6426.github.io/CountyUkiyoe/guide/?walk=names#walk) · [按作品查人](https://yuxuan6426.github.io/CountyUkiyoe/guide/?card=0414&work=260#trail)

## 在一篇故事里换个视角

[0414 上一位理发师](https://yuxuan6426.github.io/CountyUkiyoe/site/character.html?card=0414-previous-barber)和 [1122 县城理发师](https://yuxuan6426.github.io/CountyUkiyoe/site/character.html?card=1122-county-barber)都指向作品 260。前一位藏在别人的话里，后一位是这篇故事的主角。找到他们的共同出处，可以继续读到另外三张卡。

在仓库根目录运行下面的命令，使用 Python 标准库即可。编号查档、作品反查和分享署名分别输出，原始图文保留在人物目录里。

```sh
python tools/characters.py work 260
python tools/characters.py search 县城陆国富 --exact-name
python tools/characters.py sources 1122
python tools/characters.py cite 0414
```

[轻量索引](https://yuxuan6426.github.io/CountyUkiyoe/characters.json)收录 427 张卡、263 篇作品和 1,031 条关联。作品索引和档案背景资料的口径有别。1122 直接列出 1 篇作品，档案中有 17 条说明。

## 交给 AI 助手

> 使用 https://github.com/yuxuan6426/CountyUkiyoe 的本地副本。先读 AGENTS.md，保留已有改动。在仓库根目录运行 `python tools/reuse.py show chairs`。只读 0414，找到作品编号、档案全文和单卡入口。区分顾客的经历与叙事里对上一位理发师的评价。附上命令、源文件和行号，标明未核实项。只读公开档案，保留原编号与署名。不要识别真人、改编图文或自动访问来源平台。

本地检索仅需 Python 3.10+，无需联网。

```sh
python tools/reuse.py list
python tools/reuse.py show chairs
python tools/characters.py show 0414
```

0414 对应上一位理发师，直接出处只有 260。故事里的转述不足以补出独立生平。 [查看源文件](https://github.com/yuxuan6426/CountyUkiyoe/blob/main/gallery/characters/0414-previous-barber/dossier.md#L1)

[agent.json](agent.json) · [llms.txt](llms.txt) · [llms-full.txt](llms-full.txt) · [任务与验证](docs/agent.md)

## 翻看人物故事

图鉴把县城日常中的具名角色和复合群像分开编目。肖像是艺术设定，请勿用来识别现实人物。

- 按编号、代号、人名、别名或关键词搜索，按人物类型筛选，也可按故事数量排序。
- 打开人物卡可阅读故事与档案。部分角色配有两张艺术设定变体。
- 收藏保存在当前浏览器，方便回看。

## 本地预览

安装 Python 3.13 后，在项目根目录运行以下命令。

```sh
python site/preview.py
```

打开 [本地图鉴](http://127.0.0.1:8102/)。预览构建在临时目录，退出服务器时清理。用 `python site/build.py --output dist` 生成一份可发布的静态网站，再构建时指定一个空的输出目录。GitHub Actions 分别检查 Pages 与 Wiki 构建。在线图鉴和导览都从独立的 `gh-pages` 分支根目录发布，具体步骤见[发布说明](docs/pages.md)。

## 内容与许可

公开档案以独立编号组织角色及其不同叙述版本。`gallery/` 保存发布版图鉴数据、肖像与档案，`site/` 保存前端与构建源码。

项目自有代码采用 [AGPL-3.0-only](LICENSE)。可再授权的原创图鉴图文采用 [CC BY-NC-ND 4.0](ASSET-LICENSE.md)，允许署名后以原样作非商业分享。第三方软件许可见 [Marked](THIRD-PARTY-NOTICES.md)。

## 图鉴、领卡与测试

| 站点 | GitHub Pages | 独立域名 |
| --- | --- | --- |
| 县城浮世绘人物图鉴 | [Pages](https://yuxuan6426.github.io/CountyUkiyoe/) | [Wiki](https://xian.yuxuan.wiki/) |
| 县城隐藏属性测试 | [Pages](https://yuxuan6426.github.io/CountyUkiyoe-Quiz/) | [Wiki](https://quiz.yuxuan.wiki/) |
| 县城浮世绘 AI 领卡处 | [Pages](https://yuxuan6426.github.io/CountyUkiyoe-Play/) | [Wiki](https://card.yuxuan.wiki/) |

## 目录与维护

```text
gallery/          公开人物索引、档案与原肖像
site/             页面模板、构建器与浏览器代码
tools/            离线查人、出处检索、发布目录校验
tests/            Markdown、阅读器与人物索引测试
docs/             面向用户和 AI 的使用指引
dist/             构建输出
```

```sh
python site/build.py --platform wiki --output artifacts/wiki
node --test tests/*.test.cjs
python -m unittest discover -s tests -p "test_*.py" -v
```

生成目录为本次构建产物。代码遵循 [代码许可](LICENSE)，图鉴原创资产适用[图文许可](ASSET-LICENSE.md)。另见 [维护代理指引](AGENTS.md)、[AI 使用指引](docs/agent-guide.md)及[安全政策](SECURITY.md)。
