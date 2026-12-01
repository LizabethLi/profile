# What the RTE Conference Taught Me About AI Agent Infrastructure

I attended RTE’s annual conference last weekend and heard a talk that left a strong impression on me. The speaker explained how the Ten framework enables an AI agent to operate as a complete system. Once an agent is doing more than simply running a model, and has to handle real-world latency, load, coordination, deployment, monitoring, and more, the problem becomes one of **AI Agent Infrastructure**, rather than algorithms alone. Although the Ten framework focuses on voice agents, I think its **infrastructure architecture** also offers useful ideas for other AI agent projects with demanding real-time and reliability requirements. I wanted to share them with you.

In this article, I discuss what I took away from the talk about agent infrastructure, including runtime, modularity, testing, and architectural design. It takes about six minutes to read.

## Cross-Language Collaboration: Unify the Runtime, Not the Language

Real-world AI systems are never built from just one thing. Inference runs in Python, audio and video processing in C++, and interaction in JS. Every instance of cross-language communication, or IPC, comes at a cost in latency and performance.

A better approach is to build a **unified runtime layer** that can accommodate modules in different languages. Modules share memory and state, rather than constantly exchanging messages.

This is not about showing off technical sophistication. It reflects a deeper design philosophy:

> Aim to unify the execution environment, rather than the code.

This kind of “cross-language trust” lets teams preserve language diversity while achieving system-level consistency and efficient collaboration.

## Modular Building Blocks: Give Complex Systems the Ability to Evolve

Properly engineered agent infrastructure should not be a rigid pipeline. It should be a collection of building blocks that can be assembled in different ways. Each function—recognition, generation, control, or storage—should be an independent module that can be freely combined, reused, and hot-swapped.

The key is to give each module three properties:

- **Composable:** It can be assembled dynamically, like building blocks.
- **Scalable:** It can scale flexibly with load.
- **Observable:** It can report its state at any time, making monitoring and tuning easier.

With these three properties, an agent becomes more than a static program. It becomes a dynamic ecosystem that can adjust itself and continue evolving.

## Why Not Microservices?

Many people will ask: if this is about coordinating multiple modules, why not simply use microservices?

On the surface, microservices look ideal: independent modules, clear responsibilities, and horizontal scalability.

The problem is that real-time AI systems, especially voice, video, and multimodal applications, frequently pass around streaming data and contextual state. That means:

- Every call requires serialization and deserialization.
- Every RPC adds tens of milliseconds of latency.
- Every network hop can interrupt continuity of context.

> Microservices emphasize isolation; real-time agents emphasize synchronization.

The result is higher voice latency, more complicated state synchronization, and frequent context loss. Engineering teams with demanding real-time requirements therefore choose another approach: **replace a multiprocess architecture with a unified runtime.**

## Microservices vs. Runtime Architecture

| Dimension | Microservices | Runtime-based architecture (TEN Framework) |
| --- | --- | --- |
| **Goal** | Independent deployment, easy scaling, and clear responsibilities | Very low latency, module coordination, and shared memory |
| **Communication** | Network RPC / HTTP / gRPC | In-process shared memory / no IPC |
| **Suitable scenarios** | Asynchronous tasks and backend business systems | Real-time AI agents and multimodal stream processing |
| **Performance bottleneck** | Network latency and serialization overhead | Memory/CPU bandwidth, without cross-process bottlenecks |
| **Advantages** | Decoupling and independent releases | Speed, real-time operation, and resource reuse |
| **Disadvantages** | Higher latency and complex state synchronization | Complex debugging and dependence on a unified runtime |

Microservices address maintainability at the organizational level. A runtime aims for responsiveness at the system level.

The two do not conflict, but they serve different goals:

- If you want stability, distribution, and independent deployment, choose **microservices**.
- If you want real-time, synchronized, multimodal interaction, choose a **unified runtime**.

## Independent Testing: Let Every Module Run on Its Own

A common frustration for teams is having to run the entire pipeline just to validate one function. This makes iteration painfully slow and makes modules harder to reuse.

An engineering-first approach is to give every module its own **test entry point** and **mock environment**, so it can check and recover itself in an independent runtime.

This design offers three benefits:

1. **Development:** Modules are decoupled, allowing work to proceed in parallel.
2. **Quality:** Errors can be located and replayed.
3. **Operations:** Production bugs can be reproduced directly in a single-module test.

It is like giving the system “unit-level reflexes”: when any part encounters a problem, the system can detect it, repair it, and keep running.

In an in-person conversation with the speaker, Halajohn, **I raised a question**: “The unpredictability of AI systems means that testing individual modules may not capture drift across the whole chain. Once all the stages are combined, small deviations may be amplified into system-level errors. Does that mean end-to-end testing of AI agents should happen more frequently than in traditional software, perhaps even evolving into continuous monitoring?”

Halajohn agreed that this problem can indeed occur, and added that the complete chain contains many fixed modules beyond the model itself. Those parts can certainly be tested independently. The key is therefore not whether to test independently, but **how to design modularity so that as much as possible can be tested on its own.**

## Templates and Standardization: Make Infrastructure a Shared Asset

Templating is not a shortcut around the work. It is a process of giving infrastructure a concrete form.

Good agent infrastructure should let developers quickly generate standard modules from templates containing skeleton code, test cases, interface protocols, and monitoring hooks.

This **Template + Test** approach brings three benefits:

- Newcomers can get started in a minute.
- Teams can share best practices.
- The infrastructure itself can be reused and evolved.

Templates make experience visible and complexity manageable. Ultimately, they turn a team’s engineering capabilities into reusable assets.

Competition among AI agents takes place at the engineering layer as well as the model layer. Runtime, modularity, testing, and templating determine whether a system can keep running, rather than merely run once. Of course, different scenarios call for different infrastructure choices. I look forward to exchanging more practical experiences with those of you reading this.

P.S. A small confession: I did not adjust this article’s formatting by hand! I built a little open-source tool to cure “WeChat article formatting frustration.” You are welcome to use it, fork it, submit a PR, and escape the formatting headache together. 😏

- How to use it: [WeChat Article Formatting Driving You Crazy? I Built an Open-Source Tool](https://mp.weixin.qq.com/s?__biz=MzE5MTU5MjcwNw==&mid=2247483807&idx=1&sn=da3e615b13d188ca5ccfc5b41dfe9a93&scene=21#wechat_redirect)
- Online tool: https://lizabethli.github.io/markdown-to-wechat-converter/
- GitHub repository: https://github.com/LizabethLi/markdown-to-wechat-converter

**Click below to follow.**
