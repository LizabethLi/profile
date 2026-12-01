# Google I/O 2026: From SEO and GEO to Agentic Search—What Should Builders Optimize?

Watching the Google Search updates at Google I/O a few days ago, I was reminded of what I wrote last year about the technology and product implications of SEO and GEO, as well as my more recent piece on designing for agents. The changes to Google Search offer a useful way to revisit those ideas. This article asks how builders should rethink the way they expose products, data, and capabilities as Search evolves from an entry point for information into an entry point for tasks.

Last September, I wrote an article about GEO and SEO, [[SEO and GEO: A Cooler Look Behind the Hype](https://mp.weixin.qq.com/s?__biz=MzE5MTU5MjcwNw==&mid=2247483753&idx=1&sn=9ea1d29b4ef2fc81cad5c83f3ca2bbac&scene=21#wechat_redirect)]. Many people believed that GEO would soon replace traditional SEO.

I thought that prediction went too far. GEO deserves attention, but from both an implementation and a user perspective, search systems still face practical constraints involving retrieval, ranking, cost, latency, and user expectations. SEO addresses whether content can enter the candidate pool; GEO is more concerned with whether generative search can understand, cite, and present it. These are not simply substitutes. They correspond to different stages of the search pipeline.

Google Search Central has recently offered a similarly cautious position: optimizing for AI Overviews and AI Mode is still, fundamentally, optimization for the Search experience. In other words, from Google's perspective, generative search has not made foundational SEO obsolete. It has made content quality, clear structure, verifiability, and user value more important.

A little while ago, I wrote about designing for agents in [[Designing and Developing for Agents? In the Agent Era, Products Serve Both People and New Actors](https://mp.weixin.qq.com/s?__biz=MzE5MTU5MjcwNw==&mid=2247484110&idx=1&sn=2e67fe3f8527fd2865dbdaca8c2e04f6&scene=21#wechat_redirect)]. It began with a small observation: I was opening dedicated product interfaces less often and instead letting several agents run continuously in the background. Newsletter subscriptions, stock monitoring, personal CRM—the results would automatically sync to Obsidian. The product interface had not disappeared, but its role had shifted from a place to operate things to a place to verify them.

The central question in that article was this: if a product needs to serve both people and agents, its capabilities cannot remain wrapped exclusively in a GUI. Agents must be able to understand those capabilities, invoke them, and receive status feedback, while people retain a way to verify the results and take over.

The Search changes announced at Google I/O a couple of days ago offer support for this view from the search side.

Products need to reorganize their capabilities for agents, and the search engine itself is also moving toward a more agentic form. Google has officially begun using terms such as Search agents. This does not mean that Google Search can already invoke every product's capabilities across the board. It means that, in some high-intent scenarios, Search is progressing from finding information to organizing tasks and connecting people with executable paths.

## 01 · More Than a Shift from SEO to GEO

Using the earlier framework, SEO addresses discoverability: whether a webpage can enter the candidate pool. GEO takes this a step further toward citability: whether generative search can understand, cite, and present the content.

After this year's Google I/O, the agentic evolution of Search pushes the question further still. Search is no longer only returning links or synthesizing answers. In some scenarios, it is beginning to take on tasks.

In its Search updates, Google said that users could use agents in Search simply by asking. The first examples are information agents: agents that continuously track information in the background according to goals and conditions set by the user, then notify them when something changes.

This is no longer a one-off search in the traditional sense.

For example, a user might ask Search to keep watching for a certain type of apartment, a product coming back into stock, tickets for an event, or a local service that meets particular conditions. The system must understand the goal, constraints, available data sources, real-time changes, and when to send a notification.

Similarly, in local services, restaurants, events, and shopping, Search increasingly needs to combine information from Maps, business profiles, opening hours, reviews, prices, inventory, and availability, then organize the results into interfaces that support task-level decisions.

For builders, this means that the question extends beyond whether a product can be found or cited. It also concerns whether their products, data, and services can become part of an agent's execution path.

Discoverability, citability, and callability are not official Google categories. They are three optimization goals I am abstracting from a builder's perspective:

- Help people discover you.
- Help models cite you.
- Help agents understand and invoke your capabilities.

If a Search Agent needs to actively obtain product information, organize a task, and receive results, a product must expose its information, data, and capabilities in a more structured, stable way. Otherwise, even if the Search Agent wants to include the product in a task, it may be limited to reading or citing it, with no real connection to executable capabilities.

That is why I would not describe this change simply as a smarter search box. A more precise description is that Search is beginning to take on tasks.

## 02 · Four Layers of Change

The evolution of Agentic Search can be understood through four layers: input semantics, execution mode, the form of what is offered, and the interaction interface.

### The Input Layer: From Query to Task

Traditional search works primarily with a query: a single request for information. The system interprets the intent and returns a set of results.

Increasingly, however, inputs resemble task specifications. Users are not just asking what they want to know. They are describing what they want to accomplish.

The difference is one of structural complexity:

- A query corresponds to a short-lived information need.
- A task includes a goal, constraints, preferences, context, an output format, and a lifecycle.

Once Search starts accepting this kind of input, its responsibility shifts from understanding keywords to understanding task intent. The search box is becoming a task interface as well as a query interface.

### The Execution Layer: From a Single Response to Continuous Execution

Changes in input semantics drive changes in the way the system runs.

The basic unit of traditional Search is a single query:

```
query -> retrieve -> rank -> present
```

AI Search adds a synthesis layer:

```
query -> retrieve -> synthesize -> answer
```

Agentic Search takes a different form:

```
task -> plan -> monitor -> retrieve repeatedly -> synthesize -> notify -> act
```

The key difference is that the system moves from responding passively to actively planning and continuously monitoring.

It no longer works only when a user submits a query. It keeps observing external changes around a task, advancing it at an appropriate moment or asking the user for confirmation.

This also implies a change in product form. When a task is delegated to an agent, a product increasingly exists as a collection of capabilities that can be read, invoked, and written to, rather than only as a fixed interface.

### The Supply Layer: From Document to Tool Surface

If a Search Agent needs to interact with a page rather than merely read it, the page must answer a new question: what can be done here?

We can understand the progression this way:

- In the SEO era, the optimization target was discoverability: could the site be indexed correctly?
- In the GEO era, it expanded to citability: could a model understand, cite, and present the content?
- In the agentic era, callability is beginning to join the list: can capabilities be explicitly invoked?

The information a page or product needs to expose to an agent includes:

- The set of available actions.
- Input and output contracts.
- The current state.
- Invocation boundaries and confirmation mechanisms.
- Expected changes to external state.
- How failures are reported.

This is where experimental protocols such as WebMCP are valuable. They try to give webpages a structured way to express the boundaries of their own capabilities, so that agents do not have to rely entirely on guesses about the DOM, buttons, and screenshots.

This is still early, however. WebMCP is currently closer to a proposed standard and an early preview than to broadly deployed web infrastructure. For now, it is better understood as a directional signal: future webpages may need not only to make sense to people, but also to tell agents which actions can be performed safely and reliably.

### The Interaction Layer: From Results Page to Task Interface

Another easily underestimated change is that Search itself is beginning to acquire product-layer capabilities.

A traditional results page uses a stable presentation template. If Search takes on tasks, however, it cannot stop at listing results. What the user delegates is the achievement of a goal, not simply information retrieval.

The Search updates following Google I/O already point in this direction: Search can generate temporary interfaces such as comparison tables, charts, dashboards, trackers, and mini apps based on the task. These interfaces do more than display search results. They help users observe task status, compare options, and move decisions forward.

This reconnects retrieval, generation, state management, and interaction design. Search is evolving from a gateway that distributes traffic into a place to observe and coordinate the state of a task.

Many questions remain unresolved. When will users trust Search to complete a transaction? Which actions in shopping, ticket booking, reservations, and payments must be confirmed by a person? How should merchants and platforms divide responsibility? All of these involve boundaries across technology, protocols, commercial relationships, and user trust.

The shift in the system's role is nevertheless becoming clearer: Search is moving from helping you find information to helping you advance a task.

## 03 · What Builders Can Learn: Make Products Easier for Agents to Use

If Search is moving from an entry point for information to an entry point for tasks, builders need to think beyond how to appear in search results. They also need to consider whether an agent can consistently understand their product, invoke it reliably, and leave people able to verify the work and take over.

**First, information must be understandable, citable, and verifiable.**  
Content remains the foundation. The point is not to write as though you are addressing a model. It is to make the scope of the information clear, the expression consistent, and the sources traceable, reducing how much an agent has to guess while interpreting it.

**Second, data must be consumable in a structured form.**  
Prices, inventory, times, locations, specifications, permissions, and restrictions may once have seemed like details on a page. When an agent executes a task, they become the basis for judgment, comparison, and continuous tracking.

**Third, capabilities must be callable.**  
The question is not simply whether an API exists. It is whether action boundaries are explicit, inputs and outputs are stable, failures produce clear feedback, and the state before and after a call is observable.

**Fourth, interfaces must support verification and takeover.**  
An agent becoming a new actor does not mean people leave the product. Instead, people increasingly become verifiers and decision-makers: checking what the agent did, what it relied on, whether intervention is needed, and where to take over when necessary.

After GEO, therefore, the real optimization opportunity extends beyond “How do I get a model to cite me?” to “How do I help a Search Agent understand and invoke me, while letting people verify its work and take over?”

## 04 · Conclusion

When discussing GEO and SEO last year, the central concern was how content entered search systems and whether AI could cite it.

When discussing product design for agents later, the central concern was how to redistribute interface responsibilities when products acquired new kinds of readers and actors.

The Search updates following Google I/O now bring these two questions together.

From the product side, products need to be understandable and callable by agents, with ways for people to verify the results and take over.

From the search side, Google Search is evolving toward a more agentic form. It is beginning to gather information around tasks, organize state, track changes continuously, and, in some scenarios, connect to executable paths involving shopping, reservations, local services, and interactions with merchants.

The key question ahead may go beyond whether something can be seen or cited by AI. It also concerns whether Agentic Search tools can consistently understand and reliably connect to content, data, and services—and whether the product allows people to verify the work and take over when necessary.

## References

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
