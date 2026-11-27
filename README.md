# MathSmart-Art

北大数院 MathSmart 的 Tampermonkey 用户脚本，主要在 Safari 上使用。支持新版 MathSmart 和数院旧内网。

- 新版 MathSmart 提供统一导航、首页和工作台布局，以及通知阅读和附件下载。
- 首页显示数院官网的公开学术报告。
- 可在 Tampermonkey 菜单里开关美化。

## 安装

1. 安装 Tampermonkey 并在浏览器里启用扩展。
2. 打开 [安装地址](https://github.com/MightWithin/MathSmart-Art/releases/latest/download/mathsmart-art.user.js)。如果浏览器只下载了文件，把安装地址粘贴到 Tampermonkey 管理面板的「实用工具 → URL」导入，或把下载的脚本内容粘贴到脚本编辑器并保存。
3. 打开 [MathSmart](https://mathsmart.pku.edu.cn/schedule) 并照常登录。页面已经开启时，刷新一次即可加载新版。

已有 MathSmart-Art 的本地版本时，可以用新版文件的内容覆盖原来的脚本条目并保存。Tampermonkey 的「用户脚本更新」开启自动安装后，后续版本会通过 GitHub Releases 分发。

## 构建

在仓库根目录运行 `python3 build.py`，用 `src/` 重新生成同目录的 `mathsmart-art.user.js`。构建仅需 Python 3 标准库。

发布流程见 [RELEASING.md](RELEASING.md)。

## 许可证

[MIT](LICENSE)
