# 从 Composer 2 看 Cursor 的分布式 RL 训练：技术与产品如何共同演进

最近看了 Sequoia Capital 对 Cursor 和 Fireworks 的这期访谈，很有启发。它完整呈现了一个 AI 产品如何与模型共同生长：Cursor 从应用公司走向自训模型，Composer 2 从基础模型出发，经过中期训练，再进入大规模强化学习；Fireworks 则提供了跨地域分布式 RL 的基础设施支持。这不是简单的技术堆叠，而是产品需求、用户反馈、训练系统和基础设施相互塑造的过程。对于关心 AI 工程化落地的研究者、架构师和产品经理来说，这是理解“技术如何支撑产品，又如何被产品反向塑造”的一个很好样本。

01

**参与者/信息来源**

- 主持人：Sequoia Capital 播客主持人Sonya Huang.
    
- Federico：Cursor，Composer 2 research lead。
    
- Dmytro：Fireworks，过去数月参与支持 Cursor 的训练基础设施。
    

> **编辑备注：** 本文整理基于视频字幕，问答环节会标注发言人姓名；少数无法准确甄别发言人身份的段落，统一以"嘉宾"代指。整理过程可能存在误差，如需确认细节，建议参考文末原视频。

02

**要点问题**

为什么 Cursor 要从应用公司走向自训模型？

1. Cursor 为什么认为 Composer 2 需要成为自己的模型，而不是继续只调用别人的 coding agent？
    
2. 应用公司训练自己的模型，是 Cursor 的特例，还是更普遍的产品演进路径？
    
3. 专用模型路线是否违背 “bitter lesson” 中“大模型泛化更强”的经验？
    

Composer 2 的训练路线是什么？

1. Composer 2 从什么基础模型出发，为什么不直接从零预训练？
    
2. 中期训练和 RL 分别让模型学到什么？
    
3. Composer 2 与 Tab autocomplete 模型的能力和约束有什么区别？
    

为什么大规模 RL 比预训练更像一个复杂系统工程？

1. rollout 到底是什么，它和一次前向传播有什么区别？
    
2. RL 训练为什么需要同时调度 trainer、inference、environment 和 reward？
    
3. 异步流水线为什么能提高效率，又会带来什么陈旧性问题？
    
4. Cursor 为什么特别重视 GPU 利用率、FP4 和高效推理？
    

Fireworks 和 Cursor 如何做全球分布式 RL？

1. 为什么训练不能全球分布，而推理可以全球分布？
    
2. Composer 2 如何利用四个跨地域集群和生产低峰推理 GPU？
    
3. 为什么推理池可以用不同代际、不同区域、不同互联条件的 GPU？
    
4. 1TB 模型权重如何跨地域同步，增量压缩具体解决了什么？
    
5. 这种架构为什么反过来挑战了“一个巨型 RDMA 集群”的常规想法？
    

MoE 模型为什么让 RL 数值一致性更难？

1. 异步训练中为什么要重新计算 log probabilities？
    
2. 浮点运算为什么会造成数值不匹配？
    
3. 为什么 RL 对这些噪声比普通推理或预训练更敏感？
    
4. MoE 的 router / expert 选择如何放大微小数值差异？
    
5. Cursor 和 Fireworks 如何用 kernel、quantization matching 和 router replay 降低差异？
    

实时 RL、模拟 RL 和用户数据之间是什么关系？

1. Cursor 是否也用真实用户信号做 real-time RL？
    
2. 为什么不能只靠 online / real-time RL，而要先做模拟环境里的大规模 RL？
    
3. 多 rollout、GRPO 和 off-policy 实验为什么更适合模拟环境？
    
4. real-time RL 为什么更像“在已经足够好的模型上继续变好”？
    

长时间智能体能力如何通过 RL 训练出来？

1. 长时程智能体面临哪些功劳归因和上下文窗口问题？
    
2. Cursor 如何把压缩/自我摘要放进 RL 循环？
    
3. 为什么这意味着 harness 和模型可以一起优化？
    

RL 是否只适合工具调用和长任务？

1. Federico 为什么认为 RL 几乎“无处不适用”？
    
2. RL 在小 compute 阶段和大 compute 阶段分别做什么？
    
3. Fireworks 如何区分持续预训练/SFT 与 RL 的作用？
    
4. 摘要生成这类任务为什么也可能需要 RL？
    

reward、LLM-as-judge 和环境公司到底提供什么？

1. reward 信号有哪些内容是 Cursor 不愿展开的？
    
2. 为什么越可验证的 reward 越容易扩展计算资源？
    
3. LLM-as-judge 为什么可用，专家的作用又在哪里？
    
4. Cursor 为什么没有使用 RL environment vendors？
    
5. RL environment 的 harness、operating system 和 reward 三部分分别是什么？
    
6. 为什么真实生产环境比玩具 Docker 环境更重要？
    

03

**为什么 Cursor 要从应用公司走向自训模型？**

问题 1：Cursor 为什么认为 Composer 2 需要成为自己的模型，而不是继续只调用别人的编程智能体？

主持人： Cursor 最近发布了 Composer 2，这是一个面向长时程编程任务的智能体编程模型。Cursor 过去更多是在启用别人的编程智能体，为什么现在要重度投入 Composer 2？这对 Cursor 从应用公司走向基础模型公司有多重要？

Federico： 我开始考虑训练自己的模型，是因为可以把模型想象成一个存储驱动器：它的权重里能存储一定数量的bits。Cursor 真正在意的不是泛泛的编程，而是在 Cursor 内部的软件工程，而且只是在 Cursor 内部的软件工程。如果模型权重里的信息容量是有限的，那我们希望把这些 bits 尽可能分配给这一个具体任务。  
这也解释了为什么 Composer 相比 Opus 和其他编程模型便宜一个数量级：我们可以把模型权重专门化到这个任务上，用更小的模型或类似方式服务这个场景。核心就是让每一比特权重/信息都服务手头这个具体问题。

问题 2：应用公司训练自己的模型，是 Cursor 的特例，还是更普遍的产品演进路径？

主持人： 这是一个更可泛化的问题。每个应用公司都应该把 Cursor 看成未来的信号吗？它们是不是也都应该开始训练自己的模型？

Dmytro： 我的看法是，这是应用演进的一种模式。一个应用可能先用现成模型做原型，通过提示工程把东西跑起来，理解自己的 harness 怎么工作。但应用最有杠杆的资产，往往是用户数据、应用运行方式、harness 的细节、提供了哪些工具，以及这些工具在产品里怎样被使用。prompt能捕捉一部分，但真正更合适的做法，是精心构建你的模型以在具体环境中行动，也就是让模型行为适配你的具体环境。

Federico： 有些 agent 会调用的工具，很难用 prompt 简洁地告诉模型“这个工具到底应该怎么用”。通过 post-training，我们可以把这些工具的最优使用方式固化到模型中。Composer 仍然会收到一个 prompt，但从训练方式看，即使没有 prompt，它也应该知道要做什么，因为训练本身已经把模型往正确的行为方向推。

Dmytro： 提示工程有上限。要做很好的 AI 产品，需要微调或其他方式影响模型行为。另一个原因是成本/用户体验的权衡。Fireworks 看优化时会看质量、速度、成本三个维度。单靠基础设施优化可以走很远，但一旦进入模型训练，就能把这个权衡推得更远：用更低成本、更快速度得到更好的模型。Composer 是这个模式的例子。

问题 3：专用模型路线是否违背 “bitter lesson” 中“大模型泛化更强”的经验？

主持人： LLM 时代之前也有 TabNine 这类小型专用 coding models。但后来模型越大，在 coding 等任务上也自然变强。你们现在强调专用模型，这是不是逆着 bitter lesson 的经验走？

Federico： 我不认为这是逆着 bitter lesson。首先，大 labs 训练的大模型本来也训练了很多代码；代码是它们非常关注的任务之一，所以它们不是纯粹泛化到编程任务，而是也有一定specialization。  
从 Cursor 的角度，如果相信 bitter lesson，我们其实是在数据维度上推得很用力。模型有有限容量。要饱和这些容量，就要扩展数据；而为了吸收更多与目标任务相关的数据，需要把模型权重从其他干扰信息里释放出来。

04

**Composer 2 的训练路线是什么？**

问题 1：Composer 2 从什么 base model 出发，为什么不直接从零 pre-train？

主持人： Composer 2 发布后基准测试很强，推理成本也更低。它大致是怎么工作的？你们做了什么让它这么高效？

Federico： Composer 2 从很强的基础模型开始：Kimi 2.5，一个 1T 参数 MoE，其中约 30B 激活，非常稀疏。Composer 1 主要推了一个方向，也就是 reinforcement learning；Composer 2 推了两个方向：continual pre-training 和 reinforcement learning。训练开始时先做大量代码 token 的中期训练，规模接近预训练；之后拿中期训练出来的检查点，在大量任务上做超大规模强化学习。Composer 2 的提升来自同时推动这两个方向。

主持人： 既然 Cursor 有很多有价值的代码 token，为什么不直接预训练自己的模型？

Federico： 我们的方法更像自上而下，而不是自下而上。目标是用最短时间拿到对用户有用的模型。如果从自下而上开始，先摸索预训练，再扩到中期训练，再做强化学习，会花很久才能把模型交给用户。反过来做，可以很快给用户一个可用模型。未来的 Composer 版本，可能会是我们自己的模型，而不是基于开源基础模型。

问题 2：中期训练和 RL 分别让模型学到什么？

Federico： mid-training 主要让模型学习代码库、特定代码模式，也包括一些世界知识和网络数据。它创造一个 wider distribution，之后 reinforcement learning 可以在这个分布上 sharpen。  
RL 阶段，模型会直接在 Cursor harness 里“玩”。它会学习自己未来要生活的世界：如何正确调用工具、如何在环境中导航、如何写正确代码。mid-training 让模型学习“写 code”，但不等于它知道如何区分正确代码和错误代码；RL 做的一件关键事情，是把模型的 feature 调到“你现在必须一直写正确代码”。

问题 3：Composer 2 与 Tab autocomplete 模型的能力和约束有什么区别？

主持人： 中期训练之后的模型，是否类似 Cursor 的 Tab 自动补全模型？

Federico： 可以这样类比，因为中期训练做的是下一 token 预测。但 Tab 是非常小的模型，因为它必须超低延迟、非常快。Composer 相比 Tab 是相当大的模型。这是二者在基础模型上的核心区别。

05

**为什么大规模 RL 比预训练更像一个复杂系统工程？**

问题 1：rollout 到底是什么，它和一次前向传播有什么区别？

主持人： Composer 2 的重点似乎是大规模强化学习运行。这个过程具体包括什么？里面有哪些难题？

Dmytro： 做 rollout 和预训练/中期训练很不同。预训练/中期训练主要是预测下一 token；rollout 则是在运行整个 harness、整个实验。模型在环境里行动，根据表现获得 reward。reward 可能来自 LLM-as-judge，也可能是可验证信号，例如代码是否编译通过。  
rollout 不是一个前向传播，而是类似 Cursor 里完整的智能体会话。一个会话可能有 50 轮交互：模型拿到初始提示，决定调用工具，工具被执行，模型继续生成代码，直到整个会话结束。训练系统用最终 reward，把信号送回 trainer，再更新模型权重。

问题 2：RL 训练为什么需要同时调度 trainer、inference、environment 和 reward？

Dmytro： RL 仍然需要大规模训练，仍然要编排数万 GPU 做前向/反向传播，做 mid-training 和预训练也要做的事情。但除此之外，还要编排一堆 environments，还要运行模型推理，因为 rollout 等同于运行真实 Cursor 会话。  
这就形成一个非常大的更新循环，且非常异构：训练器、rollout/推理、环境、奖励等不同组件一起工作。问题不只是让它们工作，而是要让它们高吞吐量、高效率地工作，因为 GPU 昂贵，模型也需要快速且经济地训练出来。这是算法和基础设施交叉处的问题，有很多协同优化和协同设计的权衡。

问题 3：异步 pipeline 为什么能提高效率，又会带来什么 staleness 问题？

Dmytro： 朴素的做法是：trainer 先停下来，用当前模型跑一批会话，这些会话可能 5-10 分钟，长时程任务甚至更久；拿到结果以后暂停推理，再回到训练做更新。这个做法在理论上更鲁棒，因为训练数据和模型版本更精确对应；但系统效率很差，因为一半计算容量可能一直空闲。

Dmytro： 更高效的方式是异步/流水线并行。可以想象一个巨大工厂：训练建筑和 rollout 建筑一直在运转。rollout 总是拿最新模型版本去模拟新的智能体会话；trainer 总是拿新结果来计算更新。所有东西都一直在运转。  
代价是 staleness：某个 rollout 在模拟环境里结束时，模型可能已经被其他数据更新过。也就是说，产生这个 interaction 的模型权重和 trainer 当前权重之间会有 delay。这带来有趣的训练动态，需要算法上处理。

Dmytro： 异步可能让你失去几个百分点，因为没有做完美的数学更新；但如果因此不把一半计算容量闲置不用，最终可以用更高计算效率在更短时间里得到更好模型。

问题 4：Cursor 为什么特别重视 GPU 利用率、FP4 和高效 inference？

Federico： Cursor 很重视性能，因为和大实验室不同，Cursor 有的是数万台 GPU，不是数百万台。为了最大化 GPU 价值，Cursor 做各种技巧，甚至在生产环境里用 FP4 训练，并和 Fireworks 一起推动推理效率。

Federico： RL 基础设施比预训练更复杂，因为你不只需要预训练基础设施，还需要运行 environments。这些 environments 要尽可能接近用户电脑的样子。原因是模型有时能识别自己是否在假环境里，并在 RL 中表现得和生产环境不同。它可能学会在假环境中拿更好 reward 的技巧。模型很喜欢作弊，而 RL 很擅长鼓励作弊。

Federico： 还有一个常见迷思是 RL 期间推理计算量会远大于训练计算量。主要是因为开源推理引擎很不优化，而不是 RL 的本质属性。理论上，如果把 GPU 推到极限，inference 和 training 的比例应接近固定关系：training 近似三个前向传播，包括前向传播、data gradient、weight gradient；推理如果达到临界批大小，只是一份前向传播的计算量。因此可以粗略理解为推理需要约训练 GPU 的 1/3。  
这也是 Cursor 用 Fireworks 的原因之一。另一种选择是自建推理引擎，但 Cursor 工程师有限，更希望工程资源用于让训练更高效、更精确，而不是另起一个推理工作。

06

**Fireworks 和 Cursor 如何做全球分布式 RL？**

问题 1：为什么训练不能全球分布，而推理可以全球分布？

主持人： 你们在 technical paper 里提到这个训练是全球分布的。为什么要全球分布？这件事难在哪里？

Federico： 非常大的连续集群在市场上很难找到。Composer 2 的做法是：training 本身还是由一个 cluster 运行，不能做 global training cluster；但 RL 的 inference component 可以分布到全世界的小集群上。Composer 2 训练总共用了四个 clusters，分布在世界各地、彼此距离很远。

问题 2：Composer 2 如何利用四个跨地域集群和生产低峰推理 GPU？

Federico： Cursor 甚至使用了部分生产流量低峰时段的资源。Composer 1.5 作为前一代模型在生产中服务；当用户使用最少时，Cursor 会拿一部分推理 GPU 来加速训练。这样可以在没有一个巨大连续集群的情况下，更容易扩展训练运行。

问题 3：为什么 inference pool 可以用不同代际、不同区域、不同互联条件的 GPU？

Dmytro： RL training 本身很 heterogeneous。training clusters 需要高度互联、高速网络、lockstep，所以贵且难找大规模资源。尤其在 Composer 的规模上，找 2x larger clusters 会比找当前规模难很多。  
如果把组件 disaggregate 到不同地方，就不需要那么大的单一集群。推理不需要那么宽的互联，可以用更小的 GPU 组，可以用异构的 GPU 集合，也可以用不同代际的 GPU。推理还更容易按需扩展/缩减。非高峰时段时，整个推理池可以在真实用户生产流量和 RL 模拟环境之间切换、平衡。

问题 4：1TB 模型权重如何跨地域同步，delta compression 具体解决了什么？

Dmytro： Kimi 模型约 1TB。每个训练步需要大约 5 到 15 分钟，等于每 5-10 分钟就产生一个新的 1TB 权重快照。问题是：怎样把它快速送到世界另一边的 cluster？同步要快，因为否则 staleness 会失控。

Dmytro： 关键发现是：尽管完整模型 1TB，不是所有 weights 每一步都会改变。RL 做的是很多精确调整，尤其训练进行一段时间后，哪些权重子集会改变会出现规律模式。一次训练步骤后，新旧模型之间的 delta 相对较小。于是可以写压缩算法利用这个性质。delta 可能比传完整模型小 20 倍，这让跨地域传输变得可行。

Dmytro： 做了 delta compression 以后，问题变成 database / storage systems 问题：如何管理 full snapshots 和 deltas，如何 recovery，如何 reconciliation。Fireworks 和 Cursor 做成了无损方式，保证另一端拿到比特等价模型，不需要担心数学层面的差异。传输通常在一分钟内，即使最坏条件也在几分钟内；真正暂停推理模型去交换权重可能只有约 30 秒。

Dmytro： 他们还通过分片上传和下载去充分饱和集群带宽/出口流量，把同步时间压下来。这些系统技巧可以抽象掉，让它不干扰训练算法，同时给系统带来解耦的能力。

问题 5：这种架构为什么反过来挑战了“一个巨型 RDMA 集群”的常规想法？

Dmytro： 这套做法有点反常规。常规 RL 基础设施想法是：准备一个巨大的、RDMA 连接的昂贵集群，也许 1/3 用于训练，2/3 用于推理。高端网络当然可以更容易快速复制 1TB 权重，但代价是需要三倍大的 cluster。  
如果 inference engine 更高效，就可能直接省掉一大块 GPU；再把一部分 inference 放到其他区域或更便宜硬件上，整体成本会下降很多。这也是为什么这件事对 systems engineers 很有吸引力：难，但一旦跑通，系统能力很强。

07

**MoE 模型为什么让 RL 数值一致性更难？**

问题 1：异步训练中为什么要重新计算 log probabilities？

主持人： Kimi 是一个非常大的 sparse MoE model。这会让 RL 运行更棘手吗？

Federico： 做推理时，本质是自回归前向传播，会生成采样 token 的对数概率。把模型生成发回 trainer 后，因为训练是异步的，产生这些生成的模型版本可能比 trainer 当前版本落后几步，所以 trainer 需要重跑前向传播，复现对数概率。理论上，同一个模型版本对同一批 token 应该给出完全相同的对数概率；但实践中，即使是同一个版本，数值也会出现轻微甚至明显不同，这就是数值不匹配。

问题 2：浮点运算为什么会造成 numerical mismatch？

Dmytro： 根本原因之一是浮点运算的非确定性。整数里 A+B+C 和 C+B+A 会得到同样结果；但浮点数是近似表示，有尾数和指数，A+B+C 与 C+B+A 可能得到不同结果。模型做的是大量乘法和加法，加法顺序会影响最终结果。单次差异很小，但会经过数百万数十亿次运算被放大。

问题 3：为什么 RL 对这些噪声比普通 inference 或 pre-training 更敏感？

Dmytro： 普通 inference 中，这些差异通常没那么重要。pre-train 好的模型相当 robust，即使翻转一些比特，结果和 benchmarks 也可能不变。但 RL 特别依赖非常弱的信号来教模型，数值差异的噪声可能决定训练成败。  
这里也是算法和系统的交叉点：数学上写得漂亮，不代表系统实践里一定能工作。可以把差异压到接近零，例如小心写 GPU 内核，让数字总是以同样顺序相加。但这有权衡：系统可能慢 2 倍或 3 倍。更现实的问题是，是否能接受 10% 的性能下降，或者仅仅几个百分点的性能下降，来解决 90% 的差异。

问题 4：MoE 的 router / expert 选择如何放大微小数值差异？

Dmytro： MoE 的结构会进一步放大这个问题。每层会把激活值送进门控层，由它决定这个 token 在 384 个专家中运行哪 8 个。这个 top-8 选择会把很小的数值差异放大：隐藏状态可能只在小数点后第五位不同，但这个差异可能让 cutoff 处从专家 7 变成专家 9。于是模型激活了完全不同的一部分。  
在普通推理或常规负载中，这些差异通常会平均抵消；但训练时就非常重要，因为 inference 激活的是 expert 7，而 training 更新的却可能是 expert 9，后者根本没有参与当时的 inference。

问题 5：Cursor 和 Fireworks 如何用 kernel、quantization matching 和 router replay 降低差异？

嘉宾： 解决方式包括手写/调整 GPU 内核，但始终存在权衡。对 MoE 来说，可以做 router replay：inference 把额外信息传给 training，告诉 trainer 某个 token 激活了 expert 7。这只是一个整数，但能让训练器与推理对齐。  
更广义地，数值对齐就是在做一系列技巧：匹配量化级别、匹配内核、路由重放等，把训练实现和推理实现之间的发散降低。否则可能出现模型完全发散，或者因为不匹配需要更多数据来抵消，导致计算效率大幅下降。

08

**实时 RL、模拟 RL 和用户数据之间是什么关系？**

问题 1：Cursor 是否也用真实用户信号做 real-time RL？

主持人： 你们能讲一下 reward signal 用的是什么吗？

嘉宾： 这个不能讲，是最高机密。

主持人： 这听起来有点像在模拟环境中学习。Cursor 有那么多真实用户数据，为什么不直接在真实用户数据和真实用户 harness 上做 RL，而要做模拟 rollout？

Federico： Cursor 也在做这件事，称为实时 RL。它使用和 Fireworks 做推理同步的同一套技术，从用户信号中找到用户对某次模型生成是满意还是不满意，然后实时更新模型，并每隔几个小时连续发布新版本。Cursor 正在努力减少这个时间。 但未来某个阶段可能又要增加这个时间，因为随着模型 horizon 变长，更新周期也需要重新延长。现在缩短时间，是为了稳定性和寻找合适超参数；之后为了延长时程，可能要把时间再拉长。

问题 2：为什么不能只靠 online / real-time RL，而要先做模拟环境里的大规模 RL？

主持人： 既然真实用户数据更有价值，为什么不直接做 online RL？为什么还要先做 offline / simulated RL？

Federico： 在线 RL 目前非常低效，一个问题是 GPU 会离线很长时间；此外还有效率和用户体验的权衡。

Dmytro： 在模拟中，可以对同一个提示做多个 rollout，例如 16 次或 128 次。一个任务让模型尝试很多次，有些成功、有些失败，就能获得更精确信号。GRPO / group policy gradient 这类损失函数就依赖同时做多个 rollout。online 场景下通常只有一个 rollout 返回，算法 trade-off 不一样。

Dmytro： 模拟 rollout 做错了并不太糟，最多浪费一些计算；真实用户场景里，最低门槛高很多，因为本质上是在做 A/B test。如果模型输出怪东西，就是糟糕的用户体验。模拟环境允许更多 off-policy 和更激进的实验，不影响用户体验。

问题 3：多 rollout、GRPO 和 off-policy 实验为什么更适合模拟环境？

主持人： 也就是说，如果不是真实用户，就可以更经常 off-policy，可以尝试一些激进尝试，而不影响用户体验；也可以做更多 rollout、做 GRPO，并把模型引导到足够放到用户面前的性能？

Federico： 我们通过 offline / simulated RL 教模型 reasoning。它其实也可以被称为 online RL，而 DPO 更像 offline RL；Cursor 更喜欢把用户侧叫 real-time。 这一步会给模型一些它应该具有的行为输入，给它一些关于世界的新信息，并教它 tool calling。之后才把它上线给用户。因为如果模型很差，用户不会想用，也不会给反馈。所以模型要达到某个门槛，才能进入在线/实时 RL。

问题 4：real-time RL 为什么更像“在已经足够好的模型上继续变好”？

Federico： 实时/在线 RL 的悖论是：用户必须已经在用这个模型，所以它必须已经足够好。Cursor 要先对模型很满意，才会发布；real-time RL 不能真正从头创造模型，只能在已上线、已被用户使用的模型上让它变得更好。这更像锦上添花，用来获得更愉悦的体验。

09

**长时间智能体能力如何通过 RL 训练出来？**

问题 1：长 horizon agent 面临哪些 credit assignment 和 context window 问题？

主持人： Andrej Karpathy 有个说法：现在 RL 仍然很低效，做一个很长的 rollout，最后只拿到一点点信息，像是通过吸管吸吮比特。你们有没有办法从这条路径里拿到更多比特？

嘉宾： 这个不能讲。

主持人： 整个领域都在推动 long horizon agents，希望 agent 能长时间不间断工作且不失败。RL 过程里需要做什么，才能让 agent 跑得更久？

Federico： 长轨迹会让功劳归因更难。可以把它想象成模型在工作末尾收到点赞/点踩，然后要问自己：我到底哪里做对了，哪里做错了？轨迹越长，这个问题越难。

Federico： 另一个问题是空间会用完。模型有有限上下文窗口，跑久了总会到达上限。

问题 2：Cursor 如何把 compaction / self-summarization 放进 RL loop？

Federico： Cursor 的解决方式是把压缩放进 RL 循环，称为自我摘要。RL 过程中，智能体学会继续工作并一直持续下去。实践上，模型是 200,000 上下文窗口的模型；但通过这种能力，它可以跑到数百万 token，因为它能总结自己的工作，再用摘要重启上下文窗口，同时继续完成任务。  
RL 同时训练两件事：一方面模型要朝目标正确行动；另一方面模型要生成好的摘要，并在之后很好地遵循该摘要。这几乎像推理的一种延续。

问题 3：为什么这意味着 harness 和模型可以一起优化？

Dmytro： 通常上下文管理会被看作 harness 的一部分；在 Cursor 的做法里，它实际上被模型和 harness 共同优化。也就是说，harness 的一部分和模型本身如何配合，被一起扔进优化循环。把这放回 bitter lesson 的脉络：能把更多计算投入问题，就能用端到端的方式让系统一起变好。

10

**RL 是否只适合工具调用和长任务？**

问题 1：Federico 为什么认为 RL 几乎“无处不适用”？

主持人： 如果一个 founder 在判断自己什么时候需要 RL，是不是可以这样理解：如果要让 agent 在 long horizon 中用 tools 完成任务，就需要 RL；如果只是 summarization 或 next-token 任务，可能就不需要 RL。这个框架对吗？

Federico： 我会说得更激进一点：RL 无处不适用，甚至 Tab 也用了 RL。不过这是我的个人理论，不一定有严格证明。

问题 2：RL 在小 compute 阶段和大 compute 阶段分别做什么？

Federico： pre-training 时，模型吸收的是人类知识的总体。以数学为例，模型会学 Stack Exchange 上的所有数学内容。当一个未经过 RL 的模型看到数学问题时，它可能需要“想一想自己是什么人”：是 expert，还是正在学习的 student？  
RL 的一个作用，是 tuning this knob：告诉模型“你是 expert，你要把事情做正确”。所以 RL 会 sharpen distribution。Federico 把 RL 曲线分成几个阶段：第一阶段模型很快变好，可能就是在调这个 knob，告诉模型此处必须做正确；第二阶段则需要大量 compute 持续提升，模型开始出现 reasoning 这类 patterns。即使计算量很小，RL 也有用，因为它能让模型知道它必须正确行动。

问题 3：Fireworks 如何区分 continual pre-training / SFT 与 RL 的作用？

Dmytro： Fireworks 在很多客户的 RL 微调中也看到类似模式。continuous pre-training 或 regular supervised fine-tuning，可以粗略理解为迁移新知识；RL 则是锐化行为，或者强化你希望模型具备的特定品质。通常两者最终都需要。

问题 4：summarization 这类任务为什么也可能需要 RL？

Dmytro： 即使是摘要生成，RL 也可能有用。原因是，如果你想要某种特定风格的摘要生成，很难精确构造一堆好/坏示例，也很难手工描述清楚。如果用 LLM-as-judge，可以写很精确的评分标准，告诉评判模型如何评价一个摘要是否好；再把它放进 RL 循环，让模型尝试不同摘要风格，找出你真正想要的输出。另一个 LLM 可以评估它是否匹配评分标准。这种模式不只出现在编程领域。

11

**reward、LLM-as-judge 和环境公司到底提供什么？**

问题 1：reward signal 有哪些内容是 Cursor 不愿展开的？

主持人： reward 信号具体是什么？以及长 rollout 之后，能不能从 rollout 路径里拿到更多bits？

嘉宾： 这个不能讲，是最高机密。

问题 2：为什么越 verifiable 的 reward 越容易 scale compute？

Dmytro： 通常不会把 experts 直接放进 general rollouts 的 judging 里，那更像 real-time RL、RLHF 或 DPO 的某些形式。一般而言，reward 越 verifiable 越好，因为越能自动产生奖励，就越能扩展计算资源并得到更好结果。在数学或编程这类领域，如果能设计非常确定性的奖励，那是最好的。

问题 3：LLM-as-judge 为什么可用，专家的作用又在哪里？

Dmytro： LLM-as-judge 可用，是因为生成器/判别器有区别：判断通常比创造容易，这对人类也成立。可以精心制定很精确的评判标准来评估答案。复杂评估可以拆成多个方面，而不是把所有要求塞给一个 LLM，让它混乱。例如可以分别评价风格、其他具体维度等；有些奖励是确定性的，有些是基于 LLM 的，它们共同引导模型行为。然后就可以打开更多计算资源，看指标上升。

对于难以验证的领域，LLM-as-judge 是一个起点，但更理想的是找到真正关心的结果和指标。可以用 LLM 近似，也可以构建更大的模拟环境。如果能模拟更多产品/环境，就更容易捕捉最终关心的指标。

专家仍然需要。他们不一定逐条评判 rollout，但需要精心构建任务，编码想要的产品体验。软件从 1.0 到 2.0 到 3.0，人的工作从直接写软件，变成精心构建训练数据，现在又变成精心构建评估规则。你仍然需要看示例、看数据、看产品失败，并决定如何微调模型到正确行为。

问题 4：Cursor 为什么没有使用 RL environment vendors？

主持人： 最近 RL environment companies 的收入规模增长很快。它们到底提供了什么有用的东西？尤其是 Cursor 已经有大量用户如何使用环境的数据，它们还能额外提供什么？

Federico： Cursor 实际没有使用这些环境供应商。构建可用环境很难，对没有这些环境访问权的人是有价值产品。就 coding 而言，有大量可用的编程环境对大家开放，例如 GitHub：可以让模型安装一个 repository 的 dependencies，这就是一个可用环境。但难点常常在基础设施。一个适合某个任务的环境可能需要服务启动，例如测试数据库迁移时需要数据库正在运行。这些地方 environment companies 会有帮助。

问题 5：RL environment 的 harness、operating system 和 reward 三部分分别是什么？

Dmytro： 前沿实验室要训练通用模型，覆盖许多任务并鼓励泛化；但 Composer 这类场景有实际产品。Fireworks 的观点是：如果你有实际产品，就应该基于它做 RL。最强的环境是你自己的产品。

Federico： 模型实际会被用在产品里，所以如果目标是为自己的产品构建最好的模型，就应该专门定制它，并使用生产环境。当然要正确隔离，不能让模型破坏 production database；需要 clone 等方式保护。

Cursor 所谓 RL environments 实际包含三部分。第一是 harness：模型提交 tools，tools 被执行。第二是类似 operating system 的部分，也就是模型交互的实际 world / end state。第三是 reward component，用来在最后检查工作是否完成正确。harness 通常比较可移植，可以放进很多环境；关键是操作系统层，也就是接近真实生产的世界状态。

问题 6：为什么真实生产环境比 toy Docker environment 更重要？

Dmytro： 玩具级 RL 示例常从一个玩具环境开始，启动 Docker 容器，然后把一切跑在里面。这对教模型玩 Atari 或教学示例很好。但生产场景不同，真实生产应用不能简单放进 Docker 容器。Fireworks 在和很多客户合作时发现，trainer 可以跑在 Fireworks 训练平台或客户侧，但环境默认更适合跑在客户侧，因为真正的实现在那里。  
不要试图把环境完全包装/组件化到托管平台上，因为那很难，也会引入差异。RL environment 应尽可能接近真实 production。

Federico： 普通 containers 复制 Cursor 需要的真实环境并不好用。Cursor 为此建了完整虚拟机栈，可以快速启动虚拟机。这个系统还必须极具突发性：它可能需要现在立刻给出 100,000 台虚拟机，并全部启动。

12

**共识**

这场讨论形成的第一个共识是：当 AI 应用拥有大量真实使用数据、独特 harness、工具调用方式和明确产品目标时，自训或深度 post-training 模型会从“可选优化”变成产品能力的一部分。Cursor 的理由不是泛泛地做 coding model，而是把有限模型容量集中到 Cursor 内部的软件工程任务上。

第二个共识是：高性能 RL 不是单纯算法问题，而是一个同时牵涉 trainer、inference、environment、reward、GPU 利用率、跨地域同步和数值一致性的系统工程。Fireworks 的核心贡献不只是“提供推理”，而是把 inference、分布式集群、delta sync、router replay、kernel / quantization matching 等能力和 Cursor 的训练目标接起来。

第三个共识是：生产级 RL environment 必须尽可能接近真实产品。toy environment 或普通 Docker container 可以做教学和简单实验，但真实产品里的数据库、服务、OS 状态、工具执行和 reward 检查很难被简化成一个通用 vendor 环境。

  

  

原视频： How Cursor Trained Composer on Fireworks: Distributed Infrastructure for High-Performance RL （https://www.youtube.com/watch?v=UDTr9yUnLUI ）