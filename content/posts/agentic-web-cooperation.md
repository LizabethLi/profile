# Agent 之间凭什么合作？Multi-Agent、Agentic Web 与机器经济的早期信号

今年 Berkeley RDI 的 Agentic AI Summit 2026聚集了 Andrew Ng、Ion Stoica、OpenAI 联合创始人 Wojciech Zaremba、Databricks CEO Ali Ghodsi、UC Berkeley 的 Dawn Song 等一批 AI 研究者、创业者和产业界负责人，从 Agent 基础设施、模型与系统，一路讨论到安全治理、Multi-Agent、Agentic Web 和机器经济。

其中有一组讨论让我尤其感兴趣：

**Multi-Agent 最难的问题，也许从来不是 Multi，而是 Agent 之间凭什么合作。**

Agents 已经越来越聪明了。它们会推理、调用工具，能够拆分任务，也开始彼此协作。**但它们真的学会“社会化”了吗？**

这里的“社会化”当然不是说 Agent 要变得更像人。

我更好奇的是：当 Agent 不再只是同一个系统里的几个角色，而是开始代表不同的人、公司和利益方，它们还能不能发现彼此、理解彼此的能力，把任务安全地交出去，并在没有默认信任的情况下完成合作？

我没有在峰会上听到一个现成的答案。

但不同分享者从 Multi-Agent 架构、Agent Delegation、身份与安全、可信发现和机器支付等方向，分别碰到了这个问题的一部分。

把这些原本分散的讨论放到一起以后，几个更具体的问题就出来了：

- **Multi-Agent 在什么条件下，真的比 Single-Agent 更有价值？**
    
- **当一个 Agent 把任务委托给另一个 Agent，它究竟交出了什么？**
    
- **当 Agent 分别代表不同的人和组织，原来的协作逻辑还成立吗？**
    
- **一个 Agent 第一次遇见陌生 Agent，凭什么把任务交给它？**
    
- **机器已经可以自己付款，怎样才算真正形成一个市场？**
    

这篇文章不会逐场复述峰会。

我想从一个**100 美元任务**开始，顺着这些问题拆，看看 Multi-Agent 从一个系统工程问题走向跨组织协作之后，究竟会遇到什么。也看看我们今天熟悉的 Agent Stack，是否正在发生一些更底层的变化。

  

01

**从一个 100 美元的任务开始**

MIT 教授 Ramesh Raskar 描述了一个假想任务：

一位医生愿意拿出 100 美元，为一名疑难患者寻找更好的诊疗方案。

在他设想的 Agent 网络里，这个任务不再由一个“超级医疗 Agent”独立完成。来自不同机构、掌握不同专业能力的 Agent，可以发现这个需求、决定是否参与，并通过协作或竞争形成结果；报酬再根据实际贡献进行分配。

把这个场景继续拆开以后，我首先想到的却不是“未来会不会有十亿个 Agent”，而是一些更麻烦的问题：这个 Agent 是谁？它真的具备自己声称的医疗能力吗？谁允许它访问患者数据？它能不能继续把任务交给另一个 Agent？它提交的诊断用了什么证据？十个 Agent 都参与了，谁真正创造了价值？结果错了以后，谁退款，谁承担责任？

这些问题并不是 Raskar 在那个场景里逐条给出的答案，而是我的追问。

> **Multi-Agent 接下来真正重要的变化，也许不是从 10 个 Agent 扩展到 1000 个 Agent，而是 Agent 开始跨越组织边界进行委托。**

当多个 Agent 都属于同一个 Owner，共享同一套权限系统和最终目标时，问题主要还是系统工程：怎么拆任务、怎么 Routing、怎么共享 Context、怎么控制成本和延迟。

但一旦 Agent 开始代表不同的人、公司和利益方，问题性质就变了。一次简单的"把任务交给另一个 Agent"，背后突然需要同时回答身份、授权、能力证明、执行证据、结果验证、信誉、支付，以及失败后的责任。

这也是我对 Agent 下一阶段的一个 working thesis：

> **Agent 的瓶颈正在从 Intelligence，逐渐扩展到 Institutions。**

这里说的 Institutions，不是抽象的政策或者监管。它更接近一套机器可以直接执行的制度：谁可以代表谁行动，什么权限可以被授予，任务能不能继续转委托，结果怎样被验证，什么时候付款，失败以后怎样撤销、退款和追责。

如果这些机制没有建立起来，所谓 Agentic Web 很可能仍然只是几个平台内部越来越复杂的 Multi-Agent Workflow。

  

02

**在讨论 Agent Society 之前，先证明为什么需要多个 Agent**

这是峰会上另一个让我觉得很重要的问题。

**为什么一定需要多个 Agent？**

如果一个更强的模型，加上足够长的 Context、Tool Use 和推理预算，就能完成同样的工作，那么把任务拆给 5 个、20 个甚至 100 个 Agent，很可能只是在增加 Token、延迟和系统复杂度。

MIT 的 Markus Buehler 展示了一个很有意思的 Builder–Breaker 结构。

在他的系统里，Builder 负责建立尽可能简洁、能够解释已有数据的模型；Breaker 则主动寻找新的蛋白质和证据，希望暴露当前模型的失败区域。每一次模型修订还会经过明确的 gate，并留下 accepted、rejected 或 retracted 等可追踪状态。

这里是 Buehler 的系统设计。

但值得抽象出来的，并不是"两个 Agent 比一个 Agent 好"这层结论，而是这两个 Agent 之间存在真实的冲突目标、证据要求和接受规则。

Breaker 不是仅仅被 Prompt 成一个“更挑剔的角色”。它的任务目标和验收规则，就是主动寻找能够暴露 Builder 当前模型失效区域的证据。这和让三个 ChatGPT 分别扮演"乐观专家""悲观专家"和"中立专家"，然后互相 review 五轮，是完全不同的结构。

在我看来，如果几个 Agent 使用同一个 Foundation Model，读取相同的数据，调用相同的 Retrieval，只是在 System Prompt 中拥有不同角色，系统很容易制造一种“共识幻觉”：**看起来多个专家完成了交叉验证，实际上可能只是同一种错误分布被重复采样和投票。**

Buehler 展示的另一个系统 ScienceClaw + Infinite，则让我注意到另一个可能更重要的变化。

这个系统允许独立 Agent 在没有中央 Planner 的情况下进行科学探索，**但真正连接它们的，不只是聊天记录，而是一层共享的 Artifact。**

每一次计算都会生成带有类型化 metadata、父节点和完整 computational lineage 的 Artifact。Agent 可以读取其他 Agent 的工作结果，也可以把暂时无法解决的信息需求广播出去，让其他 Agent 接手。

Buehler 展示的是这个系统。

从这里能引出一个更一般的问题：

> **Multi-Agent 的共享层，会不会正在从 Conversation 转向 Artifact？**

协作不再只是 Agent A 和 Agent B 聊天、B 再把摘要告诉 Agent C。而更接近：Agent A 提出一个假设，Agent B 基于假设运行一次计算，Agent C 找到反例，Agent D 基于反例重新分析——每一步都留下一个有来源、有状态、可以继续被验证和加工的工作对象。一个假设、一段代码、一次失败实验、一张结果表、一个模型预测，都可以成为后续 Agent 读取、验证和复用的对象。

所以与其把 Multi-Agent 的价值理解成"系统里一共启动了多少个角色"，不如看它是否创造了真实异质性，以及可验证、可复用的工作产物。

这也解释了为什么科学研究、Coding、Formal Proof、芯片设计等领域，可能比一般办公任务更早体现出 Multi-Agent 的价值：这些领域天然存在可以被独立验证和继续加工的 Artifact。

Stanford 的 James Zou 展示的 Virtual Lab 是另一个例子。

Virtual Lab 使用 AI Principal Investigator 和多个具有不同专业背景的 Scientist Agent，设计 nanobody pipeline，并最终把模型提出的候选送入现实实验验证。

项目本身证明的是一条的科学工作流，值得拿走的是它背后的结构：专业分工 → 计算工具 → 候选设计 → 现实实验

其中一个关键设计，是现实实验充当了 external verifier。系统不只依赖多个 Agent 在内部互相评价，而是把候选送到外部世界接受独立检验。

  

03

**但 Multi-Agent 的价值还远没有被证明**

为了检查这种判断是不是过度乐观，我又看了一些峰会之外的 benchmark。

2026 年的 BenchAgent 在统一 benchmark loader、tool access、answer contract、usage accounting 和 trajectory logging 后，将一个 Single-Agent anchor、五种 fixed MAS，以及一种 evolving MAS——EvoAgent——放到同一套执行和记录协议下进行比较。

结果并不支持“Agent 越多越好”。

在六种 MAS 中，只有 EvoAgent 的平均准确率在数值上超过了匹配的 Single-Agent anchor，但这一增益仍落在作者给出的单次实验不确定性范围内；其余五种 MAS 的平均准确率低了 2.56–11.29 个百分点，并处于更差的 accuracy–cost trade-off。

这不是 Summit speaker 的观点，而是我后来拿来检验前面 hypothesis 的外部 evidence。它至少提醒我们：Multi-Agent gain 并不会因为 Agent 数量增加而自动出现。

所以接下来真正值得看的，不是多少产品支持 20 个、100 个 Agent，而是：在控制相同 Token 和推理成本后，Multi-Agent 是否还有增益；不同 Agent 是否真的拥有异质资源；去掉某个角色以后性能是否显著下降；交叉验证是否真的降低了错误相关性；以及系统是否从 conversation-based coordination 走向 artifact-based coordination。

如果这些条件不存在，"Agent Society"很可能只是更昂贵的 Prompt Engineering。

  

04

**Agent Delegation 不是 Tool Calling**

如果第一个问题是：

> 为什么要把任务交给另一个 Agent？

第二个问题就是：

> **当任务真的交出去以后，究竟交出了什么？**

BMW Research 的 Daniel Homola 在峰会上讨论 multi-agent orchestration 时，强调了 Agent 与普通 Tool 在任务生命周期上的一个重要区别：

Agent 并不是普通 Tool。

一个 Tool Call 通常有一个相对明确的生命周期：输入 → 执行 → 返回输出 → 控制权回到调用者。

但 Agent 接到任务以后，可能进入自己的 autonomous loop。它可以持续调用工具、请求补充信息、等待外部事件，并在更长的生命周期里推进任务。

顺着这个区别再往上抽象一层，我会把 Agent Delegation 理解成：

> **一段不定长控制权的转移。**

如果这个 abstraction 成立，那么未来一次 Agent delegation 需要传递的就不应该只有：

`task = "帮我完成 X"`

至少还应该包含三个东西：

**Principal**：这个 Agent 代表谁行动？

**Permission / Budget**：它最多可以访问什么、花多少钱？

**Interrupt Condition**：什么情况下必须停止，并把控制权交回来？

再往下，还会自然出现 Expiry、Delegation Depth、Evidence Requirement、Rollback、Compensation 和 Human Escalation。

这些字段并不是 BMW 给出的标准协议，而是顺着 delegation 逻辑推出来的一个初步 Delegation Envelope。

这和今天 Backend Service 之间传递一个 Authentication Token 已经不完全是一回事。因为 Agent 不只是"使用权限"，它还有可能重新分配权限和控制权。

  

05

**Agent 正开始成为 first-class principal**

这里有一个峰会之外的产业 Signal 很值得放进来看。

Google Cloud 已经开始把 Agent Identity 作为一种独立的 IAM principal。这里的 **principal**，可以简单理解成“系统里可以被单独识别、授权和限制的行动主体”。

也就是说，过去 Agent 更多是借用背后应用程序的 API Key 或 Service Account 来访问资源；现在，一个具体的 Agent 开始可以拥有自己的身份和权限边界。相应的 Allow / Deny Policy 和 Principal Access Boundary，也可以直接围绕 Agent 这一主体建立。

Google 做的是一个具体的 IAM 产品。真正值得注意的是它背后的架构变化：Agent正开始从“拿着一个 API Key 的应用程序”，变成基础设施里可以被单独识别、授权、限制和审计的行动主体。

一旦这个变化发生，Agent Engineering 的问题也会随之变化。

过去几年，大量 Agent Framework 主要在解决 Planning、Memory、Tool Calling 和 Workflow。下一阶段可能越来越重要的，则是 Identity、Policy、Budget、Delegation、Interrupt、Checkpoint、Rollback 和 Audit。

模型负责产生智能。

> **Control Plane 决定这种智能到底被允许拥有多大的行动空间。**

  

06

**真正的 Agent Society，从 Multiple Owners 开始**

这又带来一个现在越来越重视的边界：

> **Multi-Agent ≠ Multi-Principal。**

假设一家公司内部运行 100 个 Agent：Research Agent、Coding Agent、Finance Agent、Procurement Agent……它们看起来已经很像一个 Agent Society。但这些 Agent 最终仍然属于同一个 Owner，共享同一套治理系统，并且服务于大体一致的目标。从制度角度看，它们仍然更接近一个复杂的软件系统。

真正困难的情况是：你的采购 Agent 想和供应商 Agent 谈价格；供应商 Agent 又调用一家物流公司的 Agent；双方掌握不同的私人信息；利益并不一致；甚至其中一方可能故意撒谎。这时问题的性质就完全不同了。

英国 ARIA 的 Scaling Trust 项目正是在研究这类问题：如何让 AI Agent 在 untrusted environments 中 coordinate、negotiate 和 verify，并研究其中的 failure modes。

ARIA 研究的是 adversarial coordination。它背后更大的变化是：同一 Owner 下，我们讨论的是 Routing、Permission、Observability、Retry；一旦进入 Multi-Principal Network，问题开始变成 Negotiation、Contract、Verifiability、Dispute 和 Liability。Failure 也不再只是 Bug，它可能是 Attack。

这也是为什么：

> **Agent Society 真正开始的地方，不是系统里 Agent 变多，而是它们不再属于同一个人。**

  

07

**连接不等于合作**

如果 Agent 属于不同 Owner，下一个问题自然是：

> 我的 Agent 第一次遇见你的 Agent，为什么敢把任务交给你？

Ramesh Raskar 将当前的 Agentic Web 类比为一个仍然缺少公共 discovery、resolution 和 verifiable identity infrastructure 的早期互联网。

NANDA Index 正在尝试解决其中的 Agent discovery 和 resolution 问题：通过一个轻量 Index 指向可加密验证的 AgentFacts，支持 multi-endpoint routing、capability assertion、revocation 和 key rotation。

但 Agent Discovery 和传统 DNS 有一个重要区别：DNS 主要回答 `openai.com` 在哪里；Agent Discovery 需要回答的可能是——我需要一个懂医疗影像、能够在 500ms 内返回、单次成本低于 0.1 美元、持有某种认证，而且允许处理这类患者数据的 Agent。

这已经不是简单的 name resolution。它同时涉及 Identity（你是谁）、Capability（你声称自己会什么）、Attestation（谁证明你真的会）、Reputation（你过去做得怎么样）、Trust（这一次，我愿不愿意把任务给你）、Liability（如果出事，谁承担损失）。

这组 taxonomy 是把 NANDA 的 discovery 问题继续拆开后的一个理解框架，并不是 NANDA 官方提出的统一分类。它让人越来越觉得：

> **Identity ≠ Capability ≠ Reputation ≠ Trust ≠ Liability。**

MCP、A2A 等协议当然很重要。

MCP 主要标准化 AI application 与 tools、resources 和 prompts 之间的连接，并提供相应的生命周期、能力协商和授权机制；A2A 则进一步覆盖 Agent capability discovery、long-running task lifecycle、message 与 artifact exchange，以及 authentication requirements。

这些协议解决了跨系统合作的协议前提，但协议互操作性本身，并不会自动建立 Reputation、Liability、Dispute Resolution 或 Compensation。

  

08

**Payment Rail 已经出现，但开放市场是否成立，仍未被证明**

当陌生 Agent 已经可以被发现、验证并得到授权以后，下一步自然就是：

> 怎么付钱？

Circle 在峰会上展示的是这条链路中的支付基础设施。

当 Agent 调用一个按次收费、价格低于 1 美分的 API 时，传统流程往往要求人类注册账户、绑定信用卡、购买套餐，再生成 API Key。

x402 和 Circle Nanopayments 试图让机器直接处理这套流程：服务端通过 `402 Payment Required` 返回价格和支付要求，Agent 签署 offchain payment authorization 后重新发起请求；服务端验证后交付资源，Gateway 再将大量授权聚合，计算净余额变化，并以批量方式完成链上结算。

Circle 展示的是 Payment Rail。但必须把另一个问题单独拿出来：

> **Payment Rail 不等于 Market。**

支付只证明 Money moved。真正的交易还需要回答：服务真的交付了吗？结果是否符合要求？重复扣款怎么办？能不能退款？发生欺诈怎么办？发生争议时谁判断？损失最终由谁承担？

所以对所谓 Machine Economy 的判断依然偏谨慎。我自己的感受是：现在看到的是很强的 Supply-side Signal，但公开、独立、可验证的 Demand-side Signal 仍然偏弱。（期待和大家交流～）

Wallet、x402、Nanopayments、Marketplace、Agent Identity、Registry、Gateway 都在快速出现。对我来说，更能说明 Machine Economy 开始形成的，不只是交易数量或者链上金额，而是越来越多独立 Agent Owner 持续拿真实资金，向陌生的第三方机器服务购买真实资源，并在第二个月、第三个月继续回来购买。

所以一个猜测是：Machine Economy 最早成立的商品，大概率会是那些低金额、数字化、机器可以验收、失败损失有限的资源。比如一次 API Call、一份结构化数据、一分钟 GPU Compute、一次模型推理、一个可以验证的 Proof。

换句话说：机器经济可能先表现为 Machine Procurement，而不是 Machine Capitalism。

当然，支付是一个非常宏大的命题，之前我在这篇文章[当 AI 拥有自己的钱包：Agent 驱动支付的底层架构与产业博弈](https://mp.weixin.qq.com/s?__biz=MzE5MTU5MjcwNw==&mid=2247484087&idx=1&sn=b88eb0eb2f906ac97e81cf71fe22e6e5&scene=21#wechat_redirect)也有讨论过，感兴趣的朋友也欢迎交流。

  

09

**把这些东西放在一起，暂时可以用四层来理解 Agent Infrastructure**

这里需要特别说明：

下面这个 Stack 不是 Berkeley Summit 上哪位 speaker 给出的 framework。它是我把 Buehler 的 Artifact、Homola 的 Delegation、Google 的 Agent Identity、ARIA 的 adversarial coordination、NANDA 的 discovery，以及 Circle 的 machine payment 放到一起以后，形成的一个 **working model**。

  

过去两年我们熟悉的 Agent Stack 大概是：

```
Model↓Reasoning↓Memory↓Tool Use↓Workflow / Harness
```

核心问题是：

> 怎么让一个 Agent 更能干？

而如果 Agent 真正开始跨组织接受委托，我目前会暂时把下面新增的基础设施分成四类：

```
Agent RuntimePlanning / Memory / Tool Use        ↓Artifact LayerAgent 到底做出了什么？        ↓Control PlaneAgent 被允许做什么？        ↓Trust Layer我为什么相信它？        ↓Transaction Layer怎样交换价值，失败以后怎么办？
```

**Artifact Layer** 回答：Agent 到底产生了什么可以被验证和复用的工作产物？

**Control Plane** 回答：Agent 被允许访问什么、花多少钱、继续委托多远，以及什么时候必须停下来？

**Trust Layer** 回答：它是谁、会什么、谁证明过、过去表现如何，以及这一次是否值得信任？

**Transaction Layer** 回答：怎样定价、采购、付款和结算，以及交付失败以后如何退款、处理争议和追责？

我现在还不能确定，这四类能力最终会不会真的形成四个独立的软件 Layer。一些可能被 Cloud 和 IAM 平台吸收；一些可能成为开放协议；另一些可能只在科学、Coding、Legal 等垂直领域成立。但原本分散在 Cloud Security、Distributed Systems、AI Evaluation、Crypto 和 Mechanism Design 中的问题，开始同时围绕 Agent 出现——这件事情本身就值得持续跟踪。

用一句话概括整个变化：

> **Agent 的瓶颈正在从 Intelligence，逐渐扩展到 Institutions。**

  

10

**Agentic Web 的最小单元，也许不是 Agent**

回到最开始那个 100 美元医疗任务。

大量 Agent 自动出现、组队、竞争、验证、分配收入。真正把这个场景拆开以后，会发现：最容易的部分，反而是再启动几个 Agent。真正困难的是，一项任务能不能在陌生参与者之间被完成一整套流程——发现、授权、执行、验证、撤销、结算、追责。

所以现在越来越觉得：

> **Agentic Web 的最小单元也许不是 Agent，而是一份可验证的委托。**

这份委托需要有明确的 Principal、权限边界、预算、生命周期、验收条件和责任链。

只有当一份委托能够跨越组织边界安全流动，Agent 之间的连接才真正开始接近一张 Web。而 Agent 之间的转账，才开始接近一种 Economy。

  

  

**Reference**

### 峰会原始材料

- **Agentic AI Summit 2026 — Official Program and Recordings** — https://rdi.berkeley.edu/events/agentic-ai-summit-2026
    
- **The Agentic Web and the Bazaar Era of AI — Ramesh Raskar（Saturday Compass Stage, Afternoon）** — https://www.youtube.com/live/AO0RXP-fVZQ?feature=share
    
- **From Multi-Agent Patterns to Reliable Orchestration — Daniel Homola（Sunday Compass Stage, Afternoon）** — https://www.youtube.com/live/1UrriPJRSPU?feature=share
    
- **Why Your AI Agent Needs a Wallet: Agentic Commerce on Arc with USDC and Nanopayments — Circle（Saturday Compass Stage, Morning）** — https://www.youtube.com/live/IBpR4uYftLY?feature=share
    

### 其他

- **Self-Revising Discovery Systems for Science: A Categorical Framework for Agentic Artificial Intelligence** — https://arxiv.org/abs/2606.01444
    
- **Autonomous Agents Coordinating Distributed Discovery Through Emergent Artifact Exchange** — https://arxiv.org/abs/2603.14312
    
- **The Virtual Lab of AI Agents Designs New SARS-CoV-2 Nanobodies** — https://www.nature.com/articles/s41586-025-09442-9
    
- **Do More Agents Help? Controlled and Protocol-Aligned Evaluation of LLM Agent Workflows** — https://arxiv.org/abs/2606.05670
    
- **IAM Principals — Agent Identities, Google Cloud Documentation** — https://docs.cloud.google.com/iam/docs/principals-overview?hl=en
    
- **Scaling Trust — Advanced Research and Invention Agency** — https://aria.org.uk/opportunity-spaces/trust-everything-everywhere/scaling-trust
    
- **Beyond DNS: Unlocking the Internet of AI Agents via the NANDA Index and Verified AgentFacts** — https://arxiv.org/abs/2507.14263
    
- **Model Context Protocol Specification** — https://modelcontextprotocol.io/specification/latest
    
- **Agent2Agent Protocol Specification** — https://a2a-protocol.org/latest/specification/
    
- **What Is x402? — Circle Nanopayments Documentation** — https://developers.circle.com/gateway/nanopayments/concepts/x402