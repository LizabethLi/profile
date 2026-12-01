# A Practical Guide to AI Agent Engineering: Building Reliable Harness Systems

A lot of people have been discussing harnesses lately. Some wonder whether this is simply another case of old ideas in new packaging.

That reaction is understandable. Whenever a new concept appears, people's first question is often how it differs from what already exists—and whether it is just an established method under a new name. I understand that caution. In a field that constantly produces new terminology, withholding judgment is a useful instinct.

Although “harness” is a new term, much of what it encompasses—prompt engineering, context management, tool-system design, and workflow orchestration—has long been part of our attention and practice. These things are not new in themselves. For me, the term also matters because it articulates changes that were already emerging. I previously shared on Xiaohongshu that the focus of technical work in the AI era might be shifting, although I did not yet have a particularly good term for it. Looking back, “harness” brings those scattered practices and judgments into a more complete framework. Its value is not only in helping us summarize experience. It also reminds us that much technical work in the AI era is shifting from individual capabilities toward organizing, constraining, and coordinating the system as a whole.

What we should focus on, then, is not arguing over whether a concept is “new,” but understanding whether it actually helps explain what is happening and guide our work. If you came to this article with that doubt, I hope the following discussion can answer it.

## What Is Harness Engineering?

### From “Getting It to Generate” to “Getting It to Finish”

When a model is used mainly as a question-answering tool, the focus tends to be on the quality of its output. When it begins working as an agent that continuously executes tasks, however, the engineering focus shifts toward the design of its runtime environment, feedback mechanisms, and execution constraints.

For example, when comparing models' coding abilities, people often care only about whether the model produced correct code. For a coding agent, that is clearly insufficient. Even if it has written the code, you do not know whether the code runs, the tests pass, or the feature has actually been implemented. As a model moves from a question-answering tool to an agent, the engineering focus changes accordingly. The question is no longer simply “Can it generate this?” but “How do we design a system that lets it actually complete the task and verify the result?” This is the context in which harness engineering has emerged.

### Redefining Evaluation

A useful starting point for understanding harness engineering is to reconsider what “evaluation” means.

Traditionally, evaluating a model often meant assigning it a task and assessing the output. This assumes that model performance can be measured as a relatively independent, intrinsic capability.

In agent scenarios, that assumption begins to weaken. Once the model actually executes tasks, results depend on more than the model itself. They also depend on how context is organized, how tools are connected, how constraints are set, and how errors are detected and corrected. In other words, what we actually measure is often the combined performance of the model and its agent harness. An evaluation harness, meanwhile, is closer to the infrastructure that runs the evaluation itself; I will leave that distinction there for now.

LangChain's experiment illustrates this well. Adjusting only the harness design, without changing the model, improved Deep Agents' performance on Terminal Bench 2.0 from 52.8 to 66.5. In many real tasks, this suggests that system design is more than an auxiliary influence on agent performance: it is part of the result itself.

This makes me think of reinforcement learning. Not because the two can be directly equated, but because they both point to the same observation: an agent's eventual performance depends not only on the limits of its own capabilities, but also on the environment, feedback mechanisms, and execution constraints supplied by the external system.

## Four Dimensions of a Harness

For now, I find it useful to divide harness engineering into four related engineering dimensions: prompts, context, tools, and workflow.

This is not a strict or official taxonomy. It reflects the kinds of questions that inevitably arise when an agent starts doing real work:

- **Prompts:** How exactly do you explain the task to it?
- **Context:** What information do you let it see?
- **Tools:** What capabilities do you give it for acting and verifying?
- **Workflow:** How do you organize it to keep working until a task is complete?

These four dimensions are not independent.

Prompts determine how a task is expressed. Context determines what information the model can use to make judgments. Tools determine what it can do and how it can verify whether it has done it correctly. Workflow determines how these capabilities are connected into a task system that can actually keep running.

To understand harness engineering, I therefore find it more useful to view it as a complete approach to system design around “how to get an agent to complete a task” than as an isolated technique.

### Prompt Engineering: More Is Not Always Better

When people hear “harness,” their first instinct is often to write an all-encompassing system prompt containing every rule, constraint, and precaution. This is intuitive, but it can be counterproductive. In an engineering retrospective on harness engineering, OpenAI described a similar problem. They tried putting every rule into one large AGENTS.md file, but found that it polluted the context, grew increasingly unwieldy, and made it harder for the agent to identify what mattered.

They subsequently adopted a “progressive disclosure” strategy. AGENTS.md became an entry-point index, while detailed design documents, architectural decisions, and change histories lived in docs/, where the agent could consult them when needed. Fundamentally, this is less about managing documents than about designing the agent's field of information: what it should see when, and what should not be pushed into its context at the outset.

This recalls a common question in reinforcement learning: what exactly should an agent observe? Seeing more is not always better. Mixing important information with noise can make decisions worse.

**Core principle: Prompt engineering is not about squeezing in all available information. It is about designing an information structure that exposes details as needed.**

### Context Engineering: External State and Continuity Across Sessions

As agent tasks become longer, a fundamental problem emerges: the context window runs out. On long tasks, agents face the dual challenges of “amnesia” and information overload.

Anthropic offered an engineering approach to long-running tasks: rather than keep adding rules to the system prompt, move state out of the context window and into external artifacts from which it can be recovered. Specifically, an initializer agent first sets up the environment and creates state files. Each time a subsequent coding agent starts, it reads those files, reviews the Git log, confirms the current progress, and advances only the next highest-priority task.

Another phenomenon worth noting is “context anxiety.” Some models, particularly Sonnet 4.5, begin wrapping up prematurely as they approach the context-window limit, even when the task is incomplete. Behind this behavior is an implicit judgment about “how much I can handle.” A context reset—clearing the entire context window and starting again—can address the problem, at the cost of greater orchestration complexity and token use. Later model updates, such as Opus 4.6, substantially improved this behavior, requiring corresponding adjustments to harness design.

**Core principle: Long-running tasks are sustained by external state management, rather than by forcing them through with a “stronger prompt.”**

### Tool Engineering: Extending an Agent's Capabilities

Tools connect an agent to the outside world. The tools it can call directly determine the tasks it can complete. This dimension includes several key questions: how tools are selected and exposed, how their interfaces are designed, and how they are composed and orchestrated.

But one trend deserves even more attention than “what can the agent do?”: enabling the agent to see the results of its actions. Many agents are capable of doing the work, but stop too readily at “that should be good enough.” They confidently declare completion after writing code, while the page is not running, the underlying logic is disconnected, and no tests have been executed.

One solution is to give agents tools for verifying results. OpenAI connected agents to the Chrome DevTools Protocol, local logs, and metric queries. Anthropic used Puppeteer MCP. LangChain used trace analysis to find failing agent trajectories, then middleware to prevent agents from ending tasks too early.

The fundamental issue is self-evaluation. Agents are often overly forgiving of their own results. A common engineering practice is therefore to assign execution and evaluation to different agents: one generates, while another checks and provides feedback.

**Core principle: Tool engineering aims both to expand what an agent can do and to let it see its results, with independent evaluators judging their quality.**

### Workflow Engineering: Building a Reliable Execution Path

Workflow is the top-level architecture of a harness. It defines how an agent decomposes tasks, organizes execution steps, and handles exceptions and fallbacks.

Good workflow design considers task decomposition—breaking complex work into atomic units an agent can handle; execution order—which tasks must be sequential and which can run in parallel; checkpoints and recovery—placing checkpoints after each critical step; and feedback loops—feeding each step's results back to the agent.

Core principle: Workflow design should build a reliable execution path for an agent, rather than simply leave it to figure everything out on its own.

The four dimensions above primarily concern the conditions under which an individual agent operates. As task complexity increases, however, another question emerges: how should these designed capabilities be distributed, coordinated, and connected across multiple agents? This is where harness design moves from a single agent toward system-level collaboration.

## Multi-Agent Systems

Once an individual agent's execution path is relatively stable, engineering challenges rarely stop there. More complex tasks usually require multiple agents to divide and coordinate the work. The harness must then address not just individual execution quality, but the coordination costs of the entire system.

Anthropic ran a widely discussed experiment in which 16 parallel Claude agents collaborated to write a C compiler in Rust from scratch. The compiler ultimately compiled the Linux 6.9 kernel. The project spanned nearly 2,000 Claude Code sessions, cost about $20,000, and produced roughly 100,000 lines of code.

The experiment demonstrated the potential of multi-agent systems, while also revealing their distinctive challenges. Coordination is the central issue. Once a system contains more than one agent, the question is no longer simply “How do we make an individual agent smarter?” It becomes “How do we get them to share state, avoid conflicts, and reduce duplicated effort?”

Anthropic established a basic collaboration mechanism: task files were maintained under current_tasks/, and agents claimed tasks when they started. The purpose was not to prohibit anyone from touching the same file, but to establish basic traffic rules.

### The Generator–Evaluator Pattern

Beyond task coordination, another collaboration pattern worth examining is generator–evaluator. Inspired by generative adversarial networks (GANs), it separates task execution and evaluation into two independent agents.

Anthropic validated this pattern in frontend design and full-stack development. For frontend design, they defined four evaluation dimensions: design quality—the overall coherence and atmosphere; originality—custom decisions rather than template-driven work; craft—technical execution; and functionality—usability. The evaluator agent had Playwright MCP, allowing it to interact directly with the running page, take screenshots, inspect implementation details, and then score each dimension and provide detailed feedback. That feedback became the input to the next iteration.

In full-stack development, the pattern maps onto the software development lifecycle: code review and QA play the role of the design evaluator. The generator builds, while the evaluator checks quality through test cases and functional verification. They designed a three-agent architecture with a planner, generator, and evaluator. The planner expands a simple user prompt into a full product specification. The generator implements one feature at a time. The evaluator uses Playwright MCP to click through the running application, test UI features, API endpoints, and database state, and then score the result against predefined acceptance criteria.

The key to this pattern is that an independent evaluator judges quality more effectively than an agent that both performs the work and judges itself. Tuning the evaluator involves reading its logs, finding cases where its judgments diverge from human expectations, and updating its prompt to address them.

Core principle: Separating execution from evaluation is an effective strategy for complex tasks, addressing the confidence bias in agents' self-evaluation.

From an implementation perspective, common multi-agent collaboration patterns can be roughly grouped into sequential, parallel, hierarchical, and broadcast- or routing-based arrangements. Each has its own suitable scenarios and design considerations.

## Evaluation and Iteration

If harnesses matter this much, they also need evaluation. Evaluating a harness is more complex than evaluating a model, however, because performance must be measured in the combined context of “model plus harness.”

LangChain demonstrated a direct approach: hold the model constant, change only the harness, and observe how performance metrics change. This showed something important: substantial gains can come from harness changes alone.

Common evaluation dimensions include task completion rate, execution efficiency, result quality, robustness, and observability.

Harness iteration based on those evaluations usually follows a few steps: identify bottlenecks through trace analysis and failure-mode analysis to find where agents most often get stuck; optimize the relevant harness components to address those bottlenecks; and, when conditions allow, run A/B tests across multiple harness versions.

Anthropic provided a concrete example of progressively simplifying a harness. The original full architecture included a planner, generator, and evaluator, along with a sprint-decomposition mechanism. With Opus 4.5, it produced high-quality output at high cost (6 hours, $), while a single agent took only minutes and $9. After the update to Opus 4.6, the model's capabilities improved substantially: better planning, more reliable persistence on long-running tasks, and better code review and debugging. They therefore began removing unnecessary components. First, they removed the sprint mechanism because the model could now handle task decomposition natively. They then adjusted evaluator frequency from once per sprint to checks only at task boundaries. This principle of adding complexity as needed deserves attention: every harness component addresses a gap in the model's capabilities, and those assumptions need to be revisited as models improve.

## Why Now?

Why has the concept of a harness been coming up so often recently? One reasonable explanation is that model capabilities have crossed a threshold: models can now genuinely work as agents. Before that point, optimization naturally focused on the model itself. Once the model can do more, however, the surrounding system design suddenly becomes critical.

This resembles the evolution of software engineering. Early attention focused on writing code that ran. Later, it gradually shifted toward systems that could continue to evolve, be maintained, and scale. AI engineering is experiencing a similar transition. Model capabilities remain important, but the runtime environment is becoming a decisive factor in success or failure.

## References

1. Lopopolo, Ryan. “Harness engineering: leveraging Codex in an agent-first world.” OpenAI, February 11, 2026.  
   Link:https://openai.com/index/harness-engineering/

2. Anthropic. “Demystifying evals for AI agents.” Anthropic Engineering, January 9, 2026.  
   Link:https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents

3. LangChain. “Improving Deep Agents with harness engineering.” LangChain Blog, February 17, 2026.  
   Link:https://blog.langchain.com/improving-deep-agents-with-harness-engineering/

4. Anthropic. “Effective harnesses for long-running agents.” Anthropic Engineering, November 26, 2025.  
   Link:https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents

5. Anthropic. “Harness design for long-running application development.” Anthropic Engineering, March 24, 2026.  
   Link:https://www.anthropic.com/engineering/harness-design-long-running-apps

6. Anthropic. “Building a C compiler with a team of parallel Claudes.” Anthropic Engineering, February 5, 2026.  
   Link:https://www.anthropic.com/engineering/building-c-compiler
