# Liz 的个人主页与技术博客

发布地址：https://lizabethli.github.io/profile/

GitHub 仓库：https://github.com/LizabethLi/profile

这是对 [Kernel 原站](https://msjalal-kernel.framer.website/) 的独立代码复现。保留原站的版式和交互，现已使用 Qiongzhu Li（Liz）提供的简历更新个人信息、工作经历、教育经历与技能。

站点采用 **HTML + CSS + 原生 JavaScript**，以独立模块生成静态 HTML。无框架运行时、无 npm 依赖，不需要 Framer 账号即可继续开发或迁移部署。生成后的页面直接包含全部正文，JavaScript 只负责动效和交互。

## 快速开始

需要 Node.js 20 或更新版本。在项目根目录运行：

```bash
npm run build
npm run check
npm run serve
```

打开终端显示的本地地址，默认是 `http://localhost:3000/profile/`。修改源文件后重新运行 `npm run build`，刷新页面即可。无需运行 `npm install`。不要直接双击 HTML 文件，因为资源需要通过站点路径访问。

## GitHub Pages 自动发布

仓库名为 `profile`，以 GitHub Pages 项目站点形式发布，网址为 `https://lizabethli.github.io/profile/`。首次设置时，在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。

向 `main` 推送更新后，`.github/workflows/deploy-pages.yml` 使用 Node.js 24 执行构建和检查；全部通过才将 `dist/` 发布到 GitHub Pages。Pull Request 只运行构建与检查。也可以在 Actions 中手动运行 **Build and deploy portfolio**。

`dist/` 不提交到 Git。构建会生成中英文页面、`sitemap.xml`、`robots.txt` 和 `.nojekyll`。域名配置在 `src/content.js` 的 `origin`，部署路径配置在 `src/paths.js` 的 `basePath`，当前为 `/profile`。以后使用独立域名根目录时，需更新 `origin`、将 `basePath` 设为空字符串，并同步 GitHub Pages 的域名设置。文件仍直接输出到 `dist/` 根目录，由托管服务挂载到 `/profile/`。

站点地图地址为 `https://lizabethli.github.io/profile/sitemap.xml`。项目目录中的 `robots.txt` 不替代域名根目录的爬虫规则；可以向搜索引擎直接提交站点地图。

本地素材恢复报告和含个人磁盘路径的溯源记录已加入 `.gitignore`，不会进入公共仓库，构建也不依赖这些记录。

## 去哪里改

| 想修改什么 | 文件 | 修改入口 |
| --- | --- | --- |
| 姓名、头像、邮箱、简介、可用状态 | `src/content.js` | `profile` |
| 浏览器标题、SEO、正式域名 | `src/content.js` | `title`、`description`、`origin` |
| GitHub Pages 项目路径 | `src/paths.js` | `basePath`；统一生成页面、资源和语言切换链接 |
| 导航、终端命令、统计数字 | `src/content.js` | `navigation`、`terminal`、`stats` |
| 工作经历、教育经历、社区参与 | `src/content.js` | `resume.work`、`resume.education`、`resume.engagement` |
| 博客中文原文与英文译文 | `content/posts/*.md`、`content/posts/en/*.md` | 第一行 `# 标题`，其余为完整 Markdown 正文 |
| 中文个人资料 | `src/content.zh.js` | 复用英文版身份与资源，单独维护中文履历与介绍 |
| 全站界面翻译、语言路径 | `src/locales.js`、`src/language.js` | 双语文案、`/profile/en/` 与 `/profile/zh/`、访客语言偏好 |
| 博客日期、标签、摘要和顺序 | `content/posts.json` | `publishedAt`、`tags`、可选 `summary`；构建时自动倒序 |
| 文末原始发布平台和原文链接 | `content/posts.json` | `sourcePlatform`、`sourceUrl`；完整链接清单见 `PUBLICATION-SOURCES.md` |
| 博客图片映射与导入缺项 | `content/assets.json`、`content/import-report.json` | 本地图片路径、待补日期、缺失配图 |
| 首页精选文章、入口文案、项目、技能 | `src/content.js` | `writing.featuredSlugs`、`writing.heroLinkLabel`、`projects.items`、`skills.groups` |
| 博客模板、Markdown 渲染 | `src/blog/` | 列表卡片、独立文章页、解析和日期排序 |
| 博客样式和搜索 | `src/styles/blog.css`、`src/blog.js` | 阅读排版、目录、文章搜索 |
| 联系方式、社交链接、署名 | `src/content.js` | `contact`、`socials`、`footer` |
| 配色、字体、内容宽度、基础间距 | `src/styles/tokens.css` | CSS 变量，含深浅两套主题 |
| 区块排版与响应式布局 | `src/styles/site.css` | 按区块组织的样式与媒体查询 |
| 复制邮箱、菜单、计数、打字、滚动显现 | `src/interactions.js` | 对应事件与初始化函数 |
| 新增或重组区块 | `src/components/`、`src/page.js` | 新建组件后在 `renderPage()` 中组合 |
| 图片与字体 | `public/assets/` | 替换本地文件，并更新配置中的路径 |

`dist/` 是生成结果。后续改动以 `content/`、`src/` 和 `public/` 为准，再重新生成，避免直接修改 `dist/` 后被下一次构建覆盖。

微信公众号名称在 `contact.wechat.name`，扫码提示在 `contact.wechat.hint`，二维码路径在 `contact.wechat.qrImage`。二维码以原始文件保存，点击可在新窗口查看原图；后续可直接替换 `public/assets/wechat-qr.jpg`。未配置二维码时只显示公众号名称和提示。GitHub、LinkedIn、小红书入口统一通过 `socials` 更新，联系区和页脚会一起生效。

## 常见二次创作

修改内容只需要编辑配置。例如替换个人资料：

```js
profile: {
  name: 'Your Name',
  handle: 'yourname',
  email: 'you@example.com',
  avatar: '/assets/your-avatar.jpg',
  availability: 'Open to collaborations · Shanghai / Remote',
  shortAvailability: 'Open to work',
  intro: 'Your introduction.',
}
```

博客采用 **一份中文 Markdown + 一份英文 Markdown + 一条共享元数据**。目前 17 篇文章均有完整英文译文。中文原文位于 `content/posts/<slug>.md`，英文位于 `content/posts/en/<slug>.md`，标题分别从各文件第一行 H1 提取。`content/posts.json` 统一保存日期和标签，避免语言版本的发表日期不一致。

仅有标题和发表日期、尚未提供正文的文章记录在 `content/pending-posts.json`，不会生成页面。目前所有已登记文章均已补齐正文；后续补齐 Markdown 后，将元数据加入 `content/posts.json` 并移除待补记录。

新增文章时，同时提供中英文 Markdown，并在 `content/posts.json` 添加：

```json
{
  "slug": "my-new-article",
  "file": "posts/my-new-article.md",
  "publishedAt": "2026-11-25",
  "sourcePlatform": "wechat",
  "sourceUrl": "https://mp.weixin.qq.com/s/实际文章链接",
  "tags": ["Agent Engineering"],
  "summary": "可选：中文列表摘要。",
  "translations": {
    "en": {
      "file": "posts/en/my-new-article.md",
      "sourceSha256": "中文文件的 SHA-256（用 sha256sum 计算）",
      "summary": "Optional English summary."
    }
  }
}
```

`publishedAt` 必须使用真实的发表日期，格式为 `YYYY-MM-DD`。构建会验证日期有效性，再按日期降序排列；同一天用 slug 稳定排序。无法确认日期时使用 JSON 的 `null`，页面明确显示「发表日期待补」，统一列在有日期的文章之后。正文引用的年份、上传时间、文件修改时间均不视为发表日期。

每篇文章在正文卡片内部、紧接正文末尾显示原始发布平台。`sourcePlatform: "wechat"` 会按页面语言显示微信公众号「Liz的 AI 冰美式」；其他平台可以填写平台名称。配置 `sourceUrl` 后，显示“阅读原文”或“Read original article”超链接，在新标签页打开，不直接显示完整 URL。尚未提供 URL 时只显示发布平台，不产生空链接。链接必须是完整的 HTTP(S) 地址；构建会校验格式，但不依赖联网抓取文章。中英文和旧路径共用这份来源元数据。

提供链接时可直接使用“文章标题｜公众号 URL”，或填写 `PUBLICATION-SOURCES.md` 中的表格。本地收藏中成对出现的 `title` 与 `url` 也可用于匹配；网页无法读取时不会单凭裸链接猜测对应文章。已匹配的依据记录在 `content/publication-sources.json`。截至 2026-11-30，17 篇原文链接均已补齐，其中 12 篇由作者按固定编号提供。

当前网站正文已去除开头的公众号关注提示、通用作者简介和公众号横幅，英文译文同步清理；文章模板的文末关注引导已改为原始发布来源。正文中的截图、图表和资料链接保持完整。

- `/profile/en/` 与 `/profile/zh/`：英文和中文主页。
- `/profile/en/writing/` 与 `/profile/zh/writing/`：各语言完整博客列表。
- `/profile/en/writing/<slug>/` 与 `/profile/zh/writing/<slug>/`：同一文章的英文译文和中文原文。
- 各文章路径下的 `source.md`：当前语言的完整 Markdown，可从文章末尾下载。
- `/profile/`、`/profile/writing/` 和未带语言前缀的文章入口：默认进入英文；访客选过语言后，按浏览器本地偏好进入对应版本。关闭 JavaScript 时，这些入口仍提供完整英文内容。改名前域名根目录下的网址不会由 GitHub 自动重定向到新项目路径。
- 首页 Writing：紧接个人介绍展示精选文章，位于 Resume 之前。顶部 Writing 导航和首屏「Read my writing」都滚动到这个区块；「查看全部文章」进入当前语言的文章列表。

顶部 EN / 中文切换在手机端也始终显示。切换博客语言会保留同一篇文章；切换主页语言会保留 Resume、Skills 等区块位置。显式的 `/profile/en/` 或 `/profile/zh/` 链接始终以链接语言为准，便于分享指定版本；偏好仅影响未带语言前缀的入口。偏好存于浏览器本地的 `kernel-language`，存储不可用时切换仍可使用。

英文译文是可独立编辑的静态文件，不依赖访客浏览器的自动翻译或在线翻译 API。`translations.en.sourceSha256` 记录该译文对应的中文源文件版本。修改中文后，需要核对并同步英文，然后通过 `sha256sum content/posts/<slug>.md` 更新该字段；构建会拦截过期或缺失的译文，避免两种语言的内容无意间不一致。`sourceSha256`（文章顶层字段）仅保留首次导入记录。`headingLines` 可恢复中文导出文本的章节；英文推荐直接使用标准 Markdown 标题。

首页精选通过 `src/content.js` 的 `writing.featuredSlugs` 单独配置，填写 `content/posts.json` 中的文章 slug 即可；数组顺序就是首页顺序。目前精选 Harness、Composer 2、Research Scaling / RSI 和 ClawNoter 四篇。调整精选不会改变博客列表的发表日期倒序。若清空 `featuredSlugs`，首页回退展示列表前 `writing.homeLimit` 篇。未知 slug 会在构建时明确报错，避免出现失效卡片。

从微信公众号导出的部分标题原本是「01 + 粗体行」或普通段落。渲染器会恢复编号章节，并读取每篇可选的 `headingLines` 显示目录；原始 Markdown 不会被修改。新增文章直接使用标准 `##`、`###` 标题即可。表格、代码、列表、引用和链接均支持；嵌入 HTML 会转义，避免文章内容执行脚本。

图片放到 `public/assets/blog/` 后，正文可直接引用 `/assets/blog/文件名`。已有的外部图片通过 `content/assets.json` 映射到下载后的本地资源，不依赖公众号防盗链。若正文只有透明 SVG 占位图，网页会保留「配图待补」位置；补图时替换对应 Markdown 图片地址即可。`content/import-report.json` 在每次构建后生成，列出当前缺失日期和配图；它用于维护，不是页面内容。

截至 2026-11-30，原有 16 处缺图已恢复为 15 张图片及 RTE 的原始对比表格，中英文页面同步更新。ClawNoter 的三张正文截图已从 `Liz's Vault/Collections` 中保存的公众号文章附件恢复，替换了此前的两处占位和一张草稿候选图；当前缺图数为 0。图片来源、校验值和匹配依据见 `content/recovered-assets.json`；其他文章的配图核对记录见 `IMAGE-RECOVERY.md`。

Markdown 使用已随源码附带的 Marked 17.0.5 解析器（MIT，许可证见 `src/vendor/marked-LICENSE.md`），不需要在线安装依赖。`sourceFile` 与 `sourceSha256` 记录首次导入来源；二次编辑正文后不影响正常构建。

工作经历放在 `resume.work`：时间、地点、职位、公司、团队、摘要、成果列表和技能标签均可单独编辑。教育经历放在 `resume.education`；修改内容不必修改布局。

项目可添加到 `projects.items`，字段为 `name`、`year`、`image`、`imageAlt`、`summary`、`stack`（数组）、`highlight`、`href`，再在 `navigation` 添加 Projects 入口。各内容数组驱动页面，普通文字会自动转义，无需手写 HTML。

修改品牌色时，同时修改 `tokens.css` 的 `--accent`、`--accent-soft` 和深色媒体查询中的对应值。若需要始终使用浅色主题，可移除深色媒体查询并将 `color-scheme` 设为 `light`。

增加区块时，为它设置唯一 `id`，在 `navigation` 添加对应入口，并在 `page.js` 中调整区块顺序。共用的标题、邮箱按钮和图标在 `components/shared.js`。

## 已复现的交互与布局

- 桌面双列首屏，平板堆叠首屏，手机折叠菜单。
- 原站的浅色网格、鼠标光晕、深浅系统主题、悬停与滚动显现。
- 终端逐字打字、统计数字递增、不同屏宽的贡献热力图。
- 两处复制邮箱按钮、成功反馈、邮箱应用回退、锚点定位与返回顶部。
- 本地字体和图片，减少对原站 CDN 的依赖。
- 键盘焦点、跳转正文、菜单 Escape 关闭、减少动态效果偏好。

断点沿用原站：桌面 ≥1200px，平板 810–1199px，手机 <810px。为避免小屏固定导航遮挡首屏，手机首屏增加了导航占位；文字较长时标签和页脚也允许自然换行。原站浮动标记会遮挡页脚返回顶部按钮，复现版在页脚出现时暂时隐藏该标记。

## 内容来源与可选组件

当前个人内容依据用户于 2026 年 11 月提供的英文简历整理。原始 PDF 和电话号码不包含在网站及源码包中；头像暂用姓名首字母，可通过 `profile.avatar` 更换。职业摘要与要点经过网页阅读压缩，工作日期、职位、学校及成果数据均保留原意。

原站的虚构工作经历、示例项目和统计数字已从当前内容配置移除。Projects 和统计卡片在数组为空时自动隐藏；示意贡献图通过 `activity.enabled: false` 关闭。相关组件和原始图片仍可用于后续二次开发。贡献图使用固定种子，并未连接 GitHub API，若启用为真实记录需先接入实际数据。

终端是展示组件，不会执行命令。已保留原站设计署名 MS JALAL，关闭 Framer 浮动标记；本项目是独立静态实现。素材来源记录见 `ASSETS.md`。

## 部署与迁移

运行 `npm run build` 后，将 `dist/` 部署到配置的挂载路径（当前为 `/profile/`）；没有数据库、后端服务和平台专用运行时。迁移到其他静态托管平台前，按新域名和挂载目录更新 `origin` 与 `basePath`。

当前站点的 `.openai/hosting.json` 保存站点身份。更新当前站点时保留此文件；创建独立的新站点时不要复用旧的 `project_id`。可移植源码包不会包含该身份文件、Git 元数据或凭据。

## 验证

`npm run check` 验证双语页面和未带语言前缀入口的本地资源、跨页链接、导航锚点、标题、完整正文、Markdown 下载与日期排序；还会检查项目路径前缀、字体、404 链接、同篇语言切换、默认英文、偏好恢复、存储不可用的回退、canonical/hreflang、站点地图、英文界面残留中文，以及安全 Markdown 渲染。交互和视觉检查以浏览器实际表现为准。

