# What Has Google Actually Been Doing Over the Past Year?

This was my second consecutive year at Google I/O Connect in Shanghai. This time, Xiaohongshu invited me to attend as part of its special guest group. It was also a good opportunity to take another look at a question:

**What has Google actually been doing over the past year?**

Judging only by the impression it made from the outside, Google did not have one especially concentrated breakout moment this year.

Gemini kept receiving updates, but it is hard to point to a release that immediately captured the entire industry's attention in the way certain versions of ChatGPT or Claude did. Meanwhile, Google's organizational changes and personnel moves appeared frequently in the news.

Yet reviewing its releases over the past year left me with almost the opposite impression:

**The issue was not that Google had done too little. It had done so much.**

WebMCP is trying to change how agents use webpages. WebGPU and Local AI are bringing more model inference into browsers and onto devices. Search is evolving toward agents, while Android is beginning to emphasize cross-app, proactive AI. Alongside these are Gemini Spark, enterprise agent platforms, TPUs, Gemma, AI glasses, and robotics.

Viewed individually, each sounds familiar. Put together, however, they are difficult to explain as a coherent whole.

![Image](https://mmbiz.qpic.cn/mmbiz_jpg/UGYuuWv5kZSRJD99zfCSVYEX5QTRIk6BsTiaQRkf0FZIuwhLloZw9fB5qto9NicDOsvS55YnR1yknz4RBQaWibjw8SwT8cQmEdicwwLlhWKLTaE/640?wx_fmt=jpeg&watermark=1&tp=webp&wxfrom=5&wx_lazy=1#imgIndex=0)

After doing some research, I began to consider a different angle:

**Perhaps the question is not whether Google has one sufficiently impressive individual offering, but whether we have been looking at it one offering at a time.**

If we only compare Gemini one-on-one with ChatGPT and Claude, Google can easily seem unfocused.

But zoom out a little, and a hazy outline begins to emerge:

**Google is trying to use AI to reconnect the Search, Chrome, Android, Gmail, Ads, Cloud, and hardware ecosystems it has accumulated over more than two decades.**

This article starts with a complete task and tries to place the seemingly scattered developments of the past year back into one picture, piece by piece.

As an observer with a technical background, I am reluctant to rush into declaring Google a winner or a loser. In an ecosystem this large, examining any single model or product node can easily distort the picture. On their own, many technologies look like a feature, an API, or a demo. Put them back into the whole, and we can better understand why they appeared at this particular moment and where they might go next.

This article primarily covers developments from August 2025 to August 2026. It relies mainly on official material from Google, Google DeepMind, Chrome, and Google Cloud, alongside regulatory documents and a small amount of external reporting.

## 01 · Start with a Complete Task, Not Google's Product Lines

One better way to understand Google is to temporarily set aside product names such as Gemini, Chrome, and Android, and first look at how a user task actually gets done.

For example:

> I am traveling to another city for a conference next week. Find me a hotel that is convenient for transportation, suitable for working, and within budget. Let me know if its price drops significantly, and plan the route from the airport to the venue as well.

Completing this task first requires understanding **what I want to do**. It also requires **context** such as the dates, budget, conference location, and departure city.

A sufficiently capable model needs to **understand, reason, and plan**, then search for information, compare options, use websites and apps, and keep watching for price changes. If it also needs to make the reservation, the task extends into transactions, payments, and after-sales service.

For all of this to become a product at scale, it also needs models, chips, and cloud infrastructure underneath, operating continuously with sufficient reliability and at a sufficiently low cost.

Looking back at Google's past year along this task chain, many developments previously scattered across different product lines begin to find their place.

## 02 · What Google Already Has: The Intent Layer

Return to the task above.

For AI to help me find a hotel and plan a route, the obvious first step is to know:

**What exactly do I want to do?**

This happens to be something Google has been working on for more than twenty years.

We tend to think of Search as an information retrieval system. From a business perspective, however, it is also an enormous entry point for user intent.

What do I want to know? Where do I want to go? What do I want to buy? What service am I looking for?

A vast amount of demand already reaches Google through Search, Maps, Shopping, and YouTube.

This is the first clear distinction between Google and a model company that began with a chatbot.

The latter first needs to cultivate a new habit:

> When you need something, ask AI first.

Google does not need to create an entirely new entry point for demand from scratch. A great many intentions involving what people want to know, where they want to go, what they want to buy, and what they want to do already arise within its products.

The most notable change in Search over the past year is that it has begun taking on longer user tasks.

At I/O 2026, Google announced that AI Mode had exceeded 1 billion monthly active users and made Gemini 3.5 Flash the default model for AI Mode globally. Search also announced information agents that can run in the background, alongside expanded generative interfaces and tool-calling capabilities. Google described this upgrade as the search box's biggest change in twenty-five years.

The previous chain roughly ended here:

> I have a question  
> → Search  
> → Find information

Google is now trying to extend it further:

> I have a goal  
> → AI helps me research it  
> → Compare options  
> → Make a plan  
> → Take action

In other words, Search is not only Google's largest gateway to information. It may also become its most important **Intent Layer** in the agent era.

## 03 · Google's Products Hold Different Parts of a User's Life, Providing More Personal Context

A single prompt is usually insufficient to complete a complex task on someone's behalf. Suppose I say:

> Find me a suitable hotel.

A model can certainly offer suggestions.

But if it also knows my conference dates, flight times, venue location, budget range, and which options I have already looked at recently, the results will be very different.

**This information may be scattered across Gmail, Calendar, Maps, Chrome, and different apps on my phone.**

Another notable set of developments at Google over the past year has involved allowing users, with their authorization, to bring more personal context from across products into AI.

Personal Intelligence has already entered AI Mode. Users can choose to connect Gmail and Google Photos, with Calendar also planned. At I/O 2026, Google said this capability was expanding to nearly 200 countries and territories and 98 languages, emphasizing that the connections are chosen and controlled by users.

Chrome offers another kind of context.

It knows what a user is browsing, which tabs are open, and which websites they have looked at recently. Android has access to state involving the device, apps, notifications, and location. Gemini in Chrome, first introduced at I/O 2025, added cross-tab understanding and connections to Google services such as Calendar, Maps, and YouTube in the following months.

What these services contribute is:

> The time, place, and personal circumstances in which a need arises.

## 04 · Gemini Is the Intelligence Layer Shared Across Google's Products

Break this task chain down for a moment:

Search receives the request.

Google's other products provide context.

Gemini is the layer responsible for **understanding, reasoning, planning, and deciding what to do next**.

Over the past year, it has become increasingly difficult to describe Gemini's evolution simply as a chat model getting better.

Gemini 2.5 Computer Use, released in October 2025, enabled the model to produce actions such as clicking, typing, and scrolling based on webpage screenshots and the current state. Antigravity, introduced in November, brought agents directly into the editor, terminal, and browser to autonomously plan, execute, and verify software tasks.

At I/O 2026, Google introduced Gemini Spark: a long-running agent on a dedicated Google Cloud virtual machine that can continue working in the background after the user closes their computer and connect to external tools through MCP.

There are many product names, but their capability progression can be condensed into one sequence:

> Understanding and reasoning  
> → Using tools  
> → Running continuously  
> → Observing results  
> → Replanning  
> → Completing tasks across products

At I/O 2026, Google explicitly called this stage the **agentic Gemini era**.

Within the larger picture, Gemini's role is therefore changing. It is beginning to become an **Intelligence Layer** shared across Google's products.

## 05 · How Does Recognized Intent Turn into Action?

WebMCP made a strong impression on me at Google I/O Connect this year.

Agents already have many ways to use websites today. They can read pages, click, and type like people, or invoke capabilities directly through structured interfaces such as APIs and MCP. WebMCP is one new attempt: letting websites proactively expose their capabilities in a form that is easier for agents to understand and call.

The protocol itself, however, is not the most interesting part.

The more interesting question is:

**If agents gradually become an important class of internet user, should websites begin designing for them too?**

In the past, SEO helped search engines understand and find a website more easily. In the future, merchants may also need to consider another question:

> **When an agent searches for services, compares options, or even completes a transaction for a user, can it understand what I offer and invoke it easily?**

It is too early to equate WebMCP with “SEO for the AI era,” but the underlying logic has something in common: when a new source of traffic appears, websites start adapting to it.

If agents initiate a large share of internet activity in the future, **being agent-ready may itself gradually become a new form of distribution capability**.

Google also occupies an unusual position here.

It has not only Gemini, but Chrome as well. This means that it is not merely building an agent that uses the web. It also has an opportunity to help define:

**How the future web should expose its capabilities to agents.**

It is still very early to say whether WebMCP will become a standard, but the signal already deserves attention:

**The web itself may be starting to be redesigned for agents.**

And once agents really can perform more actions for users, another question follows:

**If users stop clicking through search results and webpages one by one, what happens to Google's existing business chain?**

## 06 · If Search Really Becomes an Agent, What Happens to Google's Existing Business?

Google's search advertising business has long rested on a relatively stable path:

> A user develops a commercial need  
> → Searches  
> → Browses results and ads  
> → Clicks through to a website  
> → Completes a transaction

Agents may change this chain.

In early 2026, Google released the Universal Commerce Protocol, aiming to establish a common transaction language for agents, merchants, and payment services. At I/O 2026, it introduced Universal Cart, allowing users to place products from different merchants into a single cart within Google services such as Search and Gemini.

Google Marketing Live subsequently announced Conversational Discovery Ads, AI-powered Shopping Ads, and Business Agent for Leads, and further expanded the Direct Offers pilot launched earlier in the year.

Individually, these are new ad formats, shopping features, and protocols. Place them back into the complete chain, though, and I am more inclined to interpret them this way:

**As AI starts researching, comparing, recommending, and even purchasing on behalf of users, Google still wants to remain part of the transaction chain.**

> Search receives the need;  
> Google Apps provide context;  
> Gemini handles understanding and planning;  
> Chrome, Android, and WebMCP support execution;  
> Shopping, Cart, and payments handle transactions;  
> Ads then try to reconnect monetization.

## 07 · Beneath This Chain Lies a Less Visible Cost Problem

By this point, the upper layers of the task chain are largely connected.

But if all of this is to become a product serving billions, there is one unavoidable practical issue: **cost**.

Agents differ from ordinary chatbots in one important respect: they are expensive.

In a normal question-and-answer exchange, the interaction ends once the model generates its answer.

To finish a task, an agent may need multiple rounds of reasoning, searches, tool calls, result checks, and error correction. Long-running tasks may also require checking conditions again every few hours before deciding whether to act.

What Google therefore needs to optimize is **how much computation, time, and money it takes to complete an entire task**.

This is also why TPUs deserve a place in this article.

Google's eighth-generation TPUs adopted a two-chip approach for the first time: TPU 8t targets large-scale training, while TPU 8i targets low-latency inference and large volumes of agent workloads. Alphabet's June 2026 investor materials also disclosed that Gemini's serving cost fell by 78% in 2025.

These figures come from Google itself, but they at least suggest that agent inference efficiency and unit economics have become major priorities.

Beyond TPUs, Google is also preparing different locations and levels for computation.

Complex tasks can go to Gemini and Google Cloud.

Many frequent steps can use faster, cheaper Flash models.

Scenarios sensitive to privacy, latency, offline availability, or cost can move further down to Gemma, WebGPU, and on-device hardware.

## 08 · New Hardware Extends the Chain into More Places

Hardware such as phones, computers, cars, and glasses does not have to be understood as several separate storylines.

It is more like an expansion of the **surfaces** through which Gemini can obtain context, interact with users, and return task results.

A phone knows what its user is doing. A computer supports longer productivity tasks. Glasses may allow AI to move from understanding what is happening on a screen to understanding what the user is seeing.

At I/O 2026, Google announced smart glasses developed with partners including Samsung, Gentle Monster, and Warby Parker, with the first audio glasses planned for autumn 2026. Looking further ahead, Gemini Robotics ER 2 extends a similar agent abstraction into the physical world: the model handles high-level understanding and task planning, then delegates concrete actions to lower-level VLAs or robot control models.

All of these directions are still some distance from large-scale commercial success.

But they show that Google is continuing to expand the boundaries of what AI can perceive and act upon.

## 09 · Why Do We Still Not Experience Google as One Complete System?

This is where the problem lies.

The picture above appears to connect at the strategic level:

> Search receives the need,  
> Google Apps provide context,  
> Gemini handles understanding and planning,  
> Chrome, Android, and the web support execution,  
> Shopping, Ads, and payments handle transactions,  
> Cloud and TPUs make all of it scalable.

But **a strategy that connects does not mean users can already experience a complete system today**.

Many capabilities are still in testing, rolling out in stages, or restricted to particular regions and subscription tiers. The AI capabilities of Search, Gemini, Chrome, Android, and Cloud are also still developing within separate products.

Meanwhile, Google's most valuable advantages—Search, personal context, Android, Chrome, and its own commercial services—are precisely the areas that attract the most regulatory scrutiny. Regional differences in restrictions on data sharing, default entry points, third-party AI services, and self-preferencing mean that this picture may not ultimately be realized in the same way around the world.

Finally, there is a longstanding Google problem: **coordination**.

Google may have more pieces of the puzzle than almost any other AI company, but Search, Android, Chrome, Cloud, Ads, and DeepMind have their own product goals, release schedules, and commercial interests.

Having the pieces and actually assembling them into a simple, continuous user experience are two different things.

By this point in the article, I am therefore less inclined to give a simple answer to:

> Has Google fallen behind?

Gemini's frontier-model capabilities certainly matter. If its models lag for a long time, even a vast ecosystem cannot fully compensate.

But what may deserve more attention over the past year is that Google is taking a somewhat different path from companies focused purely on models:

**It is not just trying to build a better AI product. It is trying to use AI to reconnect the whole of Google, accumulated over more than twenty years.**

One final aside.

Back when I worked on big data, everyone talked about data silos and tried to connect scattered information so that systems could understand the business better.

In the AI era, however, this is beginning to apply ever more directly to individuals for the first time.

When a platform can use one intelligent entry point to connect the clues we leave in searches, emails, maps, browsers, devices, and even the physical world, we also become more transparent than ever before.

Would you be comfortable with that?
