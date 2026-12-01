# 🦞 ClawNoter: Quickly Save Webpage Metadata and Full Text to Obsidian | An OpenClaw Skill | Supports WeChat Posts and X Articles

ClawNoter is here: a knowledge-management and note-taking tool that connects OpenClaw with Obsidian! This time, it comes as a Skill, making it easy to save a webpage’s title, URL, your notes, and its complete text. It supports articles from WeChat official accounts and X Articles!

Download the skill here. Stars 🌟 are welcome, as are pull requests to help improve it—we are still actively refining and iterating on it:

**GitHub repo:** https://github.com/LizabethLi/clawnoter-obsidian

## Why ClawNoter?

We previously built a Chrome extension, WebNoter, that connects to Obsidian. While you browse the web, it lets you save fragments of thought and the original article to your personal Obsidian knowledge base in one click. Many of you are already using it:

[A Major Update to Our Free Immersive Web Note-Taking Tool: Web Noter Now Connects to Obsidian, with a Workflow for Claude Code and OpenClaw](https://mp.weixin.qq.com/s?__biz=MzE5MTU5MjcwNw==&mid=2247484040&idx=1&sn=aeb3bb0c08ec3d16c5a915693ad7698f&scene=21#wechat_redirect)

But people also asked: What if I find a great article on my phone? A Chrome extension is not very phone-friendly.

So we built a second entry point: **ClawNoter**. This OpenClaw Skill lets you save content you find on your phone directly to **Obsidian** through a chat. You can talk to it through Telegram, Discord, Feishu, WeChat, or any other messaging tool supported by OpenClaw, and save content as you go—including the webpage title, URL, your comments, and the original text. It creates a structured content archive, stored in your own Obsidian Vault; see the examples below for what the saved result looks like.

Incidentally, WeChat finally added OpenClaw support while I was writing this post.

## 01 · How to Use It

### Installation and Initial Setup

Run: npx clawhub@latest install clawnoter-obsidian-save

Or simply tell your OpenClaw:

**“Go to Clawhub and install the ClawNoter Obsidian Skill for me.”**

If this is your first time using it, you will be guided through configuration. ClawNoter will ask:  
**Do you want to save to a local Obsidian Vault or one on iCloud?**

![Installing ClawNoter in Telegram and choosing a local or iCloud Obsidian Vault](/assets/blog/clawnoter-obsidian-skill/initial-setup.png)

After you make your choice, if the system finds Obsidian on your device, it will check whether the corresponding Obsidian Vault exists.

If it finds an available Vault, it will also ask:  
**Would you like to create a new folder for this content?**

Once you have selected these settings, including:

- Local storage or iCloud.
- The corresponding Vault path.
- The name of the folder you created or specified.

They will all be saved automatically.

### Subsequent Use

#### 1. Save Directly

Send only a link, and it will save it for you.

For example:

“Use ClawNoter to save this link for me:  
https://xxx.com/article”

This is useful when you want to collect something quickly first.

#### 2. Save It with a Comment

You can also add a short note when sending the link.

For example:

“Use ClawNoter to save this link for me:  
https://xxx.com/article

And add this comment: this article discusses agent memory in connection with git log.”

Along with the webpage content, it will save your note as a `page comment`.

![Sending an article link in Discord and receiving a ClawNoter save confirmation with the file location](/assets/blog/clawnoter-obsidian-skill/save-confirmation.png)

### What Is Saved to Obsidian

```
---title:"文章标题"url:"xxx"created:"保存日期"pagecomment:"你的一句话备注"---> [!note]-📄FullArticle>文章正文...
```

The collapsible block contains the full text, and `pagecomment` holds your note.

The image below shows an example saved to Obsidian.

![An article saved to Obsidian by ClawNoter, including metadata and the full text](/assets/blog/clawnoter-obsidian-skill/saved-article-example.png)

## 02 · Desktop + Mobile = A Complete Workflow

| | Desktop | Mobile |
|---|---|---|
| Tool | WebNoter extension | ClawNoter (OpenClaw Skill) |
| Scenario | Finding a good article in the browser | Any article with a URL you can find (RedNote is not supported yet) |
| Action | Click a button | Send me the link |

**The data all ends up in Obsidian. The complete workflow is:**

- Reading on a computer: use WebNoter.
- Reading on a phone: use ClawNoter.
- Organizing and reusing: Obsidian + OpenClaw, Claude Code, Cursor, or any AI tool you prefer.

Wherever you find a good article, you can save it as you go.

## 03 · A Final Thought

For us, the point of WebNoter and ClawNoter is not how many features they have. It is whether they make the step from “seeing something” to “saving it” natural enough, with little enough friction. When friction is low, capturing information becomes easier to keep doing, and a personal knowledge base can gradually accumulate. Those accumulated notes can now help AI better understand your preferences and interests. With the help of other tools, such as Claude Code and OpenClaw, they can also develop into a record of your thinking, or even new content.

## 04 · Hi! We Are the Developers of ClawNoter

Liz: 10+ years working on algorithms, formerly at Tencent and leading multinational companies; a self-taught full-stack developer who loves building things and is an extrovert in tech. I focus on turning cutting-edge algorithms into products people can actually use, and I enjoy making abstract, complex technology accessible and engaging. Feel free to leave a comment and chat =D

Xinran: founder of Research AI+, a graduate of Tongji and Cornell, an AI product practitioner with a design background, and an independent HCI researcher. Research AI+ is an open global community of young researchers, engineers, and AI builders. Its members include PhD students, early-career university faculty, lab PIs and researchers, scientists and engineers at big tech companies, and researcher-founders.
