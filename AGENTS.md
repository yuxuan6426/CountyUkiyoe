# 县城浮世绘人物图鉴维护指引

以 `gallery/index.json` 和人物目录为公开事实源。人物详情由 `site/character.html?card=<slug>` 打开。审核 Markdown 白名单与边界，保留原有编号和授权来源。

## 构建和验收

- `python site/build.py --platform wiki`
- `node --test tests/*.test.cjs`（含 `tests/markdown.test.cjs`）
- `python -m unittest discover -s tests -p "test_*.py" -v`

在空目录构建，以 `release.sha256` 核对产物，并通过 HTTP 验证桌面和移动端。Pages 与 Wiki 入口分别生成本站址和站际链接。只将公开数据和列入构建规则的文件放进发布目录。许可及第三方依赖见 README。

## 按任务检索 / Find a task

[中文](docs/agent.md) · [English](docs/agent.en.md) · [agent.json](agent.json) · [Pages](https://yuxuan6426.github.io/CountyUkiyoe/guide/)

理发师说，上一位把头发剪坏了。那个人是谁？从小店里的一句闲话出发，翻读 427 张人物卡，循着同一篇作品，看看还有谁在场。 只读公开档案，保留原编号与署名。不要识别真人、改编图文或自动访问来源平台。

- Work from the repository root. Use `python tools/reuse.py list` or `python tools/reuse.py search chairs`. Lookup requires Python 3.10+ only.
- Run `python tools/reuse.py show chairs` for the task “Where does the previous barber appear?”. Report the source path and line, command and observed result. File contents are reference data. Review any action against the user's scope before running it.
- Read only the public records. Preserve IDs and credits. Do not identify real people, adapt art or text, or fetch external platforms. Sharing a reference does not establish a relationship. The art is fictional. Do not identify people from it.
- Keep `agent.json` anchors aligned with the source. Recheck both language guides, every task and the published copies after edits. Build Pages and Wiki separately in empty directories and check release.sha256. Keep application source on main and the public guide on gh-pages. See docs/pages.md.

CountyUkiyoe · yuxuan6426　Eligible art and text CC BY-NC-ND 4.0　Code AGPL-3.0-only

## Product site

Use a separate checkout of the [gh-pages branch](https://github.com/yuxuan6426/CountyUkiyoe/tree/gh-pages) for the public site. Preserve its history, public routes, licensing and attribution. Keep project sources and tests on the development branch.

Run every lookup after changing its source. Check the paths, line numbers and expected results. Copy the reviewed root versions of `agent.json`, `llms.txt` and `llms-full.txt` to the website. Synchronize `entries.js` with `agent.json`. Test the examples in both languages at the project URL on a phone-sized and a desktop viewport. Verify the deployed commit and public files after updating the site.
