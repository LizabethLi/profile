# OpenClaw协作篇：MacBook 和 Mac mini，如何安全地同步数据？

上一篇[OpenClaw 基建篇：我把 Mac mini 变成了无屏幕的小龙虾常驻主机](https://mp.weixin.qq.com/s?__biz=MzE5MTU5MjcwNw==&mid=2247484050&idx=1&sn=e3cc55d063047faf20bfe03b3a3b9542&scene=21#wechat_redirect)，我解决的是 Mac mini 的远程控制问题。这一篇，我想继续往前走一步，解决两台设备之间的数据同步。对我来说，**Mac mini 不只是一个能被远程控制的小主机，我更希望它逐步成为自己的个人 AI 终端，以及个人数字基建的一部分。**但这件事很快就会碰到一个现实问题：我的数据其实分散在不同设备上。所以这一篇要回答的问题是：当数据分散在 MacBook 和 Mac mini 上时，怎样让它们高效、安全地互通起来。

  

01

**核心需求**

在第一篇里，我已经把 Mac mini 配成了无屏主机，可以随时用 MacBook 远程控制它。

但我真正的目标不仅仅是「能远程控制」，而是**把 Mac mini 打造成我的个人 AI 终端和并做个人数字基建**。

这就涉及到一个问题：**我的数据分布在哪里？**

目前的情况是：

- **大部分数据在 MacBook 里**——这是我日常办公的主力机
    
- **与 AI 交互的各种数据**：包括我近期学习的内容、和 AI 的对话记录、通过各种 skills 积累的经验和方法论，我也希望能在两台设备之间打通
    

换句话说，我需要随时随地都能便捷地获取这些数据。可能一个需求来了，我立刻就需要某份资料；可能一个想法出现了，我想立刻从笔记里翻出之前积累的内容。

所以我需要解决数据分散问题：

- **MacBook**：日常主力机，存储大部分数据
    
- **Mac mini**：AI 终端，需同步学习内容、对话记录、skills 积累
    

**关键问题**：如何让两台设备数据高效互通？

  

  

02

**解决方案：双轨并行**

方式一：GitHub 同步（常规数据）

**适用场景**：

- 定期同步的文本、笔记、少量图片
    
- 需要版本控制的代码、配置文件
    
- 长期积累的知识库
    

考虑到这台 Mac mini 主要是为小龙虾及类似框架服务的，我专门为它配置了独立的 GitHub 账户。进一步说，我其实为这套环境准备了一整套独立的 NPA 账户，包括 GitHub、iCloud、Google 等，也建议有类似需求的同学尽量把这类实验环境和个人主力账户分开。

原因还是为了安全，我希望小龙虾这类框架能够尽可能释放能力，但前提始终是边界清楚、风险可控。对我来说，这台 Mac mini 更像是小龙虾的 playground，而不是和个人主力环境混在一起的一台普通设备。

  

方式二：Tailscale + 脚本（偶发数据）

**适用场景**：

- 不定期但随时可能需要的文件
    
- 无需版本控制的临时数据
    

**核心优势**：

- 随时可用，无需提前 commit
    
- 按需拉取任意文件
    
- 文件默认进入隔离区
    

  

  

03

**方式二实现细节**

一、核心设计

#### 1. 明确设备关系（安全是最高的 priority）

- MacBook 主动访问 Mac mini
    
- Mac mini 无反向访问权限
    

#### 2. 隔离区机制

所有从 Mac mini 拉回的文件先进入：

```
~/Quarantine/from-remote-device/
```

流程：拉取 → 检查 → 确认 → 移入工作区

#### 3. 简化操作

```
sync mac-mini:~/Downloads/test.pdf
```

#### 4. 架构

```
MacBook（主力机）   ↓ Tailscale 网络Mac mini（实验机）   ↑ SSH + rsyncsync 脚本
```

二、准备工作

#### 1. Tailscale

提供私有网络连接，支持自定义访问规则，无需公网 IP。

#### 2. SSH 密钥

SSH 是连接两台机器的基础通道。

如果你还没有 SSH key，可以在`MacBook`上执行：

BASH

```
ssh-keygen -t ed25519 -C “your_email@example.com”
```

一路回车就可以，默认会生成到：

BASH

```
~/.ssh/id_ed25519~/.ssh/id_ed25519.pub
```

私钥`id_ed25519`要配置在本地的 SSH config 里，公钥`id_ed25519.pub`要放到 Mac mini 的`~/.ssh/authorized_keys`。

#### 3. sync 脚本

封装 SSH + rsync 的命令行工具。

  

三、Tailscale 访问策略

**目标**：允许 MacBook 访问 Mac mini，禁止反向访问。

#### 给 Mac mini 打标签

```
tag:mac-mini-risky
```

#### 修改 Policy

JAVASCRIPT

```
{"tagOwners": {"tag:mac-mini-risky": []  },"grants": [    {"src": ["autogroup:member"],"dst": ["autogroup:self"],"ip": ["*"]    },    {// 替换为你的 Tailscale 账户（Admin Console 右上角查看）// 格式：someone@gmail.com 或 someone@github"src": ["<your_tailscale_identity>"],"dst": ["tag:mac-mini-risky"],"ip": ["*"]    }  ]}</your_tailscale_identity>
```

四、配置 SSH

在`~/.ssh/config`添加：

```
Host mac-mini  HostName   User   IdentityFile ~/.ssh/id_ed25519  IdentitiesOnly yes
```

参数说明：

- `Host mac-mini`：别名，可直接`ssh mac-mini`
    
- `HostName`: Mac mini 的 Tailscale 主机名
    
- `IdentitiesOnly yes`：强制只用指定密钥
    

五、sync 脚本设计

#### 技术栈

- Tailscale：网络通路
    
- SSH config：连接方式
    
- rsync：文件传输
    
- sync 脚本：路径管理和安全策略
    

#### 三个关键设计

**1. 优先用 SSH host**  
避免`tailscale ip`状态问题，只要`ssh mac-mini`能通即可。

**2. Pull 默认进隔离目录**

```
~/Quarantine/from-remote-device/
```

**3. 危险操作需显式开关**

```
sync --unsafe-direct mac-mini:~/Downloads/test.pdf Downloads
```

六、日常使用

#### 拉取文件

```
sync mac-mini:~/Downloads/test.pdf
```

#### 推送文件

```
sync mac-mini ~/Downloads/carbon.png
```

#### 直写正式目录（不推荐）

```
sync --unsafe-direct mac-mini:~/Downloads/test.pdf Downloads
```

  

  

04

**总结**

**核心理念**：控制权留在主力机，风险隔离在传输层。

- **GitHub 同步**：常规文本、笔记、配置
    
- **Tailscale + 脚本**：偶发任意文件拉取
    
- **隔离区机制**：数据进入前安全检查
    

  

  

05

**Sync完整代码**

开源仓库包含完整实现：

```
git clone https://github.com/LizabethLi/mac-file-bridge.gitcd mac-file-bridge
```

README 包含：

1. `config.example.yml`配置说明
    
2. SSH host 配置步骤
    
3. `sync`命令安装方法
    
4. 常见用法示例