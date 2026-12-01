# 原始发布链接清单

更新日期：2026-11-30。17 篇文章都已配置原始发布平台为微信公众号「Liz的 AI 冰美式」；17 篇均已配置原文 URL，无待补链接。

## 怎样提供链接

最方便的格式是一篇一行：`文章标题 | 公众号 URL`。直接粘贴到聊天里即可；也可以在下面的表格中填写 URL。完整标题最好，标题有小幅标点差异也可以通过当前正文或本地收藏核对。

不需要打开公众号网页才能保存或显示链接。匹配依据是你提供的标题、当前文章内容以及本地收藏 frontmatter 的 `title` / `url`。只有裸链接、没有标题且网页无法读取时，无法可靠判断它属于哪一篇，不会猜测。

其中 12 篇链接由作者按固定编号 1–12 提供；另外 5 篇来自本地收藏的明确标题对应，或已有正文中带完整文章标题的交叉引用。链接未通过联网访问验证。链接里的查询参数保持完整，不以收藏时间改写发表日期。

## 链接清单

待补：0。编号 1–12 对应作者本次提供的固定编号；其余为此前已匹配的文章。

| 编号 | 文章标题 | 原文 URL |
| --- | --- | --- | --- |
| 1 | AI Agent 工程化实践指南：如何构建可靠的 Harness 系统 | https://mp.weixin.qq.com/s/B2AynJksOVVyZw3-EA1bfA |
| 2 | Agent 之间凭什么合作？Multi-Agent、Agentic Web 与机器经济的早期信号 | https://mp.weixin.qq.com/s/-MhL-Liu6Ng1LzJaw_isEA |
| 3 | Andrej Karpathy 2025 LLM 回顾：训练范式和应用形态在变 | https://mp.weixin.qq.com/s/k7a-XibKZ6pqEmpMZC0KBw |
| 4 | Google IO 2026｜从 SEO、GEO 到 Agentic Search：Builders 该优化什么？ | https://mp.weixin.qq.com/s/NRoaAAwy2sZA3PuDB1rGrg |
| 5 | OpenClaw协作篇：MacBook 和 Mac mini，如何安全地同步数据？ | https://mp.weixin.qq.com/s/T_GQ-VZ6Cpfqr0rwc73VEg |
| 6 | RTE 大会上我看到的技术人员眼中的产品路径 | https://mp.weixin.qq.com/s/v4JyunxFJS0mPG-iF1Ig5g |
| 7 | RTE 大会带给我的 AI Agent Infra 启发 | https://mp.weixin.qq.com/s/qZhtbPCy1GfF4FpzclekMw |
| 8 | Sota 之外：MiMo-V2-Flash 只是小米实现AGI Roadmap 的 Step 2 | https://mp.weixin.qq.com/s/KqXwz9Psk3x-3T0DhcAI2g |
| 9 | 从 Composer 2 看 Cursor 的分布式 RL 训练：技术与产品如何共同演进 | https://mp.weixin.qq.com/s/8vWicx2Lzyl4Vnl-RhCVTA |
| 10 | 从 Research Scaling 到 RSI：AI 能否找到「神之一手」——深度解析 OpenAI 两篇文章：AI 做研究是在堆实验量，还是在重塑判断力？ | https://mp.weixin.qq.com/s/ooY1dkA_w3xtUVyw6S4Yww |
| 11 | 你的AI让你作茧自缚了吗？ | https://mp.weixin.qq.com/s/jEj_rsv6qsndwmxbth3tuw |
| 12 | 过去一年，Google 到底在做什么？ | https://mp.weixin.qq.com/s/EMFGhCEYDrZsTMBT8-BuCQ |
| 此前已匹配 | 当 AI 拥有自己的钱包：Agent 驱动支付的底层架构与产业博弈 | https://mp.weixin.qq.com/s?__biz=MzE5MTU5MjcwNw==&mid=2247484087&idx=1&sn=b88eb0eb2f906ac97e81cf71fe22e6e5&scene=21#wechat_redirect |
| 此前已匹配 | 我们做的免费沉浸式网页笔记工具大更新！Web Noter联动Obsidian，Claude Code/Openclaw友好方式来了 | https://mp.weixin.qq.com/s/bwqHGb9WGC6L0wL7qVicSA |
| 此前已匹配 | 面向Agent设计&开发？Agent 时代，产品不再只服务人，也要服务新的行动者 | https://mp.weixin.qq.com/s?__biz=MzE5MTU5MjcwNw==&mid=2247484110&idx=1&sn=2e67fe3f8527fd2865dbdaca8c2e04f6&scene=21#wechat_redirect |
| 此前已匹配 | 🦞ClawNoter： 快速帮你抓取各种网页元数据+原文到Obsidian｜OpenClaw Skill｜支持公众号文章和 X article | https://mp.weixin.qq.com/s/KmQmv7wwND9BUEm_4ZOSag |
| 此前已匹配 | OpenClaw 基建篇：我把 Mac mini 变成了无屏幕的小龙虾常驻主机 | https://mp.weixin.qq.com/s/E_6v_iTLgUIlIElkHhq3Dg |

## 维护入口

每篇的 `content/posts.json` 元数据使用 `sourcePlatform` 和可选的 `sourceUrl`：

```json
{
  "sourcePlatform": "wechat",
  "sourceUrl": "https://mp.weixin.qq.com/s/实际文章链接"
}
```

`wechat` 在中英文页面分别显示对应的平台与公众号名称。其他平台可填其名称；仅有 URL 时会回退显示域名。缺少 URL 的文章只显示已知发布平台，不生成空链接或虚构链接。填入 URL 后运行 `npm run build` 和 `npm run check`，中英文正文及旧链接页面都会更新文末来源。

已匹配证据见 `content/publication-sources.json`。平台与链接信息是共享元数据，更新它们无需改写译文来源哈希。
