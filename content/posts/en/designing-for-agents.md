# Designing and Building for Agents: Products Now Serve New Actors as Well as People

Since the Lunar New Year, I have been using OpenClaw, and recently switched to Hermes, to manage everyday tasks such as newsletter subscriptions, stock monitoring, and my personal CRM.

Each of these activities might previously have had its own product. Reading the news meant opening a reading app; following up with contacts meant opening a CRM; checking stocks meant opening a market-data app. Now, different agents increasingly run these tasks continuously in the background. Each handles its own responsibilities and writes the results to Obsidian.

I open a dedicated product interface to manage a particular activity less and less often. More often, I simply wait for the agent to finish. When I need information, I go to Obsidian to read the results, confirm the current state, or trace what happened earlier.

This workflow made me notice a change: the product interface that once sat at the very front is moving further into the background.

It has not disappeared. Obsidian is still where I read results, verify state, and trace information. Some people also build a unified page for their agents to see how different tasks are running. But these interfaces are no longer just entry points for operating a product in the traditional sense. They are becoming places where results accumulate, state is verified, and people take over when necessary.

This raises a question: **When products begin to have nonhuman users, how will the responsibilities of their interfaces be redistributed?**

## 01 · Products Have New Readers—and New Actors

In the past, discussions of product interfaces assumed that the user was human.

A person opens software, sees buttons, forms, visual hierarchies, and interaction paths, then uses those elements to understand the system and complete a task. Much of product design has essentially addressed one question: how do we translate a complex system into a form people can understand and operate while making fewer mistakes?

With agents, however, products face another kind of user.

An agent does not read an interface the way a person does. It relies more on semantics, context, tool descriptions, field names, call sequences, and state feedback. A complex page will not make it visually tired, but unclear field meanings, missing context, or unstable tool behavior will cause errors.

More precisely, an agent's central limitation is not human-style working memory, but **context provision and state management**. A single model invocation has no persistent state of its own. Whether it can act correctly depends on whether the system supplies the context, history, tool responses, business rules, and current state it needs.

The key to an agent-facing interface is therefore **whether the agent can reliably understand and invoke the system, and execute safely within its boundaries**.

More than that, an agent is not just a new reader. It is also a new actor.

It does not merely read information. It writes data, calls tools, sends messages, changes state, and triggers workflows. Designing for agents therefore means addressing both “help it understand” and “**help it act safely**.”

What can it do? What can it not do? When must it ask a person? Can mistakes be undone? How can a person see what it has done? Can the execution process be audited? Where can a person take over?

Questions that might once have belonged to back-office governance, permission systems, or logging systems all become **part of the product experience** in the agent era.

## 02 · One Product Begins Serving Three Groups

Agents becoming new users does not make people unimportant. People have not left the picture; their roles have changed.

Previously, a person was usually both the reader and the executor. The same individual read the information, clicked the buttons, and completed the task.

Now, the roles of people and agents are beginning to separate. A single product starts **serving three groups at the same time**.

**The first is the agent.** It needs an interface with clear semantics, complete context, and predictable behavior. What a field means, when a tool may be called, what state a call will change, and what information will be returned on failure all need to be made explicit.

**The second is the verifier.** After an agent completes a task, a person needs to quickly judge whether it did the work correctly. This role does not need a complex array of action buttons. It needs to establish confidence quickly: what happened, what changed, whether anything is unusual, and whether intervention is needed.

**The third is the decision-maker.** There are things agents still do poorly, especially when intuition, experience, value judgments, and difficult contextual trade-offs are involved. People remain central here. The interface needs to help them quickly understand the current state and take over when necessary.

Products in the agent era therefore need to **serve three different needs simultaneously**:

- Agents need semantic interfaces they can read and invoke, with enforceable constraints.
- Verifiers need trustworthy, traceable execution records.
- Decision-makers need understandable state and clear points for taking over.

Using the same traditional operational interface for all these needs easily creates problems: the agent lacks sufficiently complete context, the verifier cannot find key evidence, and the decision-maker does not know how far the system has progressed or where to intervene.

In other words, the real change in interface design for the agent era is a redistribution of responsibilities.

## 03 · The Real Challenge for Traditional Products

Recently, many discussions of agent products have focused on interface formats: Do GUIs still matter? Will TUIs become mainstream? Should all product capabilities be exposed as APIs or tools?

These questions are worth discussing, but a more important change lies behind them: the audience a product serves has changed. Products used to serve mainly people; now agents are becoming readers and actors too.

For traditional products, the question more important than interface format is this: have capabilities originally designed for human use been reorganized into a form that agents can understand and invoke, that can constrain their actions, and that people can verify and take over?

This is why traditional products face a subtle transition in the agent era.

Many SaaS products assumed a human user. A person would log in, open pages, interpret fields, assess state, fill in missing context, and complete an operation. Many product capabilities were effectively hidden behind the GUI. Users summoned those capabilities step by step through buttons, forms, menus, and page transitions.

Agents use products differently.

They do not enter a page like a person, search the visual hierarchy for clues, and rely on experience to understand what to do next. What they need more is **a set of capability interfaces with clear semantics, explicit boundaries, state feedback, and controllable permissions**.

Embracing agents in a traditional product therefore involves more than “adding an AI assistant,” or simply exposing existing APIs.

The real difficulty is reorganizing capabilities designed for human operation into interfaces that agents can understand and invoke, that can constrain them, and that people can verify and take over.

For a person, for example, a field called “Customer status” with values such as “Following up,” “Won,” and “Lost” is already intuitive. A salesperson understands it immediately.

For an agent, however, the business semantics behind these labels are not inherently available.

What does “Following up” mean? How long without a follow-up counts as unusual? Should a reminder be created? Is it allowed to send an email automatically? How does this relate to a “High-intent customer”? Where should the next action be recorded? Which actions require human confirmation?

What people know through experience **must become explicit context for an agent**.

When designing a schema, an agent-native product therefore goes one step further: **the field must be understandable to people and usable correctly by agents**.

Field names, explanations of enum values, relationships between fields, state transitions, and permission boundaries are more than backend implementation details. They are **part of agent-facing UX**.

An AI-native product can assume from day one that agents will also be users. It can naturally account for them when designing data structures, tool granularity, state transitions, permission boundaries, execution records, and human takeover points.

Traditional products are different.

They have legacy constraints, but they also have enormous advantages. They have accumulated real business data, mature workflows, permission systems, audit mechanisms, and a foundation of enterprise trust. These are extremely important to agents, because getting real work done requires access to real business systems.

The problem is that most of these capabilities were designed around human operation.

If the underlying data structures, business rules, permission boundaries, and state feedback are already clear, exposing product capabilities to agents becomes relatively natural.

If these depend on people filling in the gaps, relying on experience, or maintaining implicit processes, however, “connecting an agent” becomes a thick layer of translation work.

You must continually explain what fields mean, how states relate, which actions can execute automatically, which require human confirmation, how to roll back after failure, and where a person can take over.

The thicker the translation layer, the higher its maintenance cost and the greater the chance of error.

The challenge for traditional products in the agent era is therefore: **are the product's underlying capabilities ready to be invoked reliably by agents?**

If they are not, the agent is simply another wrapper around an old product.

If they are, the product becomes more than a place where a person logs in and performs operations. It becomes **a capability platform that different agents, entry points, and workflows can invoke**.

## 04 · The Interface Moves from an Operations Center to a Trust Center

Interfaces will not disappear in the agent era.

They will move from being operations centers to being **trust centers**.

Previously, the main purpose of an interface was to help people perform operations efficiently. Now, as agents take over some of the execution, the focus of the human interface changes.

It needs to help people quickly understand:

What did the agent do? Why? What evidence did it use? Which data changed? Is anything unusual? What will happen next? Do I need to intervene? If I want to take over, where do I start?

For people, trust is not established in the abstract. They need execution records, state changes, key evidence, and risk indicators. Especially when agents begin writing data, sending messages, changing state, and triggering workflows, interfaces cannot simply display results. They must also support verification, auditing, and takeover.

Future product interfaces may therefore ask people less frequently to click buttons, fill in forms, or manually advance workflows.

They may function more like **an observation window and a control console**. Normally, people use them to inspect system state and understand how an agent is executing a task; when necessary, they can pause, correct, roll back, or take over.

So here is the question: **When your product acquires its first nonhuman user, are you still designing it as though only people will use it?**
