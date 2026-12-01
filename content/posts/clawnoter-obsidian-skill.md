# 🦞ClawNoter： 快速帮你抓取各种网页元数据+原文到Obsidian｜OpenClaw Skill｜支持公众号文章和 X article

ClawNoter: OpenClaw 联动 Obsidian 的知识管理和笔记工具来了！这次是 Skill 形式，可以便捷保存网页的标题、URL、你的备注和文字全文，支持保存公众号文章和 X 的 article！

这里可以下载 skill，欢迎点个 🌟，或者直接提 PR 一起完善（目前还在不断的完善和迭代 ing）：

**GitHub repo**: https://github.com/LizabethLi/clawnoter-obsidian

  

**Why ClawNoter？**

之前我们做了一个 Chrome 插件--WebNoter，可以联动 Obsidian，在浏览网页的时候把各种想法碎片和原文一键存入自己个人知识库 Obsidian，很多朋友已经在用了：

[我们做的免费沉浸式网页笔记工具大更新！Web Noter联动Obsidian，Claude Code/Openclaw友好方式来了](https://mp.weixin.qq.com/s?__biz=MzE5MTU5MjcwNw==&mid=2247484040&idx=1&sn=aeb3bb0c08ec3d16c5a915693ad7698f&scene=21#wechat_redirect)

但也有同学问：手机上看到好文章，怎么办？Chrome 插件很不手机友好。

于是我们做了第二个入口，**ClawNoter**。这个OpenClaw Skill，可以把你在手机端看到的内容，通过聊天的方式直接存入 **Obsidian**。你可以在Telegram、 Discord、飞书、微信等任何小龙虾支持的通讯工具里和它对话，随手把内容保存下来（包含网页标题、URL、备注和文字原文），形成一个结构化的内容存档（具体保存效果见下文），留在自己的 Obsidian 里。

顺便一提，微信也终于在我写这篇文章的时候接入小龙虾了。

  

01

**怎么使用**

安装和初始设置

运行：npx clawhub@latest install clawnoter-obsidian-save 

或者你可以直接和你的小龙虾说：

**“去 Clawhub 帮我安装 ClawNoter Obsidian 这个 Skill。”**

  

如果你是第一次使用，你会被引导进入配置流程。ClawNoter 会继续询问你：  
**是想存到本地的 Obsidian，还是 iCloud 上的 Obsidian。**

![在 Telegram 中安装 ClawNoter，并选择本地或 iCloud Obsidian Vault](/assets/blog/clawnoter-obsidian-skill/initial-setup.png)

当你做出选择后，如果系统扫描到你的设备里有 Obsidian，它会继续去检查是否存在对应的 Obsidian Vault。

如果找到了可用的 Vault，它还会继续问你：  
**是否要新建一个文件夹来存这些内容。**

当你选好这些信息之后，包括：

- 本地或 iCloud
    
    对应的 Vault 路径
    
- 你新建或指定的文件夹名称
    

这些配置都会被自动保存下来。

  

后续使用

#### 1. 直接存

你只发链接，它就直接帮你保存。

比如：

“帮我用 ClawNoter 保存这篇链接：  
https://xxx.com/article”

这种适合你先快速收进去。

#### 2. 加备注一起存

你也可以在发链接的时候，顺手加一句备注。

比如：

“帮我用 ClawNoter 保存这篇链接：  
https://xxx.com/article

并帮我备注：这篇讲 agent memory，结合git log”

这样它在保存网页内容的同时，也会把你的备注一起写进去，作为`page comment`保留下来。

![在 Discord 中发送文章链接，ClawNoter 回复保存成功及文件位置](/assets/blog/clawnoter-obsidian-skill/save-confirmation.png)

  

存入Obsidian的信息

  

```
---title:"文章标题"url:"xxx"created:"保存日期"pagecomment:"你的一句话备注"---> [!note]-📄FullArticle>文章正文...
```

折叠块里是全文，pagecomment是你的备注。

下图是一个保存到 Obsidian 后的样例。

![ClawNoter 保存到 Obsidian 的文章示例，包含元数据和完整正文](/assets/blog/clawnoter-obsidian-skill/saved-article-example.png)

  

02

**电脑端 + 手机端 = 完整工作流**

||电脑端|手机端|
|---|---|---|
|工具|WebNoter 插件|ClawNoter (OpenClaw Skill)|
|场景|浏览器里刷到好文|任何能找到 URL 的文章（暂不支持小红书）|
|操作|点击按钮|甩链接给我|

**数据最终都流向 Obsidian，完整工作流是：**

- 电脑端阅读：用 WebNoter
    
- 手机端阅读：用 ClawNoter
    
- 整理和复用：Obsidian + OpenClaw/Claude Code/Cursor等任何你喜欢的AI工具
    

无论你在哪里看到好文，都能顺手续沉淀。

  

03

**写在最后**

对我们来说，WebNoter和 ClawNoter 的重点不是功能有多全，而是能不能把“看到内容”到“保存下来”这一步做得足够自然、足够低摩擦。因为只有当摩擦足够低，记录这件事才会更容易持续发生，这样才会慢慢形成个人知识的沉淀积累。现在，这些沉淀既能帮助 AI 更理解你的偏好和关注点，也能在其他工具（claude code、OpenClaw等 AI 工具）的帮助下，进一步转化为你的思考积累、甚至是内容产出。

  

04

**Hi！我们是 ClawNoter 的开发者**

Liz: 10+ 年算法背景，前腾讯 & top外资，野生全栈，热爱build，技术E人。专注于将前沿算法落地为真实可用的产品，也喜欢把抽象复杂的技术讲得通俗有趣。欢迎留言交流=D

Xinran：Research AI+发起人，先后毕业于 Tongji 和 Cornell，是一个设计出身的 AI 产品人，HCI 野生研究者。发起的Research AI+是一个开放的、由青年研究者与工程师、AI builders组成的Global社区，成员涵盖PhD、高校青年教师、 Lab PI/研究员、Big‑Tech 科学家/工程师和Researcher Founder。