# What Makes Agents Cooperate? Early Signals from Multi-Agent Systems, the Agentic Web, and the Machine Economy

This year's Agentic AI Summit 2026, hosted by Berkeley RDI, brought together AI researchers, entrepreneurs, and industry leaders including Andrew Ng, Ion Stoica, OpenAI co-founder Wojciech Zaremba, Databricks CEO Ali Ghodsi, and UC Berkeley's Dawn Song. Discussions ranged from agent infrastructure, models, and systems to safety and governance, multi-agent systems, the Agentic Web, and the machine economy.

One set of discussions particularly caught my attention:

**Perhaps the hardest part of multi-agent systems has never been the “multi,” but what makes agents cooperate in the first place.**

Agents are becoming increasingly capable. They can reason, call tools, break down tasks, and are starting to collaborate. **But have they really learned how to operate socially?**

By “socially,” I do not mean that agents need to become more humanlike.

What interests me is this: when agents are no longer just a few roles inside the same system, but begin to represent different people, companies, and stakeholders, can they still discover one another, understand each other's capabilities, delegate tasks safely, and cooperate without assuming trust?

I did not hear a ready-made answer at the summit.

But speakers approaching multi-agent architectures, agent delegation, identity and security, trusted discovery, and machine payments each touched on part of the problem.

Putting these otherwise separate discussions together raised several more specific questions:

- **Under what conditions are multi-agent systems genuinely more valuable than a single agent?**
- **When one agent delegates a task to another, what exactly is it handing over?**
- **Does the same logic of collaboration still hold when agents represent different people and organizations?**
- **When an agent encounters an unfamiliar agent for the first time, what justifies entrusting it with a task?**
- **Machines can already make payments themselves. What would it take for this to become a real market?**

This article will not recap every summit session.

I want to start with a **$100 task** and work through these questions: what happens when multi-agent systems move beyond an internal systems-engineering problem into cooperation across organizations? And is something more fundamental changing in the agent stack we know today?

## 01 · Starting with a $100 task

MIT professor Ramesh Raskar described a hypothetical task:

A doctor is willing to spend $100 to find a better diagnosis and treatment plan for a patient with a difficult case.

In his proposed agent network, a single “super medical agent” would no longer complete the task alone. Agents from different institutions, with different areas of expertise, could discover the request, decide whether to participate, and produce a result through collaboration or competition. Payment would then be distributed according to their actual contributions.

As I unpacked this scenario, my first thought was not whether there might someday be a billion agents, but a series of more troublesome questions: Who is this agent? Does it really have the medical capabilities it claims? Who authorized it to access the patient's data? Can it delegate the task again to another agent? What evidence supports its diagnosis? If ten agents participate, who actually creates the value? If the result is wrong, who issues a refund, and who is responsible?

Raskar did not provide point-by-point answers to these questions in that scenario. They are my own follow-up questions.

> **The next important change in multi-agent systems may not be scaling from 10 agents to 1,000, but agents beginning to delegate across organizational boundaries.**

When several agents belong to the same owner and share a permissions system and an ultimate goal, the problems remain primarily ones of systems engineering: how to divide tasks, route work, share context, and control costs and latency.

Once agents begin representing different people, companies, and interests, however, the nature of the problem changes. A seemingly simple act of “giving a task to another agent” suddenly requires answers about identity, authorization, proof of capability, execution evidence, result verification, reputation, payment, and responsibility when things fail.

This is also my working thesis for the next stage of agents:

> **The bottleneck for agents is gradually expanding from intelligence to institutions.**

By institutions, I do not mean abstract policy or regulation. I mean something closer to a set of rules that machines can execute directly: who can act on whose behalf, which permissions can be granted, whether a task may be delegated again, how results are verified, when payment occurs, and how to revoke authorization, refund payments, and establish responsibility after a failure.

Without these mechanisms, the so-called Agentic Web may remain little more than increasingly complicated multi-agent workflows inside a handful of platforms.

## 02 · Before discussing an agent society, prove why multiple agents are needed

This was another summit question I found important.

**Why do we need multiple agents at all?**

If a stronger model, with enough context, tool use, and reasoning budget, can do the same job, splitting that work among 5, 20, or even 100 agents may simply add tokens, latency, and system complexity.

MIT's Markus Buehler presented an interesting Builder–Breaker structure.

In his system, the Builder constructs models that are as simple as possible while explaining the available data. The Breaker actively searches for new proteins and evidence that could expose where the current model fails. Every model revision also passes through an explicit gate, leaving a traceable status such as accepted, rejected, or retracted.

That is Buehler's system design.

What is worth generalizing, however, is not the conclusion that “two agents are better than one.” It is the presence of genuinely conflicting objectives, evidence requirements, and acceptance rules between the two agents.

The Breaker is not merely prompted to play a “more critical role.” Its task objective and acceptance criteria explicitly require it to seek evidence that reveals where the Builder's current model breaks down. This is a fundamentally different structure from asking three ChatGPT instances to play an “optimistic expert,” a “pessimistic expert,” and a “neutral expert,” then review one another for five rounds.

In my view, if several agents use the same foundation model, read the same data, and call the same retrieval system, differing only in the roles assigned by their system prompts, it is easy to produce an “illusion of consensus”: **what looks like cross-validation by several experts may actually be repeated sampling and voting from the same error distribution.**

Another system Buehler presented, ScienceClaw + Infinite, drew my attention to a potentially more important change.

It allows independent agents to conduct scientific exploration without a central planner. **What connects them, however, is not just a chat history, but a shared layer of artifacts.**

Every computation produces an artifact with typed metadata, parent nodes, and a complete computational lineage. Agents can read the results of other agents' work, or broadcast information needs they cannot yet resolve so that other agents can take over.

That is the system Buehler presented.

It suggests a more general question:

> **Could the shared layer of multi-agent systems be shifting from conversation to artifacts?**

Collaboration is no longer just agent A talking to agent B, followed by B giving agent C a summary. It looks more like this: agent A proposes a hypothesis, agent B runs a computation based on it, agent C finds a counterexample, and agent D reanalyzes the problem in light of that counterexample. Every step leaves behind a work product with provenance and status, ready for further verification and refinement. A hypothesis, a piece of code, a failed experiment, a results table, or a model prediction can all become objects that subsequent agents read, verify, and reuse.

Rather than judging the value of multi-agent systems by how many roles a system starts, we should ask whether it creates real heterogeneity and verifiable, reusable work products.

This also explains why scientific research, coding, formal proof, and chip design may demonstrate the value of multi-agent systems sooner than general office tasks: these fields naturally produce artifacts that can be independently verified and developed further.

The Virtual Lab presented by Stanford's James Zou is another example.

Virtual Lab uses an AI principal investigator and several scientist agents with different areas of expertise to design a nanobody pipeline, eventually sending model-proposed candidates into real experiments for validation.

The project itself demonstrates a scientific workflow. What is worth taking away is its structure: specialized roles → computational tools → candidate design → real experiments.

One key design choice is that real experiments serve as an external verifier. The system does not rely exclusively on agents evaluating one another internally; it sends candidates into the outside world for independent testing.

## 03 · The value of multi-agent systems is still far from established

To check whether this assessment was too optimistic, I also looked at benchmarks outside the summit.

The 2026 BenchAgent study standardized the benchmark loader, tool access, answer contract, usage accounting, and trajectory logging, then compared a single-agent anchor, five fixed multi-agent systems (MAS), and one evolving MAS—EvoAgent—under the same execution and logging protocol.

The results do not support the idea that more agents are better.

Of the six MAS, only EvoAgent achieved numerically higher average accuracy than the matched single-agent anchor, and that improvement still fell within the authors' stated uncertainty for a single run. The other five MAS were 2.56–11.29 percentage points lower in average accuracy and occupied a worse accuracy–cost trade-off.

This was not a summit speaker's claim. It was external evidence I later used to test the earlier hypothesis. At a minimum, it reminds us that multi-agent gains do not appear automatically as the number of agents increases.

What matters next is therefore not how many products support 20 or 100 agents. It is whether multi-agent gains remain when token and reasoning costs are controlled; whether different agents genuinely have heterogeneous resources; whether removing a role significantly reduces performance; whether cross-validation really reduces error correlation; and whether systems are moving from conversation-based coordination to artifact-based coordination.

Without these conditions, an “agent society” may simply be more expensive prompt engineering.

## 04 · Agent delegation is not tool calling

If the first question is:

> Why give a task to another agent?

Then the second is:

> **Once the task is handed over, what exactly has been handed over with it?**

When discussing multi-agent orchestration at the summit, BMW Research's Daniel Homola emphasized an important distinction between agents and ordinary tools across the task lifecycle:

An agent is not an ordinary tool.

A tool call usually has a relatively clear lifecycle: input → execution → output returned → control returns to the caller.

An agent that receives a task, however, may enter its own autonomous loop. It can continue calling tools, request additional information, wait for external events, and advance the task over a longer lifecycle.

Taking this distinction one level further, I would understand agent delegation as:

> **A transfer of control for an indeterminate period.**

If that abstraction holds, a future agent delegation should transmit more than just:

`task = "Help me complete X"`

It should include at least three additional things:

**Principal**: On whose behalf is this agent acting?

**Permission / Budget**: What is the maximum it may access, and how much may it spend?

**Interrupt Condition**: Under what circumstances must it stop and return control?

From there, expiry, delegation depth, evidence requirements, rollback, compensation, and human escalation follow naturally.

These fields are not a standard protocol proposed by BMW. They are a preliminary delegation envelope derived from following the logic of delegation.

This is no longer quite the same as passing an authentication token between backend services today. An agent does not merely “use permissions”; it may also redistribute permissions and control.

## 05 · Agents are beginning to become first-class principals

An industry signal from outside the summit is worth considering here.

Google Cloud has begun treating agent identity as a distinct kind of IAM principal. A **principal** can be understood simply as an actor that a system can individually identify, authorize, and constrain.

Previously, agents generally accessed resources using the API key or service account of the application behind them. Now, an individual agent is beginning to be able to possess its own identity and permission boundaries. Corresponding allow/deny policies and principal access boundaries can also be established directly around that agent.

Google is building a specific IAM product. What deserves attention is the architectural shift behind it: agents are starting to move from “applications holding an API key” to actors that infrastructure can individually identify, authorize, constrain, and audit.

As this change takes place, the problems of agent engineering change with it.

Over the past few years, many agent frameworks have focused on planning, memory, tool calling, and workflows. In the next stage, identity, policy, budget, delegation, interruption, checkpoints, rollback, and auditing may become increasingly important.

The model produces intelligence.

> **The control plane determines how much room that intelligence is allowed to act within.**

## 06 · A real agent society begins with multiple owners

This brings us to a boundary that is receiving increasing attention:

> **Multi-agent ≠ multi-principal.**

Suppose a company runs 100 agents internally: research agents, coding agents, finance agents, procurement agents, and so on. It may already look like an agent society. Yet all those agents ultimately belong to the same owner, share a governance system, and serve broadly aligned objectives. From an institutional perspective, they remain closer to a complex software system.

The truly difficult case is this: your procurement agent wants to negotiate prices with a supplier's agent; the supplier's agent, in turn, calls a logistics company's agent; the parties possess different private information; their interests are not aligned; and one side may even lie deliberately. The nature of the problem is now entirely different.

The UK's ARIA is studying precisely these kinds of questions through its Scaling Trust program: how AI agents can coordinate, negotiate, and verify in untrusted environments, and what failure modes emerge.

ARIA is studying adversarial coordination. The broader change behind this is that, under a single owner, we discuss routing, permissions, observability, and retries. Once we enter a multi-principal network, the questions become negotiation, contracts, verifiability, disputes, and liability. Failure is no longer necessarily a bug; it may be an attack.

That is why:

> **An agent society truly begins not when a system contains more agents, but when those agents no longer all belong to the same person.**

## 07 · Connection does not equal cooperation

If agents belong to different owners, the next question follows naturally:

> When my agent meets your agent for the first time, why would it dare entrust you with a task?

Ramesh Raskar compared today's Agentic Web to an early internet that still lacks public infrastructure for discovery, resolution, and verifiable identity.

NANDA Index is attempting to address agent discovery and resolution within that problem. A lightweight index points to cryptographically verifiable AgentFacts, supporting multi-endpoint routing, capability assertions, revocation, and key rotation.

There is an important difference between agent discovery and traditional DNS, however. DNS primarily answers where `openai.com` is. Agent discovery may need to answer something more like: I need an agent that understands medical imaging, returns a result within 500 ms, costs less than $0.10 per use, holds a certain certification, and is permitted to process this type of patient data.

This is no longer simple name resolution. It simultaneously involves identity (who you are), capability (what you claim you can do), attestation (who confirms that you can actually do it), reputation (how you have performed in the past), trust (whether I am willing to give you this particular task), and liability (who absorbs the loss if something goes wrong).

This taxonomy is an interpretive framework developed by unpacking NANDA's discovery problem further, not an official unified classification proposed by NANDA. It increasingly suggests that:

> **Identity ≠ capability ≠ reputation ≠ trust ≠ liability.**

Protocols such as MCP and A2A are, of course, important.

MCP primarily standardizes connections between AI applications and tools, resources, and prompts, along with the corresponding lifecycle, capability negotiation, and authorization mechanisms. A2A goes further to cover agent capability discovery, long-running task lifecycles, message and artifact exchange, and authentication requirements.

These protocols establish the protocol-level prerequisites for cooperation across systems. Protocol interoperability alone, however, does not automatically establish reputation, liability, dispute resolution, or compensation.

## 08 · Payment rails have arrived, but an open market remains unproven

Once unfamiliar agents can be discovered, verified, and authorized, the next question is naturally:

> How do we pay?

Circle presented the payment infrastructure for this part of the chain at the summit.

When an agent calls a pay-per-use API priced at less than one cent, the traditional process often requires a human to register an account, link a credit card, purchase a plan, and then generate an API key.

x402 and Circle Nanopayments attempt to let machines handle that process directly. The server returns a price and payment requirements through `402 Payment Required`; the agent signs an offchain payment authorization and retries the request; the server verifies it and delivers the resource; and the Gateway aggregates many authorizations, calculates net balance changes, and settles them onchain in batches.

Circle is demonstrating a payment rail. But another question needs to be considered separately:

> **A payment rail is not a market.**

Payment only proves that money moved. A real transaction still needs to answer whether the service was actually delivered, whether the result meets the requirements, what happens after a duplicate charge, whether a refund is possible, what happens in cases of fraud, who adjudicates a dispute, and who ultimately bears the loss.

That leaves me cautious about the so-called machine economy. My impression is that we are seeing a strong supply-side signal, while public, independent, verifiable demand-side signals remain relatively weak. I would love to discuss this with others!

Wallets, x402, nanopayments, marketplaces, agent identities, registries, and gateways are appearing rapidly. For me, a more convincing sign that a machine economy is emerging would be more than transaction counts or onchain payment volume: it would be a growing number of independent agent owners consistently spending real money to purchase real resources from unfamiliar third-party machine services—and returning to buy again in the second and third months.

My guess, then, is that the first viable goods in a machine economy will most likely be low-value, digital resources that machines can verify, with limited losses if they fail. Examples include an API call, a structured dataset, one minute of GPU compute, a model inference, or a verifiable proof.

In other words, the machine economy may first take the form of machine procurement rather than machine capitalism.

Payments are, of course, a much broader topic. I also discussed them in [When AI Has Its Own Wallet: The Infrastructure and Industry Dynamics of Agent-Driven Payments](https://mp.weixin.qq.com/s?__biz=MzE5MTU5MjcwNw==&mid=2247484087&idx=1&sn=b88eb0eb2f906ac97e81cf71fe22e6e5&scene=21#wechat_redirect). If you are interested, I would welcome a conversation.

## 09 · Putting it together: a provisional four-layer view of agent infrastructure

One point needs to be made explicit:

The stack below is not a framework presented by any individual speaker at the Berkeley summit. It is a **working model** I developed by bringing together Buehler's artifacts, Homola's delegation, Google's agent identity, ARIA's adversarial coordination, NANDA's discovery, and Circle's machine payments.

The agent stack we have grown familiar with over the past two years looks roughly like this:

```
Model↓Reasoning↓Memory↓Tool Use↓Workflow / Harness
```

The central question is:

> How do we make an agent more capable?

If agents genuinely begin accepting delegations across organizations, I would provisionally divide the additional infrastructure into four categories:

```
Agent RuntimePlanning / Memory / Tool Use        ↓Artifact LayerWhat did the agent actually produce?        ↓Control PlaneWhat is the agent allowed to do?        ↓Trust LayerWhy should I trust it?        ↓Transaction LayerHow is value exchanged, and what happens after a failure?
```

The **artifact layer** answers: What work products has the agent produced that can be verified and reused?

The **control plane** answers: What is the agent allowed to access, how much can it spend, how far can it delegate, and when must it stop?

The **trust layer** answers: Who is it, what can it do, who has attested to that, how has it performed before, and is it worth trusting this time?

The **transaction layer** answers: How do pricing, procurement, payment, and settlement work—and how are refunds, disputes, and accountability handled when delivery fails?

I cannot yet say whether these four capabilities will actually become four separate software layers. Some may be absorbed by cloud and IAM platforms; some may become open protocols; others may only make sense in verticals such as science, coding, and law. But questions once scattered across cloud security, distributed systems, AI evaluation, crypto, and mechanism design are beginning to converge around agents. That development is worth following in its own right.

To express the overall change in one sentence:

> **The bottleneck for agents is gradually expanding from intelligence to institutions.**

## 10 · The smallest unit of the Agentic Web may not be an agent

Return to that $100 medical task at the beginning.

Many agents appear automatically, form teams, compete, verify results, and distribute revenue. Once the scenario is unpacked, starting a few more agents turns out to be the easiest part. What is truly difficult is completing an entire task lifecycle among unfamiliar participants: discovery, authorization, execution, verification, revocation, settlement, and accountability.

That increasingly leads me to think:

> **The smallest unit of the Agentic Web may not be an agent, but a verifiable delegation.**

Such a delegation needs an explicit principal, permission boundaries, a budget, a lifecycle, acceptance criteria, and a chain of responsibility.

Only when a delegation can safely move across organizational boundaries do connections between agents begin to resemble a web. And only then do transfers between agents begin to resemble an economy.

## References

### Original summit materials

- **Agentic AI Summit 2026 — Official Program and Recordings** — https://rdi.berkeley.edu/events/agentic-ai-summit-2026
- **The Agentic Web and the Bazaar Era of AI — Ramesh Raskar (Saturday Compass Stage, Afternoon)** — https://www.youtube.com/live/AO0RXP-fVZQ?feature=share
- **From Multi-Agent Patterns to Reliable Orchestration — Daniel Homola (Sunday Compass Stage, Afternoon)** — https://www.youtube.com/live/1UrriPJRSPU?feature=share
- **Why Your AI Agent Needs a Wallet: Agentic Commerce on Arc with USDC and Nanopayments — Circle (Saturday Compass Stage, Morning)** — https://www.youtube.com/live/IBpR4uYftLY?feature=share

### Other sources

- **Self-Revising Discovery Systems for Science: A Categorical Framework for Agentic Artificial Intelligence** — https://arxiv.org/abs/2606.01444
- **Autonomous Agents Coordinating Distributed Discovery Through Emergent Artifact Exchange** — https://arxiv.org/abs/2603.14312
- **The Virtual Lab of AI Agents Designs New SARS-CoV-2 Nanobodies** — https://www.nature.com/articles/s41586-025-09442-9
- **Do More Agents Help? Controlled and Protocol-Aligned Evaluation of LLM Agent Workflows** — https://arxiv.org/abs/2606.05670
- **IAM Principals — Agent Identities, Google Cloud Documentation** — https://docs.cloud.google.com/iam/docs/principals-overview?hl=en
- **Scaling Trust — Advanced Research and Invention Agency** — https://aria.org.uk/opportunity-spaces/trust-everything-everywhere/scaling-trust
- **Beyond DNS: Unlocking the Internet of AI Agents via the NANDA Index and Verified AgentFacts** — https://arxiv.org/abs/2507.14263
- **Model Context Protocol Specification** — https://modelcontextprotocol.io/specification/latest
- **Agent2Agent Protocol Specification** — https://a2a-protocol.org/latest/specification/
- **What Is x402? — Circle Nanopayments Documentation** — https://developers.circle.com/gateway/nanopayments/concepts/x402
