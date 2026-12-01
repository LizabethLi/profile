# Andrej Karpathy’s 2025 LLM Review: Training Paradigms and Application Forms Are Changing

After reading Andrej Karpathy’s “2025 LLM Year in Review,” what stood out to me was his observation that training paradigms and application forms are changing. In 2025, LLMs moved from being able to chat toward becoming verifiably more capable and usable as part of systematic workflows.

## 1. RLVR: More Concrete Training Objectives and More Visible Reasoning

He highlights a new main thread that emerged in 2025: RLVR, or Reinforcement Learning from Verifiable Rewards.

The central change is that rewards no longer come primarily from human preferences, but from automatically verifiable correctness in tasks such as mathematics, coding, and logic. This makes it easier for models to learn behaviors such as working step by step, checking their work, and using intermediate processes—the behaviors we intuitively call reasoning.

My reaction to this was that improvements in reasoning increasingly look like the result of choosing training objectives, rather than a model suddenly “seeing the light.” This also creates clear unevenness in capabilities: models become more reliable in verifiable domains, while remaining inconsistent in open-ended ones.

## 2. “Jagged Capabilities”: Benchmarks Are More Susceptible to the Training Path

He uses the idea of “jagged” capabilities to explain a familiar phenomenon: models can be extremely strong at certain tasks and still be fragile on neighboring ones.

This also makes him more cautious about benchmarks. If training reinforces a particular class of verifiable problems, leaderboard performance may look more like a projection of the training process than a measure of general capability.

For me, the practical implication is that scores need to be read alongside the training paradigm and the makeup of the evaluation. Otherwise, it is easy to overestimate how reliably a model generalizes.

## 3. Cursor: The LLM Application Layer Is Becoming More Substantial—No Longer Just a Chat Wrapper

He treats Cursor as a signal from the application layer: the key to an LLM product is not just the model, but an entire system of engineering decisions:

- How to organize context: context engineering.
- How to orchestrate multiple calls, rather than a single question-and-answer exchange.
- How people intervene: human-in-the-loop.
- How to balance cost, latency, and reliability.

This also explains the emergence of “Cursor for X”: it represents a reusable, workflow-oriented product form.

## 4. Claude Code: Agents Are Becoming Part of the Development Environment

In his view, the key to tools such as Claude Code is moving the LLM out of a web page and closer to where work happens: the local environment, code repository, toolchain, and file system.

This is less about making the model smarter than making it more usable. Permissions, context, and low-latency interaction become more natural, allowing the model to take on longer chains of work.

My own interpretation is that these products make the agent’s role clearer: rather than replacing engineers, it becomes an execution node within the engineering process.

## 5. Vibe Coding: The Marginal Cost of Producing Software Continues to Fall

He discusses the trend toward vibe coding: quickly building and changing things through natural language, with much temporary code discarded once it has served its purpose.

This will change things for two groups:

- People without engineering backgrounds can build small tools that were previously out of reach.
- Engineers will use code more frequently to solve peripheral problems, and may even treat code as a disposable resource.

I tend to understand it this way: the barrier to expressing a requirement is falling, but the barrier to systematic delivery has not disappeared, especially when it comes to reliability, security, and maintainability.

## 6. Interaction: From Long Text Answers to Structured, Interactive Outputs

He draws an analogy with the shift from the command line to graphical interfaces. People are not good at absorbing long stretches of text, so LLM outputs should become more structured, visual, and interactive: pages, diagrams, workflows, cards, and applications.

This is also a clear direction on the product side: turning an answer into something usable, rather than leaving it as a passage of text.

The changes in 2025 look like two developments advancing together:

- More verifiable training objectives, such as RLVR and RLVR-like approaches, produce substantial gains in specific capabilities.
- More thoroughly engineered application forms, such as workflow products like Cursor and Claude Code, make inconsistent capabilities usable by placing them inside systems.

What remains worth watching in 2026, then, is not only which model is stronger. It is also which teams can use product design and engineering to bring a model’s jaggedness within an acceptable range, through task decomposition, context management, failure handling, structured outputs, and other techniques.

Original article: “2025 LLM Year in Review” by Andrej Karpathy https://karpathy.bearblog.dev/year-in-review-2025/
