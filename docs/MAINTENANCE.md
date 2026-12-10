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
| 英文介绍、展示名、联系方式、职业经历、技能、首页精选 | [src/content.js](../src/content.js) |
| 中文介绍、职业经历、技能等对应文案 | [src/content.zh.js](../src/content.zh.js) |
| 中英文系统案例、开源作品卡片、项目职责与链接 | [src/showcase.js](../src/showcase.js) |
| 生活相册、照片列表及中英文说明 | [src/life.js](../src/life.js) |
| 中文文章 | [content/posts/](../content/posts/) |
| 英文文章 | [content/posts/en/](../content/posts/en/) |
| 文章日期、标签、原文 URL、中英文文件对应关系 | [content/posts.json](../content/posts.json) |
| 文章图片 | [public/assets/blog/](../public/assets/blog/) |
| 头像、二维码、字体等资源 | [public/assets/](../public/assets/) |
| GitHub 仓库首页的个人介绍 | [README.md](../README.md) |

展示名通过 `profile.name` 统一使用 **Lizabeth Li**，头像文字通过 `profile.initials` 配置为 `LL`。浏览器标题、搜索摘要也应同步修改；GitHub、LinkedIn 等已有账号链接按实际地址维护。

首页正文按「履历 → 代表性项目 → 博客精选 → 开源作品 → 屏幕之外」排列。顶部导航仅保留履历、项目、博客和开源作品四项；介绍下方不再重复显示快捷跳转，也不在导航栏重复放置联系按钮。「社区与分享」与「技术与能力」以履历内的普通段落及分类文本行直接展示，使用与工作经历、教育经历一致的标题层级，不使用独立卡片或折叠。首屏右侧的 `#connect` 终端联系卡从 `profile.email`、`socials` 和 `contact.wechat` 读取内容，以 `cat socials.txt`、`cat wechat.md` 展示联系方式和公众号二维码。Email / 邮箱作为短链接与社交链接同行展示，悬停显示完整地址，点击打开邮件应用。命令快速播放一次打字效果，再逐组显示输出；点击、键盘聚焦或开启减少动态效果时立即展示全部内容，无 JavaScript 时也显示完整内容。这些命令仅用于展示，不执行系统操作。二维码可点开原图。页面底部不再重复联系区；首页及文章页的页脚仅显示 `© 2026 Lizabeth Li`，年份与姓名分别从 `footer.year` 和 `profile.name` 读取。

背景鼠标光斑为 160px，颜色透明度由 `src/styles/tokens.css` 的 `--glow` 控制。光斑直接跟随鼠标中心，不对位置做缓动；鼠标离开页面或窗口失焦时隐藏，触屏和减少动态效果模式下关闭。卡片本身的悬停高亮独立保留。

`src/content.zh.js` 继承英文版的身份和资源信息，再单独维护中文文案。更新职业经历或已获准公开的成果数字时，应同步两种语言。

代表性项目在 `src/showcase.js` 中维护中英文内容：`summary` 是收起时显示的简短概览，`role` 是已确认的个人职责，`approach` 和 `caseNotes` 是展开后显示的技术方向与案例说明，`metrics` 是已获准公开的规模信息。项目可通过自己的 `scaleLabel` 指定数据类型，页面与 Markdown 导出使用同一标签；由月量推算的年量应注明年化估算。项目数组按新旧顺序排列：企业级 AI Copilot、市场洞察、临床试验方案文档智能、大规模资金图谱，中英文保持一致。案例说明使用原生折叠组件，不依赖 JavaScript。

公开案例使用已经确认可披露的个人职责、技术方法、项目规模、履历成果和概括性的架构描述。维护时保留这些已获准公开的内容，不能仅因项目属于企业工作就一律删去技术深度或成果数字。

内部实现材料只用于理解背景，不随网站公开。不得把内部研究文档、源代码片段、数据库与接口结构、网络地址、权限规则明细、配置参数、部署拓扑或运维步骤直接复制或转述成公开案例，也不得将其加入 README、SEO、agent 文本或源码包。未确认职责和业务用途推测仍不写入公开文案。新增内容沿用已确认的披露范围，不从内部资料自动扩写。

私有底稿和旧历史备份保存在忽略的 `.private/` 下，不提交、不打包，也不加入 SEO 或 agent 索引。若底稿曾进入未发布提交，需要重建干净提交；仅新增删除提交不能清除历史内容。

`dist/` 是自动生成的发布结果，不作为内容编辑入口，也不提交到 Git。`.github/workflows/deploy-pages.yml` 是发布流程，只有调整构建环境或部署方式时才需要改它。

## 生活相册

首页在开源作品之后增加「屏幕之外 / Beyond the screen」，默认并排展示猫咪、社区、旅行三叠相片。履历内原「工作之外」标题改为「社区与分享 / Community & speaking」，原来的社区经历内容保留。

鼠标悬停只轻微抬起封面；点击或用键盘激活才打开全屏相册。照片按统一 4:3 格子排列，原图等比例完整显示，不拉伸、不裁切，横图或竖图周围可留空。相册展示完整照片列表，支持上下滚动；顶部关闭按钮保持可见，关闭或 Esc 返回原页面。点击单张照片放大，返回时保留原来的滚动位置。原生 dialog 管理焦点和背景交互；无 JavaScript 时，原生 details 展开相册，图片链接仍可查看原图。

照片、视频与中英文标题、说明集中维护在 `src/life.js` 的 `photoAlbums`。三个相册使用主人提供的真实素材；猫咪相册另外包含一段明确标注为 AI 生成的短片。新增素材时：

1. 将准备公开的照片放到 `public/assets/life/cats/`、`community/` 或 `travel/`（按需创建目录），建议使用压缩过的 JPEG 或 WebP。
2. 在对应 `photos` 数组追加 `{ src, width, height, alt: { en, zh }, caption: { en, zh } }`，其中 `src` 为 `/assets/life/...` 路径，宽高填写网页图片实际尺寸。数组第一张就是封面；更换封面时保留其余已有照片，空相册不生成虚构图片。
3. 视频使用 MP4（H.264/AAC），额外填写 `type: 'video'` 与 `poster` 图片路径。列表只显示海报和视频标识，点击后打开原生播放器，手动播放；返回、关闭或 Esc 都会停止播放并释放视频。照片和视频数量分别显示。无 JavaScript 时可直接打开视频文件。本地预览服务提供视频 MIME 类型和字节范围请求，支持拖动进度。
4. 运行 `npm run build`、`npm run check`，在本地刷新查看。照片按需加载，图片数量不受初始示意图限制。

相关文件：`src/components/life.js` 生成页面，`src/life-gallery.js` 处理相册交互，`src/styles/life.css` 沿用全站主题。样式与脚本只在主页加载，不增加服务或 npm 依赖。个人兴趣名称与简介同步到主页 Markdown 和 `profile.json` 的 `interests` 字段；修改这些公开文字后运行 `npm run updates`，仅增减照片不产生职业资料订阅通知。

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

如果修改了履历、项目或文章正文，先运行 `npm run updates`，再执行上述构建命令，并将生成的 `content/updates.json` 与内容一起提交。只有样式或交互变化时无需更新订阅记录。

预览服务默认从 3000 端口开始；被占用时自动尝试后续端口，最多尝试到 3020。以终端成功启动后打印的中文或英文地址为准，例如 `http://127.0.0.1:3001/profile/zh/`，不要继续使用旧的预览链接。预览期间保持终端窗口打开，按 Ctrl+C 停止。需要指定起始端口时可用 `PORT=4000 npm run serve`。修改源文件后重新构建，再刷新页面。

检查覆盖中英文页面、项目路径、文章正文、语言切换、图片和字体、原文链接、Markdown 下载、站点地图及安全 Markdown 渲染。页面布局和交互仍需在浏览器中查看。

## Google Analytics 4

网站使用 `liz-profile` 数据流的公开衡量 ID `G-4KV9RRD9TE`，在 `src/analytics.js` 中维护。纯数字 Stream ID 不用于网页接入，也不需要 Measurement Protocol API secret。更新代码后仍按原有 GitHub Pages 流程发布，无需额外服务器或修改 Actions。

中英文主页、博客目录和文章共用此 ID。`src/page.js` 只在规范语言页面加载统计，旧地址的语言跳转入口不加载。运行时还限制为 `https://lizabethli.github.io/profile/en/` 和 `/profile/zh/` 下的页面；localhost、其他预览域名和本地文件不会加载 Google 脚本或发送事件。

- 页面浏览：由 Google tag 的 `config` 自动发送一次 `page_view`，不额外手动发送。
- 外链点击：由 GA 数据流中的“增强型衡量”设置管理；没有再添加重复的外链点击事件。
- `agent_follow_copy`：只在关注指令成功写入剪贴板后发送；它表示复制成功，不代表订阅成功。手动复制回退弹窗不会计数。
- `contact_email_click`：点击邮箱链接时发送，仅记录语言，不在自定义事件中附带邮箱地址、链接文本或剪贴板内容。

脚本异步加载，不改变页面布局；广告个性化和 Google signals 关闭。我们配置的页面与来源 URL 去掉查询参数和 fragment，因此目前不提供基于 UTM 参数的推广活动归因。Google 增强型衡量的其他数据收集选项由数据流设置决定。

发布后，在 GA 的“实时 / Realtime”报告中验证一次真实页面访问和成功复制关注指令；后续在页面报告中按 `/profile/en/`、`/profile/zh/` 查看不同语言。静态 JSON/RSS 的 Agent 请求不会执行浏览器脚本，不能据此统计真实订阅量。只有本地验证通过，不代表 GA 后台已经收到数据。

## SEO 与 agent 文本入口

SEO/GEO 的首轮修改只影响 HTML 的 `<head>`、结构化数据和独立文本文件，正文、样式、卡片及客户端交互不变。

- `src/seo.js`：中英文主页的 `ProfilePage` / `Person`，博客目录的 `CollectionPage`，文章的 `BlogPosting`。所有页面共用同一作者标识；主页身份链接来自现有社交账号，文章记录已确认的原文来源和中英翻译关系。
- `src/page.js`：作者关联、Open Graph 规范网址与语言、分享标题及摘要，以及文本版本的发现链接。未配置人像或封面时不填虚构的分享图片。
- `src/agent-content.js`：只读取现有公开页面数据，自动生成 `/profile/llms.txt`、`/profile/en/source.md`、`/profile/zh/source.md` 和两种语言的 `/writing/source.md`。已有文章的 `source.md` 保持原样；项目链接使用现有标题锚点。
- `scripts/check-seo.mjs`：随 `npm run check` 执行，检查作者身份、原始来源、翻译对应、元信息、文本内容与导航链接。未知发表日期保持缺省，不把构建时间写成内容更新时间。

这些文本文件由 `npm run build` 生成，直接维护 `src/content.js`、`src/content.zh.js`、`src/showcase.js` 和文章源文件即可。不要把内部项目研究文档放入文本索引。

`llms.txt` 是辅助 agent 阅读的提案，不能保证搜索收录或 AI 引用。页面通过 `rel="alternate" type="text/markdown"` 指向文本版本，通过 `rel="describedby"` 指向站点索引；它们都位于 `<head>`，不增加可见界面元素。

当前 GitHub Pages 站点部署在 `/profile/`。标准爬虫读取的是 `https://lizabethli.github.io/robots.txt`，项目生成的 `/profile/robots.txt` 只记录规则和 sitemap，不能代替域名根目录的配置。没有根目录 robots 文件本身不等于禁止抓取；本次没有更改根目录站点，也没有更改模型训练抓取偏好。

发布后再做线上验证：

1. 在 Google Search Console 和 Bing Webmaster Tools 验证 `https://lizabethli.github.io/profile/`，提交 `/profile/sitemap.xml`。这些步骤需要对应站长账户，不会由本地构建自动完成。
2. 用 URL 检查及结构化数据验证工具检查中英文主页和一篇文章；确认线上文本入口、资源、规范网址均可访问。
3. 检查域名根目录 robots 的实际响应以及是否阻止搜索爬虫。若配置根目录规则，先检查该域名其他项目的需求；本项目不会自行覆盖它们。

参考：[Google AI 搜索说明](https://developers.google.com/search/docs/appearance/ai-features)、[ProfilePage](https://developers.google.com/search/docs/appearance/structured-data/profile-page)、[Article](https://developers.google.com/search/docs/appearance/structured-data/article)、[robots.txt 位置](https://developers.google.com/crawling/docs/robots-txt/create-robots-txt)、[OpenAI 爬虫用途](https://developers.openai.com/api/docs/bots)、[llms.txt 提案](https://llmstxt.org/)、[Open Graph](https://ogp.me/)。

## Agent 资料与订阅

所有订阅文件均在构建时生成，由 GitHub Pages 静态托管，不需要额外服务器、数据库、账号或 API key。订阅端自己运行定时任务并保存已处理的通知 ID；本站不接收订阅注册或主动推送。

每种语言分别提供以下文件（以中文为例，英文将 `zh` 替换为 `en`）：

- `/profile/zh/profile.json`：自定义 schema_version 1，包含公开履历、职责与成果、开源作品、文章目录和原文/Markdown 链接。它是完整当前目录，可按字段筛选，不是服务端搜索接口。
- `/profile/zh/feed.json`：标准 JSON Feed 1.1。
- `/profile/zh/feed.xml`：RSS 2.0，与 JSON Feed 包含相同通知。
- `/profile/zh/follow.md`：订阅说明、字段含义与可复制的 Agent 指令。

首页右侧终端按 `cat follow.md` → `cat socials.txt` → `cat wechat.md` 排列，优先展示 Agent 关注入口，入口下方用分隔线与其他联系方式区分。`cat follow.md` 整行可点击，一键复制给 Agent 的关注指令，并短暂显示勾号和“已复制”；不会展开或增加卡片高度。剪贴板不可用时弹出手动复制对话框，无 JavaScript 时则链接到 `follow.md`。详细说明与各订阅源入口保留在该文件中。页面 `<head>`、`llms.txt` 与履历 Markdown 均声明订阅源，方便机器发现。中英文代表对应内容，订阅者选择一种即可。

内容与版本维护：

```sh
npm run updates
npm run build
npm run check
```

`npm run updates` 只读取现有公开资料及已登记文章。`content/updates.json` 保存内容/字段指纹、版本号与观测时间，不保存历史正文。无内容变化时该命令不写文件。更新职责、成果或文章正文会提升对应资源的版本；CSS、鼠标挂件、排版及单纯重建不产生通知。提交内容时一并提交此 JSON；CI 的构建会拒绝与内容不一致的版本记录，避免用构建时间伪造更新时间。

每个通知 ID 对应某条内容的某一版本，稳定资源 ID 位于 `_profile.resource_id`。RSS 与 JSON Feed 都保留每条资源的最新通知，不承诺提供完整变更历史。首次订阅应保存当前 ID 作为基线，之后定期读取并只处理新 ID。内容删除后从当前目录与订阅源移除；消费端应以 `profile.json` 为准清理旧缓存。保留的版本计数可以识别之后的重新加入或恢复旧内容。

`date_published` 表示该通知版本被记录到订阅源的时间，初始记录明确标记 `baseline`。文章原始发表日期在 `_profile.original_published_date`，未知则不填；不能将首次建立订阅的日期解释为文章首发日期。

`npm run check` 包括订阅链接、两种格式一致性、稳定版本、单条变更、内容恢复、删除/重新加入及公开字段边界检查。导出字段使用明确白名单，内部研究文档、本地原稿路径和未发布文章不作为资料接口输入。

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

如需导出源码 ZIP，运行 `python3 scripts/source-package.py`。它按公开文件白名单打包，文章只取 `content/posts.json` 登记的文件，不递归收集整个 `content/` 或 `docs/`。运行 `python3 -m unittest discover -s scripts -p 'test_*.py'` 可检查私有底稿、未发布文章、历史包和符号链接的排除边界。导出文件位于 `dist/kernel-source.zip`；白名单仅约束文件范围，新增文件的内容仍需检查。
