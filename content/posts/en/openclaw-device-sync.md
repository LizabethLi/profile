# OpenClaw Collaboration: How Can a MacBook and Mac mini Sync Data Safely?

In my previous post, [OpenClaw Infrastructure: Turning My Mac mini into an Always-On, Headless OpenClaw Host](https://mp.weixin.qq.com/s?__biz=MzE5MTU5MjcwNw==&mid=2247484050&idx=1&sn=e3cc55d063047faf20bfe03b3a3b9542&scene=21#wechat_redirect), I worked out how to control a Mac mini remotely. This time, I want to take the next step: synchronizing data between the two devices. For me, **the Mac mini is more than a small computer I can control remotely. I want it to gradually become my personal AI terminal and part of my personal digital infrastructure.** That quickly brings up a practical problem: my data is spread across different devices. So this post asks how to let data on a MacBook and a Mac mini move between them efficiently and safely.

## 01 · Core Requirements

In the first post, I configured the Mac mini as a headless host that I can control remotely from my MacBook at any time.

But my real goal goes beyond “being able to control it remotely.” I want to **turn the Mac mini into my personal AI terminal and build my own digital infrastructure**.

That raises a question: **Where does my data live?**

Here is the current situation:

- **Most of my data is on the MacBook**—my main computer for everyday work.
- **All kinds of data from my interactions with AI:** what I have been learning recently, my conversations with AI, and the experience and methods accumulated through various skills. I want these to be accessible across both devices, too.

In other words, I need convenient access to this data wherever I am, whenever I need it. A task might come up that requires a particular document immediately; an idea might strike, and I want to find something I previously collected in my notes.

So I need to address this fragmentation:

- **MacBook:** my everyday main computer, where most of my data is stored.
- **Mac mini:** my AI terminal, which needs synchronized learning materials, conversation histories, and knowledge accumulated through skills.

**The key question:** How can the two devices exchange data efficiently?

## 02 · The Solution: Two Parallel Approaches

### Approach One: GitHub Sync for Routine Data

**Suitable for:**

- Text, notes, and small numbers of images that are synchronized regularly.
- Code and configuration files that need version control.
- A knowledge base built up over time.

Since this Mac mini mainly serves OpenClaw and similar frameworks, I set up a separate GitHub account for it. In fact, I prepared a whole set of independent NPA accounts for this environment, including GitHub, iCloud, and Google. If you have similar needs, I also recommend separating this kind of experimental environment from your main personal accounts as much as possible.

The reason is still security. I want frameworks such as OpenClaw to have as much room as possible to use their capabilities, but always within clear boundaries and manageable risks. To me, this Mac mini is more like OpenClaw’s playground than an ordinary device mixed into my primary personal environment.

### Approach Two: Tailscale + Scripts for Occasional Data

**Suitable for:**

- Files needed irregularly but potentially at any moment.
- Temporary data that does not need version control.

**Key advantages:**

- Available at any time, without making a commit first.
- Fetch any file on demand.
- Files enter a quarantine area by default.

## 03 · Implementation Details for Approach Two

### I. Core Design

#### 1. Make the Device Relationship Explicit—Security Is the Highest Priority

- The MacBook initiates access to the Mac mini.
- The Mac mini has no permission to access the MacBook in the reverse direction.

#### 2. A Quarantine Mechanism

All files fetched from the Mac mini first go into:

```
~/Quarantine/from-remote-device/
```

The workflow is: fetch → inspect → confirm → move into the workspace.

#### 3. Simplify the Operation

```
sync mac-mini:~/Downloads/test.pdf
```

#### 4. Architecture

```
MacBook（主力机）   ↓ Tailscale 网络Mac mini（实验机）   ↑ SSH + rsyncsync 脚本
```

### II. Preparation

#### 1. Tailscale

Provides a private network connection, supports custom access rules, and requires no public IP address.

#### 2. SSH Keys

SSH is the basic channel connecting the two machines.

If you do not yet have an SSH key, run this on the `MacBook`:

BASH

```
ssh-keygen -t ed25519 -C “your_email@example.com”
```

Press Enter through the prompts. By default, the files will be generated at:

BASH

```
~/.ssh/id_ed25519~/.ssh/id_ed25519.pub
```

Configure the private key, `id_ed25519`, in your local SSH config. Put the public key, `id_ed25519.pub`, in `~/.ssh/authorized_keys` on the Mac mini.

#### 3. The sync Script

A command-line tool that wraps SSH + rsync.

### III. Tailscale Access Policy

**Goal:** Allow the MacBook to access the Mac mini, while preventing access in the reverse direction.

#### Tag the Mac mini

```
tag:mac-mini-risky
```

#### Modify the Policy

JAVASCRIPT

```
{"tagOwners": {"tag:mac-mini-risky": []  },"grants": [    {"src": ["autogroup:member"],"dst": ["autogroup:self"],"ip": ["*"]    },    {// 替换为你的 Tailscale 账户（Admin Console 右上角查看）// 格式：someone@gmail.com 或 someone@github"src": ["<your_tailscale_identity>"],"dst": ["tag:mac-mini-risky"],"ip": ["*"]    }  ]}</your_tailscale_identity>
```

### IV. Configure SSH

Add the following to `~/.ssh/config`:

```
Host mac-mini  HostName   User   IdentityFile ~/.ssh/id_ed25519  IdentitiesOnly yes
```

Parameter notes:

- `Host mac-mini`: an alias, allowing you to run `ssh mac-mini` directly.
- `HostName`: the Mac mini’s Tailscale hostname.
- `IdentitiesOnly yes`: forces SSH to use only the specified key.

### V. Design of the sync Script

#### Technology Stack

- Tailscale: the network connection.
- SSH config: how to connect.
- rsync: file transfer.
- The sync script: path management and security policies.

#### Three Key Design Choices

**1. Prefer the SSH host**  
Avoid issues with the state of `tailscale ip`; all that matters is that `ssh mac-mini` works.

**2. Pulls Go into the Quarantine Directory by Default**

```
~/Quarantine/from-remote-device/
```

**3. Dangerous Operations Require an Explicit Flag**

```
sync --unsafe-direct mac-mini:~/Downloads/test.pdf Downloads
```

### VI. Everyday Use

#### Pull a File

```
sync mac-mini:~/Downloads/test.pdf
```

#### Push a File

```
sync mac-mini ~/Downloads/carbon.png
```

#### Write Directly into a Regular Directory—Not Recommended

```
sync --unsafe-direct mac-mini:~/Downloads/test.pdf Downloads
```

## 04 · Summary

**Core principle:** Keep control on the main computer and isolate risk at the transfer layer.

- **GitHub sync:** routine text, notes, and configuration.
- **Tailscale + scripts:** fetching arbitrary files as needed.
- **Quarantine mechanism:** a security check before data enters the workspace.

## 05 · The Complete Sync Code

The open-source repository contains the full implementation:

```
git clone https://github.com/LizabethLi/mac-file-bridge.gitcd mac-file-bridge
```

The README includes:

1. Configuration instructions for `config.example.yml`.
2. Steps for configuring the SSH host.
3. How to install the `sync` command.
4. Examples of common usage.
