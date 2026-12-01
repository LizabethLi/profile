# Lizabeth Li 个人主页维护说明

网站：https://lizabethli.github.io/profile/

仓库：https://github.com/LizabethLi/profile

这里记录这个个人站点的内容更新与发布方式。README 面向访问仓库的人，介绍我的背景和文章；网站正文来自 `src/` 和 `content/`，不会从 README 自动同步。

## 一次性的发布设置

在 [仓库 Pages 设置](https://github.com/LizabethLi/profile/settings/pages) 中，将 **Build and deployment → Source** 设为 **GitHub Actions**。

仓库已经有 [发布流程](../.github/workflows/deploy-pages.yml)，不需要另外创建 workflow，也不需要选择 Jekyll 模板。这个设置只决定 GitHub 如何发布网站，日常更新不需要修改它。

## 日常更新

可以直接让 Codex 修改这个项目。提供需要修改的内容，并说明需要发布，例如：

- 「把首页介绍改成这段，中英文同步，然后发布。」
- 「把这篇文章加到博客，原文链接是……，图片在……，更新后发布。」
- 「更新我的项目经历，把这个项目放到首页。」

收到新内容后，先修改源文件、检查页面和链接，再将修改提交到 GitHub 的 `main` 分支。GitHub Actions 会自动构建、检查并发布。上线后访问网页确认效果即可。

如果自己在 GitHub 网页修改文件，打开对应文件，点击编辑按钮，修改后用 **Commit changes** 提交到 `main`。如果改动提交到其他分支，需要合入 `main` 才会发布。只有本地保存、没有提交到 GitHub 的修改不会上线。

原始本地项目目录是 `kernel-portfolio`，GitHub 仓库名是 `profile`；两者不必同名。本次发布使用了独立的 Git 工作副本，原始目录没有 `.git`。如果以后需要自己使用 Git 提交，先从 GitHub 克隆仓库，再在克隆目录中编辑：

```bash
git clone https://github.com/LizabethLi/profile.git
cd profile
```

## 改什么内容，找哪个文件

| 内容 | 文件 |
| --- | --- |
| 英文介绍、展示名、联系方式、职业经历、项目、技能、首页精选 | [src/content.js](../src/content.js) |
| 中文介绍、职业经历、技能等对应文案 | [src/content.zh.js](../src/content.zh.js) |
| 中文文章 | [content/posts/](../content/posts/) |
| 英文文章 | [content/posts/en/](../content/posts/en/) |
| 文章日期、标签、原文 URL、中英文文件对应关系 | [content/posts.json](../content/posts.json) |
| 文章图片 | [public/assets/blog/](../public/assets/blog/) |
| 头像、二维码、字体等资源 | [public/assets/](../public/assets/) |
| GitHub 仓库首页的个人介绍 | [README.md](../README.md) |

展示名通过 `profile.name` 统一使用 **Lizabeth Li**，头像文字通过 `profile.initials` 配置为 `LL`。浏览器标题、搜索摘要和终端介绍也应同步修改；GitHub、LinkedIn 等已有账号链接按实际地址维护。

`src/content.zh.js` 继承英文版的身份和资源信息，再单独维护中文文案。更新职业经历或成果数字时，应同步两种语言。

`dist/` 是自动生成的发布结果，不作为内容编辑入口，也不提交到 Git。`.github/workflows/deploy-pages.yml` 是发布流程，只有调整构建环境或部署方式时才需要改它。

## 新增或更新文章

每篇文章由中文 Markdown、英文 Markdown 和一条共享元数据组成。两个 Markdown 文件的第一行都是 `# 文章标题`。

在 `content/posts.json` 登记文章时，填写稳定的 `slug`、中文文件路径、发布日期、标签、原文链接和英文译文信息。日期只使用已确认的原始发布日期；未知时填 `null`。已有文章的原文链接见 [PUBLICATION-SOURCES.md](../PUBLICATION-SOURCES.md)。

原文链接填写在 `sourceUrl`。微信公众号文章的 `sourcePlatform` 为 `wechat`，网页会在正文末尾显示「阅读原文」或「Read original article」超链接。

英文译文的 `translations.en.sourceSha256` 对应当前中文文件的 SHA-256。修改中文正文后，应先检查并同步英文，再更新这个哈希；构建会拦截未同步的译文。文章顶层的 `sourceSha256` 是首次导入记录，不随正文编辑更新。

新增图片放到 `public/assets/blog/<slug>/`，在 Markdown 中使用 `/assets/blog/<slug>/图片文件名`。构建会自动补上 `/profile` 部署路径，不需要修改文章里的图片地址。

首页精选文章由 `src/content.js` 中的 `writing.featuredSlugs` 控制，数组顺序就是显示顺序。博客总列表按已知发布日期倒序排列。

精选数量没有固定四篇的上限。以后可以直接增减列表中的文章，也可以定期轮换；`homeLimit` 只在没有指定精选文章时决定默认显示数量。中英文首页共用同一份精选列表。

## 本地预览与检查

需要 Node.js 20 或更新版本。项目没有需要另外安装的 npm 依赖。

```bash
npm run build
npm run check
npm run serve
```

预览地址为 `http://localhost:3000/profile/`。修改源文件后重新构建，再刷新页面。

检查覆盖中英文页面、项目路径、文章正文、语言切换、图片和字体、原文链接、Markdown 下载、站点地图及安全 Markdown 渲染。页面布局和交互仍需在浏览器中查看。

## 发布状态与失败处理

在 [GitHub Actions](https://github.com/LizabethLi/profile/actions) 中查看 **Build and deploy portfolio**：`build` 负责构建和检查，`deploy` 负责发布。当前流程使用 Node.js 24。

检查失败时不会发布新构建，线上通常仍保留上一次成功版本。可以把失败的 Actions 链接交给 Codex 排查。

如果首页显示 README，或者出现两套互相覆盖的发布流程，检查 Pages 的 Source 是否仍为 **Deploy from a branch**。此站点应使用 **GitHub Actions**。

不需要为每次修改手动运行 Actions。没有新提交、只需要重试时，可以在 Actions 中重跑对应流程；失败原因应先修复。

## 域名、路径与素材记录

- `src/content.js` 的 `origin` 是 `https://lizabethli.github.io`。
- `src/paths.js` 的 `basePath` 是 `/profile`。
- 英文和中文首页分别位于 `/profile/en/` 与 `/profile/zh/`。
- 站点地图位于 `https://lizabethli.github.io/profile/sitemap.xml`。

以后绑定独立域名并使用域名根目录时，更新 `origin`、将 `basePath` 改为空字符串，并同步 GitHub Pages 的域名设置。构建会统一更新页面链接、资源地址、canonical 和 hreflang。

图片、字体和设计来源记录在 [ASSETS.md](../ASSETS.md)。本地的图片恢复报告、含个人磁盘路径的溯源记录和导入报告不提交到公共仓库，构建不依赖这些本地记录。
