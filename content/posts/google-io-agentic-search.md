# Google IO 2026｜从 SEO、GEO 到 Agentic Search：Builders 该优化什么？

前几天看 Google I/O 里关于 Google Search 的更新时，我想到去年写的 SEO/GEO技术和产品方面的思考，以及前段时间写的“面向 Agent 设计”。Google Search 本次的变化，正好能和之前的思考相互印证。这篇文章想讨论的，就是当 Search 开始从信息入口走向任务入口，Builder 应该如何重新理解产品、数据和能力的暴露方式。

去年九月份，我写过一篇关于 GEO 和 SEO 的文章[[SEO与GEO: 热潮背后的冷思考](https://mp.weixin.qq.com/s?__biz=MzE5MTU5MjcwNw==&mid=2247483753&idx=1&sn=9ea1d29b4ef2fc81cad5c83f3ca2bbac&scene=21#wechat_redirect)] ，不少人认为传统 SEO 很快会被GEO取代。

这个判断我认为过于激进。GEO 值得关注，但从技术实现和用户角度，搜索系统背后仍有召回、排序、成本、延迟和用户心智等现实约束。SEO 解决内容能否进入候选池的问题，GEO 更关注内容能否被生成式搜索理解、引用和呈现。二者并非简单替代关系，而是对应搜索链路中的不同阶段。

Google Search Central 最近也给出了类似的保守口径：面向 AI Overviews 和 AI Mode 的优化，本质上仍然属于面向 Search experience 的优化。也就是说，从 Google 的视角看，生成式搜索并没有让基础 SEO 失效，只是让内容质量、结构清晰度、可验证性和用户价值变得更重要。

前段时间我写了一篇“面向 Agent 设计”的文章[[面向Agent设计&开发？Agent 时代，产品不再只服务人，也要服务新的行动者](https://mp.weixin.qq.com/s?__biz=MzE5MTU5MjcwNw==&mid=2247484110&idx=1&sn=2e67fe3f8527fd2865dbdaca8c2e04f6&scene=21#wechat_redirect)] 出发点是一个小观察：我越来越少打开专门的产品界面，而是让几个 agents 在后台持续运行。newsletter 订阅、股票监控、个人 CRM，结果自动同步到 Obsidian。产品界面并未消失，但职责已经从“操作入口”转变为“验证入口”。

那篇文章关注的核心问题是：如果产品需要同时服务人和 agent，能力就不能只封装在 GUI 中，必须能被 agent 理解、调用、反馈状态，同时保留人的验证和接管路径。

前两天的 Google I/O 大会，Search 的变化恰好从搜索端验证了这一判断。

不仅产品侧需要面向 agent 重组能力，Search Engine 自身也在向更 agentic 的形态演进。Google 官方已经开始使用 Search agents 这样的说法。当然，这也不意味着 Google Search 已经可以普遍调用所有产品能力，只是说 Search 正在把一部分高意图场景，从“查找信息”推进到“组织任务”和“连接可执行路径”。

01

**不只是 SEO 到 GEO**

沿用之前的框架，SEO 解决 discoverability，也就是网页能否进入候选池；GEO 往前一步，关注 citability，也就是内容能否被生成式搜索理解、引用和呈现。

但今年 Google I/O 之后，Search 的 agentic 演进又把问题往前推了一步。Search 不再只返回链接或整合答案，而是在部分场景中开始承接任务。

Google 在 Search 更新中提到，用户可以在 Search 中使用 agents，只需要提出问题。首先出现的是 information agents，也就是可以根据用户设定的目标和条件，在后台持续跟踪信息，并在出现变化时提醒用户的 agent。

这已经不是传统意义上的一次性搜索。

比如，用户可以让 Search 持续关注某类公寓、某个商品补货、某场活动票务，或者某个本地服务是否满足条件。系统需要理解目标、约束、可用数据源、实时变化和通知时机。

再比如，在本地服务、餐厅、活动、购物等场景中，Search 也越来越需要综合 Maps、商家资料、营业时间、评价、价格、库存、可用性等信息，把结果组织成更接近任务决策的界面。

这意味着，Builder 需要关心的不只是“能否被发现”和“能否被引用”，还包括产品、数据和服务能否进入 Agent 的任务执行路径。

这里的 discoverability、citability、callability 并不是 Google 官方分类，而是从 Builder 视角抽象出的三层优化目标：

- 让人发现
    
- 让模型引用
    
- 让 Agent 理解并调用能力
    

如果 Search Agent 需要主动获取产品信息、组织任务并接收返回，产品就需要将信息、数据和能力以更结构化、更稳定的方式暴露出来。否则，即便 Search Agent 有意愿将某个产品纳入任务路径，也只能停留在“读取”或“引用”层面，难以真正连接到可执行能力。

因此，我不倾向将这次变化简单理解为“搜索框变聪明了”。更准确的描述是：Search 开始承接任务。

02

**四层变化**

Agentic Search 的演进，可以从四个层面理解：输入语义、执行模式、供给形态、交互界面。

输入层：从 Query 到 Task

传统搜索处理的核心对象是 query，也就是单次信息请求。系统理解意图，返回结果集。

但越来越多的输入正在接近 task specification。用户不只是在问“想知道什么”，而是在描述“想达成什么”。

差异在于结构复杂度：

- Query 对应短时信息需求
    
- Task 包含目标、约束、偏好、上下文、输出形式和生命周期
    

一旦 Search 开始接收这类输入，它的职责就从“理解关键词”转向“理解任务意图”。搜索框不仅是 query interface，也在成为 task interface。

  

执行层：从单次响应到持续执行

输入语义的变化，会牵引运行模式的变化。

传统 Search 的基本单位是单次查询：

```
query -> retrieve -> rank -> present
```

AI Search 增加了整合层：

```
query -> retrieve -> synthesize -> answer
```

Agentic Search 的形态则不同：

```
task -> plan -> monitor -> retrieve repeatedly -> synthesize -> notify -> act
```

关键差异在于：系统从被动响应，转向主动规划和持续监控。

它不再只在用户发起查询时工作，而是围绕 task 持续观察外部状态变化，在适当时机推进任务，或者请求用户确认。

这也意味着产品形态的变化。当任务委托给 agent，产品更多会以“可被读取、调用、写入的能力集合”形式存在，而不只是固定界面。

  

供给层：从 Document 到 Tool Surface

如果 Search Agent 需要与页面交互，而不是仅读取页面，网页就必须回答一个新问题：这里能做什么？

历史演进可以这样理解：

- SEO 时代：优化目标是 discoverability，能否被正确索引
    
- GEO 时代：扩展到 citability，能否被模型理解、引用和呈现
    
- Agentic 时代：开始增加 callability，能否被明确调用
    

页面和产品需要向 Agent 暴露的信息包括：

- 可用的动作集合
    
- 输入输出契约
    
- 当前状态
    
- 调用边界和确认机制
    
- 对外部状态的变更预期
    
- 失败时的反馈方式
    

WebMCP 这类实验性协议的价值正在于此。它尝试为网页提供一种结构化表达自身能力边界的机制，让 agent 不必完全依赖对 DOM、按钮和截图的猜测。

不过这部分还处于早期。WebMCP 目前更接近 proposed standard 和 early preview，而不是已经全面落地的网页基础设施。所以在今天讨论它，更适合把它看成方向信号：未来的网页可能不仅要让人看懂，也要让 agent 知道哪些动作可以安全、稳定地执行。

  

交互层：从结果页到任务界面

还有一个容易被低估的变化：Search 自身正在开始拥有“产品层”能力。

传统结果页是稳定的展示模板。但如果 Search 承接任务，就无法止于列结果。用户委托的是目标完成，而不只是信息检索。

Google I/O 之后的 Search 更新里，已经可以看到这个方向：Search 会根据任务生成对比表格、图表、dashboard、tracker、mini app 等临时 UI。这些界面不再只是展示搜索结果，而是在帮助用户观察任务状态、比较选项和推进决策。

这意味着 retrieval、generation、state management、interaction design 被重新耦合。Search 从流量分发入口，向任务状态的观察窗口和协调窗口演进。

当然，这里还有很多未决问题。用户何时会信任 Search 完成交易？购物、订票、预约、支付等场景中，哪些动作必须由人确认？商家和平台之间如何分配责任？这些都涉及技术、协议、商业关系和用户信任的双重边界。

但系统角色的迁移方向已经比较明确：Search 正在从“帮你找信息”，变成“帮你推进任务”。

03

**对 Builders 的启示：优化 Agent 可服务性**

如果 Search 正在从信息入口变成任务入口，那么 Builder 需要关注的也不只是“如何被搜索到”，还有产品能否被 Agent 稳定理解、可靠调用，并让人可以验证和接管。

**第一，信息要可理解、可引用、可验证。**  
内容仍然是基础。关键不是写得“像给模型看”，而是信息边界清楚、表达稳定、来源可追溯，减少 Agent 在理解时的猜测空间。

**第二，数据要可结构化消费。**  
价格、库存、时间、地点、规格、权限、限制条件等信息，过去可能只是页面细节；但在 Agent 执行任务时，它们会变成判断、比较和持续跟踪的依据。

**第三，能力要可调用。**  
重点不只是有没有 API，而是动作边界是否明确，输入输出是否稳定，失败时是否有清晰反馈，调用前后状态是否可观察。

**第四，界面要支持验证和接管。**  
Agent 成为新的行动者，不意味着人退出产品。相反，人的角色会更多转向验证者和判断者：看 Agent 做了什么、依据是什么、是否需要介入，以及必要时从哪里接管。

所以，GEO 之后真正值得优化的，不只是“如何让模型引用我”，而是“如何让 Search Agent 理解我、调用我，并让人能够验证和接管”。

04

**总结**

去年讨论 GEO 和 SEO 时，核心关注是内容如何进入搜索系统，以及 AI 能否引用到内容。

后来讨论面向 Agent 的产品设计时，核心关注是当产品有了新类型的“读者”和“行动者”，界面职责如何重新分配。

现在，Google I/O 之后的 Search 更新把这两个问题推到了一起。

从产品侧看，产品需要能被 agent 理解、调用、验证和接管。

从搜索侧看，Google Search 正在向更 agentic 的形态演进。它开始围绕任务获取信息、组织状态、持续跟踪变化，并在部分场景中连接购物、预约、本地服务和商家交互等可执行路径。

未来关键问题可能不仅只是“能否被看见”或“能否被 AI 引用”，还有内容、数据和服务能否被Agentic Search工具稳定理解、可靠连接，并在产品侧让人在必要时能够验证和接管。

  

Reference

- Google Search’s I/O 2026 updates: AI agents and more  
    (https://blog.google/products-and-platforms/products/search/search-io-2026/)
    
- Optimizing your website for generative AI features on Google Search  
    (https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
    
- AI features and your website  
    (https://developers.google.com/search/docs/appearance/ai-features)
    
- WebMCP  
    (https://developer.chrome.com/docs/ai/webmcp)
    
- New tech and tools for retailers to succeed in an agentic shopping era  
    (https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms/)