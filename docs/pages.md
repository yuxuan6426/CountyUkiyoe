# 维护图鉴与导览

[人物图鉴](https://yuxuan6426.github.io/CountyUkiyoe/)和[街角导览](https://yuxuan6426.github.io/CountyUkiyoe/guide/)共同使用本仓库的独立 `gh-pages` 分支，发布目录为根目录。`main` 保存图鉴源码、原作和测试。工作流只验证 Pages 和 Wiki 两套构建。

## 检查一份源代码改动

在项目根目录用 Python 3.13 和 Node.js 24 执行。为两次构建分别准备空目录。下例使用 Git Bash。

```sh
node --test tests/*.test.cjs
python -m unittest discover -s tests -p "test_*.py" -v
python site/build.py --output dist --platform pages
python site/build.py --output artifacts/wiki --platform wiki
(cd dist && sha256sum --check --strict --quiet release.sha256)
(cd artifacts/wiki && sha256sum --check --strict --quiet release.sha256)
```

用 [人物索引](../gallery/index.json) 和每张卡对应的 `dossier.json` 复核资料范围。编号、代号和作品链接要成对检查。索引收录的作品与档案的背景阅读可能不同。核对 [图文许可](../ASSET-LICENSE.md)，原图保持原样。

## 更新独立发布目录

1. 从已经审核过的 `gh-pages` 版本取出 `guide/` 中的 `index.html`、`styles.css`、`app.js`、`entries.js`、`course.js`。只复制这些文件到新建的 `dist/guide/`，保留目录结构。检查导览里的故事入口和作品编号。若任务发生变化，同时更新 `entries.js` 中的任务、示例命令和源码位置。
2. 将当前源码根目录下的 `agent.json`、`llms.txt`、`llms-full.txt` 复制到 `dist/`，并放入空文件 `.nojekyll`。只使用已核对的公开文件。
3. 执行 `python tools/assemble_pages.py dist`。它先按构建清单核对文件和新增项，再把图鉴内的导读链接切到独立导览，刷新人物数据和整站清单。此命令仅接受新构建，不能在仓库或正式工作树上就地执行。
4. 再执行 `(cd dist && sha256sum --check --strict --quiet release.sha256)`。在 HTTP 预览里测试首页、单卡、导览、收藏、全文与出处。用 0414 和 1122 检查共同出处 260，用 0005 和 2978 检查同名分卡。
5. 只向 `gh-pages` 提交已核对的发布目录内容，保留分支历史。核对线上版本、原图和清单。Wiki 沿用单独产物和原域名，不把两套站点的导航混排。

## Release notes

The default branch checks both builds. The separate [gh-pages tree](https://github.com/yuxuan6426/CountyUkiyoe/tree/gh-pages) holds the public gallery and the editable guide. Use an empty stage for each build. Assemble the five reviewed guide files, an empty `.nojekyll` and the three discovery files with the Pages build. Run `python tools/assemble_pages.py dist` once, check the new inventory, then test the published prefix before updating that branch. Keep the independent Wiki build separate.
