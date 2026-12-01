# Beyond SOTA: MiMo-V2-Flash Is Only Step 2 on Xiaomi's AGI Roadmap

Xiaomi recently open-sourced **MiMo-V2-Flash**, a large language model built around **very fast inference, very low cost, and agent capabilities over extremely long contexts**.

On X, I saw fuli mention that MiMo-V2-Flash is only **Step 2 on Xiaomi's AGI Roadmap**. AGI has been discussed for years, yet the industry still lacks a clear, verifiable definition. I am more interested in whether the term corresponds to an **executable engineering path** than in the concept itself.

Xiaomi deserves attention because it combines ambition with practical capabilities. On one side, it has a large number of affordable physical-device entry points. On the other, growing evidence suggests that the next real competitive barrier is shifting toward **offline data and real-world scenarios**. Online data may account for only a small fraction of the available information; much more comes from behavior and interaction in the physical world.

Consider one example of validation within a single category: AI recording devices such as **PLAUD Note / NotePin** have grown rapidly overseas, with public reporting and official disclosures putting sales in the **million-unit range**. This demonstrates something important: when **hardware and models** are combined, offline information streams from meetings, calls, and face-to-face conversations can be captured at scale, organized into structured records, and turned into searchable, reusable data assets. Explorations such as the Doubao phone similarly point to the importance of entry points for offline data.

PLAUD, however, is ultimately one category and one entry point. Xiaomi's potential lies in **amplification across an ecosystem**. Its phones and IoT devices provide multiple entry points, cover more scenarios, and reach users more frequently. That gives it a greater chance of taking the combination of offline data and models to a new scale. For this reason, MiMo-V2-Flash is not simply a product of chasing model metrics. Its positioning was explicit from the model-design stage: speed, efficiency, and value for money, supporting frequent calls and device–cloud collaboration at lower cost, and becoming a key component that can be **deployed at scale** across Xiaomi's existing device ecosystem.

This article explores the following questions, in about 10 minutes of reading:

- **What is distinctive about this model, as seen through the MiMo-V2-Flash technical report?**
- **From technical trade-offs to product direction: why does it naturally point toward a device–cloud system?**
- **From cost structure to capability priorities: why is MiMo more agent-friendly?**
- **Finally, what does AGI Step 2 mean?**

## What Makes the Model Distinctive? A Look at the MiMo-V2-Flash Technical Report

My strongest impression after reading the MiMo-V2-Flash technical report was not how many more benchmarks it had topped. It was how consistently it addressed a more practical question: when a model enters agent workflows, is called frequently, and must support extremely long contexts, where are the system bottlenecks, and how should they be broken down? From architecture to decoding to its post-training approach, the design direction is consistent: moving large models from having a capability to being able to serve that capability at scale. The discussion below follows three core designs.

### Hybrid Sliding Window Attention: Making Long Context Affordable as a Routine Capability

Long context presents a familiar tension:

- Global attention works well, but computation and memory costs rise with sequence length.
- Pure sliding-window attention is cheaper, but it may miss long-range dependencies.

MiMo-V2-Flash does not choose one or the other for its backbone. Instead, it uses hybrid blocks with an explicit division of labor: each Hybrid Block stacks 5 local Sliding Window Attention layers (SWA), followed by 1 Global Attention layer (GA), with 8 groups in total. The very first layer is an exception: it uses GA and a dense FFN to stabilize early representation learning.

The report describes the key parameters in concrete engineering terms:

- 48 layers in total, comprising 39 SWA layers and 9 GA layers.
- A window size of W=128, an aggressive choice compared with other models.
- GQA for attention, with specific head configurations: more KV heads in SWA and fewer in GA, effectively reducing KV storage in the global layers. The result is **nearly a 6-fold reduction** in KV-cache storage.
- MoE on the FFN side: 256 experts per layer, 8 activated per token, and explicitly no shared experts.

This design is a little like writing an article: you focus on the details of the current paragraph most of the time, occasionally looking up to check the structure of the whole piece and maintain coherence. Other models use similar forms of attention specialization, but MiMo combines an unusually small window with switching at a fixed ratio. The engineering goal is extreme inference efficiency without sacrificing capability—an uncommon combination in publicly available large-model practice.

### Lightweight MTP: Freeing Decoding from Its Sequential Bottleneck—and Accelerating RL Rollouts

The second component is MTP, or Multi-Token Prediction. The report emphasizes that MTP is not merely a training objective. It serves as a native draft model for self-speculative decoding, with speedup in real deployments as the target.

The report offers a very engineering-oriented explanation of why decoding is slow:

- Decoding is often memory-bound. Compute is underutilized, while memory and KV-cache I/O are the bottlenecks. Larger batches offer limited benefits for attention because every request carries its own KV cache.

MTP accelerates this through:

- Token-level parallelism: generating several draft tokens at once and having the main model verify them in parallel. This brings parallelism from the batch dimension into the token dimension. The report stresses that this does not add extra KV-cache I/O.

To avoid making the acceleration module a new bottleneck, MTP is deliberately lightweight:

- MTP blocks use dense FFNs rather than MoE, and SWA rather than GA.
- Each MTP block has only 0.33B parameters.

More notably, the report connects MTP directly to RL. It says that rollout generation is often the main RL bottleneck, and that MTP is particularly suited to rollout throughput requirements. This makes small-batch on-policy RL more practical and helps reduce GPU idle time caused by long-tail sequences.

Traditional decoding is like a person thinking while writing: they write a character, pause to confirm it, then write the next. The speed limit is set by the number of pauses. MTP is more like writing several lines of draft at once, then quickly crossing out what is wrong and keeping what is right. Fewer stops for confirmation make the whole process faster.

### MOPD: Turning Post-Training into a Scalable Way to Combine Capabilities, Rather Than a Seesaw

The third component concerns post-training: MOPD, or Multi-Teacher On-Policy Distillation. The report describes it as a new post-training paradigm and provides a clear three-stage process:

- **Stage 1: SFT.** Establish foundational instruction-following ability using samples across general conversation, reasoning, coding, agents, and other domains.
- **Stage 2: Domain-Specialized Training.** First train a set of specialist teacher models with independent RL. These cover agentic domains such as search, coding, and tool use, and non-agentic domains such as math, general reasoning, and safety.
- **Stage 3: MOPD.** The crucial point is that it neither merges parameters nor relies on a static dataset generated offline. Instead, combining multiple teachers' capabilities becomes an on-policy process: the student samples from its own evolving distribution and receives token-level KL-divergence rewards, or supervision signals, from domain teachers.

The report highlights several benefits of this approach:

- Compared with the trade-offs of parameter merging or sequential training, MOPD aims to retain the peak performance of the strongest teacher in each domain.
- Dense token-level rewards from teacher logits provide stable credit assignment and faster convergence.
- It reduces the mismatch introduced by training on static off-policy data.
- It is modular: teachers can come from RL, SFT, or even the student itself, and adding a teacher does not require rebuilding the pipeline.
- It supports a teacher–student co-evolution loop: the student can return to specialized RL, become stronger, and feed into the next generation of distillation.

The report also formalizes multi-teacher distillation as an on-policy RL objective, using a reverse-KL loss, training-inference importance sampling, and discarding tokens with excessively large discrepancies.

It is like practicing sprinting, long-distance running, and the high jump at the same time. If you practice only one each day, the other two may deteriorate. MOPD is more like having the relevant coaches correct your technique every day, making it harder to become lopsided in your training.

Taken together, the three designs reveal a consistent optimization priority in MiMo-V2-Flash. It addresses problems that become amplified after deployment: the cost structure of long context, decoding throughput and latency, frequent interaction in agent workflows, and how to keep iterating on post-training across multiple capabilities.

## From Technical Trade-Offs to Product Direction: Why Does It Point Toward Device–Cloud Collaboration?

Reading the MiMo-V2-Flash report reminded me of the hybrid-LLM approach I had previously heard about at Google I/O. That approach emphasizes a division of work between devices and the cloud based on task complexity, latency, and cost, rather than concentrating all intelligence in the cloud. Against that reference, and given Xiaomi's extensive device ecosystem, MiMo's engineering trade-offs around speed, efficiency, and cost naturally led me to a hypothesis: it looks like preparation for a system built around device–cloud collaboration—a cloud brain, small on-device models, and a cross-device execution layer.

- **The large cloud model—the cloud brain**  
  Hybrid Attention addresses the cost structure of long context, making it look like a foundation for complex, multi-turn, long-chain tasks in the cloud. MOPD allows cloud capabilities to keep evolving through the integration of multiple teachers, which suits sustained iteration.  
  From this perspective, MiMo-V2-Flash looks like a candidate foundation for the cloud-brain layer. Its engineering trade-offs focus on latency, throughput, cost, long-context stability, and usable agent execution chains, with calls at scale as the goal.

- **Small on-device models**  
  In phone and IoT scenarios, many tasks are lightweight, frequent, latency-sensitive, and privacy-sensitive. They are naturally suited to small on-device models, with complex tasks handed over to the cloud brain.

- **The cross-device execution layer**  
  A real agent does more than answer. It must turn outputs into system actions and coordination across devices, including tool and device calls and workflow orchestration. MiMo's emphasis on coding and tool use also serves this need for executable outputs.

Following this architecture further makes Xiaomi's motivation more intuitive. If its strategy is to bring AI into collaboration across phones and IoT devices, the model needs **controllable costs, low latency, long context, and reliable tool and device invocation**. MiMo's engineering direction matches that requirement. It is building a foundation for agents across the entire ecosystem, rather than aiming only to be the strongest model at one isolated task.

## From Cost Structure to Capability Priorities: Why Is MiMo More Agent-Friendly?

Public information puts MiMo-V2-Flash's pricing at $0.1 per 1M input tokens and $0.3 per 1M output tokens. This places its pricing in a range that is friendlier to **output-heavy agent workflows**. Whether it is the cheapest depends on the exact comparison, but more importantly, its pricing structure matches real agent workloads.

This also explains MiMo's capability priorities. Compared with general chat, it places greater emphasis on code generation and tool use. These capabilities are, in essence, executable language: they are better suited to being embedded in systems and driving execution across devices than to remaining at the level of single-turn conversation.

At the competitive level, the discussion is shifting from larger models toward **engineering efficiency, product fit, and access to data**. Within this framework, Xiaomi's hardware and IoT ecosystem gives it potential advantages. On-device use cases are both places to deploy capabilities and possible sources of feedback for further iteration. MiMo thus looks like groundwork for the next stage of bringing agents across the ecosystem.

Take the idea one step further as a **system loop that could potentially work**: a large cloud model handles complex planning and tool chains; some capabilities are distilled into or delivered to small on-device models for frequent, lightweight tasks; and interaction signals and failure examples from real-world device use feed back, **subject to compliance and user authorization**, to drive continued cloud-side improvement. More entry points and richer scenarios could accelerate this positive cycle **once the loop is working**. It is an intriguing possibility, isn't it?

## Finally: What AGI Step 2 Means

“Step 2” is more than a slogan. It marks an explicit engineering shift: taking large models from isolated demonstrations of capability to reusable, scalable system capabilities. In real applications, this means supporting long context and agent workflows **faster, more cheaply, and more reliably**. MiMo-V2-Flash's core designs are organized around that objective.

Interestingly, **Ilya** recently suggested that AI is moving from an age of scaling back into a genuine age of research. Setting aside whether scaling laws are reaching their limits, another clear change is emerging from a more practical perspective: **engineering is becoming a core competitive advantage again**. Xiaomi's choice is to move that engineering upstream. It is not confined to deployment or the product layer; it is written directly into the model architecture, training paradigm, cost curve, and, ultimately, the ecosystem and application scenarios.

## Reference

MiMo-V2-Flash technical report (https://github.com/XiaomiMiMo/MiMo-V2-Flash/raw/refs/heads/main/paper.pdf)

P.S. A little secret: I did not format this article manually! I built a small open-source tool to treat the frustration of formatting WeChat articles. You are welcome to use it, fork it, submit PRs, and help make the process less painful!

- How to use it: [Formatting WeChat Articles Is Too Painful, So I Wrote an Open-Source Tool](https://mp.weixin.qq.com/s?__biz=MzE5MTU5MjcwNw==&mid=2247483807&idx=1&sn=da3e615b13d188ca5ccfc5b41dfe9a93&scene=21#wechat_redirect)
- Online tool: https://lizabethli.github.io/markdown-to-wechat-converter/
- GitHub repository: https://github.com/LizabethLi/markdown-to-wechat-converter

**Click below to follow.**
