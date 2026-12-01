# OpenClaw 基建篇：我把 Mac mini 变成了无屏幕的小龙虾常驻主机

今年 1 月开始玩小龙虾，当时是直接部署在 Railway 上。但用了一段时间后，总觉得没有把它的潜力真正发挥出来，而且和家里的苹果设备也没办法很好协同。正好年前抽中了国补，我就顺势入手了一台Mac mini，想着把它当成自己的 AI 小主机。

拎回家之后才发现一个很现实的问题：如果专门再给它配一台显示器，不仅占地方，其实也有点浪费。因为大多数时候，我只是希望它安安静静当个主机放在那里，需要的时候远程连上就行。

这里先补一句很重要的前置提醒，无屏不是从第一秒就成立的。你得先完成一次开荒配置，把网络和远程入口都配好，后面才可以长期不接显示器。

所以我的策略是：先在有屏环境把所有需要的服务都配置好，比如远程访问、网络设置，以及把家里的 WiFi 预先连好。 这样带回家之后，它一开机就能自动联网，我只需要用 MacBook 就可以远程接管这台 Mac mini。

还有一个更常见的场景：你可能不只是想在家里同一网络下连接，还会希望出门在外时也能随时连回家里的 Mac mini。针对这种情况，相应的配置方法我也一起整理了一下。

  

你最终要达到的状态

先说同网的最终状态，在家里同一网络下，你能做到两件事

- 看到 Mac mini 桌面，在 MacBook 中连接`vnc://liz-mini.local`
    
- 进命令行救援，在 MacBook 终端使用`ssh 用户名@liz-mini.local`
    

只要这两条能通，Mac mini 就可以长期无屏运行。

**如果你希望人在外面也能连回家里的 Mac mini，那么最终状态会变成**

- **`ssh 用户名@<macmini 的 100.x 地址>`**
    
- **`vnc://<macmini 的 100.x 地址>`**
    

**100.x 地址是 Tailscale 给每台设备分配的内网地址，不受你换 WiFi 影响。**

  

最终的效果就是：在你的主力机**MacBook**上直接使用**屏幕共享（Screen Sharing）**，在需要的时候远程控制 Mac mini。**这样就不需要再单独给 Mac mini 配置显示器、鼠标和键盘**，它可以一直当作一台安静运行的小主机。 

![MacBook 通过屏幕共享远程控制 Mac mini 的效果](/assets/blog/openclaw-mac-mini-infrastructure/remote-desktop.jpg)

  

  

01

**先做提前开荒**

地点不限，苹果店、办公室、朋友家、家里电视都行。重点是先有屏幕把关键设置做完。

Step 1 完成首次开机初始化

把新机开机向导走完，创建好你的本机账号。  
之后的屏幕共享和 SSH 都基于这个账号授权。

Step 2 先连一次网络

我更推荐用手机热点做这一步，因为不依赖现场网络环境。  
连上网之后再继续下面的设置。

Step 3 给 Mac mini 起一个好记的名字

路径 系统设置 通用 关于本机 名称  
建议改成纯英文小写，例如`liz-mini`  
这样后面你就能用`liz-mini.local`连接，省掉记 IP 的麻烦。

Step 4 打开屏幕共享

路径 系统设置 通用 共享 打开屏幕共享  
点右侧的 i，建议这样设

- 允许访问 仅这些用户
    
- 把你自己的账号加进去
    
- 权限 观察 加 控制
    
- 任何人都可以请求取得控制屏幕的权限 建议保持关闭
    

![在系统设置的共享页面开启屏幕共享和远程登录](/assets/blog/openclaw-mac-mini-infrastructure/sharing-settings.jpg)

![屏幕共享详情中添加允许访问的用户](/assets/blog/openclaw-mac-mini-infrastructure/sharing-permissions.jpg)

  

Step 5 打开 SSH（可选）

路径 系统设置 通用 共享 打开远程登录  
同样建议

- 允许访问 仅这些用户
    
- 只加你自己的账号
    

以后哪怕屏幕共享偶尔连不上，SSH 也是你的救命通道。

建议记住用户名是什么，后续在 MacBook 上要使用，在 Mac mini 上的 terminal 输入

BASH

```
whoami
```

输出就是 SSH 的用户名。

Step 6 把家里 WiFi 先加进去，并勾选自动加入

这一步是关键。  
把家里 WiFi 的名称和密码输好，确保系统设置里显示它会自动加入。

Step 7 防止无屏状态下睡死

很多系统里你会发现找不到节能入口，所以我直接用终端设置

BASH

```
sudo pmset -a sleep 0 disksleep 0 displaysleep 30sudo pmset -a womp 1sudo pmset -a autorestart 1sudo pmset -a powernap 0
```

含义很简单

- 不自动睡眠
    
- 允许网络唤醒
    
- 断电后来电自动开机
    
- 关掉 Power Nap 减少奇怪状态
    

检查是否生效

BASH

```
pmset -g
```

  

  

02

**回家后怎么用**

回家后你只需要做两件事

1. Mac mini 通电开机，等 1 到 2 分钟
    
2. MacBook 连上同一个家里 WiFi
    

然后开始连接。

方式 1 用屏幕共享看 Mac mini 桌面

MacBook 连接方式

- Spotlight 直接开屏幕共享，也就是 Command 加空格，输入 屏幕共享 或 Screen Sharing 并打开 App
    
- 输入`vnc://liz-mini.local`
    
- 弹窗输入 Mac mini 的用户名和密码，连接成功后出现的窗口就是 Mac mini 桌面 
    

![通过 vnc://liz-mini.local 连接同一局域网中的 Mac mini](/assets/blog/openclaw-mac-mini-infrastructure/local-connection.png)

  

如果`.local`连不上，再用 IP`vnc://192.168.x.x`

方式 2 用 SSH 连接

在 MacBook 终端输入

BASH

```
ssh 用户名@liz-mini.local
```

  

  

03

**出门在外也能连回家里的 Mac mini**

**前面讲的是同一局域网内无屏接管，也就是 MacBook 和 Mac mini 接同一个 WiFi，用的是`liz-mini.local`。****但如果你也经常在外面办公，通常会遇到这个问题。**  
  

我在外面，MacBook 连的是外部 WiFi 或手机热点，Mac mini 在家，连的是家里 WiFi，两边公网 IP 和局域网段都不一样，`.local`当然也就失效了。

我希望实现的效果是，无论我在哪个网络下，只要能上网，我都能连回家里的 Mac mini。最好还要单向访问，也就是 MacBook 能访问 Mac mini，Mac mini 不要反过来访问我的 MacBook。原因是 Mac mini 后续会变成我的小龙虾实验场，我希望不要有任何风险蔓延到我的主机电脑 MacBook，小龙虾是我的小宠物，Mac mini 是我的小龙虾养的小宠物 =）

Step 1 在 MacBook & Mac mini上安装并登录 Tailscale

通过**官网下载并安装**Tailscale，然后登录

BASH

```
tailscale uptailscale status --selftailscale ip -4
```

Step 2 确认两台机器已经互相看得见

如果两台设备在同一个 tailnet，你会在输出里同时看到两台设备的名字和 100.x 地址，类似这样

```
100.***.***.**  liz-mini     you@      macOS   active; direct ***100.***.***.**  liz-macbook  you@      macOS   -
```

你主要看这几件事就够了

- 列表里能同时看到`liz-mini`和`liz-macbook`
    
- 两行都有`100.`开头的 Tailscale IP
    

Step 3 在外面怎么连回家里的 Mac mini

先在 MacBook 上找到 Mac mini 的 100.x 地址

BASH

```
tailscale status
```

通过Macbook 上的屏幕共享，在 MacBook 上

BASH

```
open "vnc://<macmini_100x_IP>"
```

**前提是你在 Part 1 的开荒阶段已经把屏幕共享打开了。**  

![在屏幕共享中使用 Tailscale 地址连接 Mac mini](/assets/blog/openclaw-mac-mini-infrastructure/tailscale-connection.png)

  

也可以使用 SSH进入 Macmini

BASH

```
ssh <macmini用户名>@<macmini_100x_IP>
```

  

Step 4. Tailscale 的基础安全设置

Tailscale 本身很方便，但有一个前提：同一个 tailnet 里的设备是可以互相访问的。 如果完全不做限制，Mac mini 这种实验机会有“反向碰到主力机”的风险。

**MacBook 可以远程控制 Mac mini，但 Mac mini 不要反向访问 MacBook。**

可先进行下面这套基础配置。

#### 1）在 MacBook 上开启“入站防护”

在 MacBook 终端执行：

```
tailscale set --shields-up=true
```

这一步可以理解成：先把 MacBook 的“门”关上，减少被其他设备主动连入的机会。

如果以后要临时恢复：

```
tailscale set --shields-up=false
```

####   

#### 2）在 MacBook 关闭不需要的共享入口

进入：系统设置 -> 通用 -> 共享 把你不需要的共享项关掉（比如文件共享、远程管理等）。 原则：**主力机只做主动连接，不做被动暴露。**

####   

#### 3）在 Mac mini 只开必要服务（也就是我们Part1中 Step 4 & 5的配置)

进入：系统设置 -> 通用 -> 共享，只开你确实要用的：

- 远程登录（SSH，对应 22）
    
- 屏幕共享（VNC，对应 5900，按需开启）
    

然后点进服务详情，把“允许访问”改成：**仅这些用户**，只保留你自己的账号。

####   

#### 4）给 Tailscale 账号开双重验证（2FA）

防止账号被盗的底线配置。账号安全了，tailnet 才安全。

做完这 4 步，你就有一个够用的“基础安全版”：

- 你可以从 MacBook 控制 Mac mini
    
- MacBook 默认更封闭，不容易被反向访问
    
- Mac mini 只暴露最少入口，风险更可控
    

后面如果你想再升级，可以再去配 Tailscale 的访问规则（ACL），做更细的“谁能访问谁”。

  

  

05

**容易踩的坑**

1. Mac mini 从没连过家里 WiFi  
    那它回家后不会自动联网，你也就远程找不到它。  
    解决办法 提前把 WiFi 加进去，或者用电视 HDMI 临时救场。
    
2. IP 变了  
    换网络 IP 会变，所以同网更推荐用`liz-mini.local`，出门更推荐用 Tailscale 的 100.x 地址。
    
3. 机器睡死  
    记得做防睡眠设置，无屏机器最怕看不见又叫不醒。
    

  

  

06

**我的工作流整理如下**

在家同网  
`vnc://liz-mini.local`  
`ssh 用户名@liz-mini.local`

出门在外  
`vnc://<macmini 的 100.x 地址>`  
`ssh 用户名@<macmini 的 100.x 地址>`

彻底不配显示器、鼠标、键盘，Mac mini 就当一台安静的小主机跑小龙虾任务就好啦，我人在外面也能随时远程指挥它干活，而且只有我能指挥它哦～～