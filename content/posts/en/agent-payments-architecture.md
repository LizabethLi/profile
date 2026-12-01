# When AI Has Its Own Wallet: The Architecture and Industry Competition Behind Agent-Driven Payments

One day, you may no longer need to click “Pay” yourself, or rely only on automatic billing rules configured in advance. An agent that understands your intent, knows your budget limits, and can independently invoke tools and services may do it for you. Within rules you have set, it could purchase data, call APIs, renew services, complete procurement, and even initiate large numbers of nearly invisible micropayments between machines. If that day arrives, the payments industry will face more than a new payment method. It will face a new kind of transaction executor.

In my first few years after graduation, I worked in bank-card payments before moving into internet payments serving more than a billion customers. That range of experience taught me early on that payment is never simply the act of “sending money.” Behind it lies a vast, intricate, and fascinating system of payment rails, accounts, authorization mechanisms, risk controls, clearing and settlement networks, and trust built over many years.

That is also why I feel so strongly that once agents truly enter the payment system, they will amplify its complexity, vitality, and possibilities. **What is exciting is that we may be standing at the point where this change begins.**

**That is what this article explores.**

Imagine the following scenario.

It is three in the morning, and you are asleep. In the background on your computer, an AI agent assigned an “industry competitor analysis” task is working quietly. It collects research reports, financial statements, prospectuses, web data, and database interfaces from around the world. Suddenly, it hits a wall: a high-value commercial database charges per use, with prices fluctuating according to real-time supply and demand. It does not accept the traditional model of creating an account, linking a card, and subscribing.

The agent does not wake you with an email or stop to wait for your credit-card details. It first reads the policy file you configured locally:

_“Remaining research budget: $50. Maximum cost per call: $0.05. Academic, data, or analytical services only. Any amount above these thresholds must fall back to human confirmation.”_

After confirming that the request is within these boundaries, it contacts the server. Instead of returning the data immediately, the server sends a `402 Payment Required` response with payment requirements. The agent invokes its payment module, makes a tiny programmatic payment using stablecoins or other programmable funds, receives verifiable proof of payment, and continues collecting data, integrating its analysis, and generating the report.

When you open your computer the next morning, a completed, in-depth report is waiting. In the background, there is also a machine-micropayment statement. Each amount is small, but its destination, purpose, payment conditions, and time are traceable. More importantly, the money was not “spent however the AI wanted.” The agent acted within the budget, purpose, and risk boundaries you defined in advance.

This is not science fiction, nor merely a distant demonstration in a white paper. Visa, Mastercard, Coinbase, and Stripe have all publicly entered this area, although their offerings are at different stages of maturity. Visa has released product and protocol frameworks for AI commerce. Mastercard has launched Agent Pay and begun announcing progress on real transactions. Coinbase has publicly launched x402. Stripe's agentic commerce offering remains in private preview.

## 01 · A Gradual Awakening: When the Payment Actor Is No Longer Human

If you are an engineer, architect, or someone who has worked on payment systems, your first question might be: how is this different from writing a cron job and linking a credit card for automatic billing?

Looking at it only through that lens misses the core of the change.

**Agent payments do not mean “AI owns its own money,” and they are not automatic billing in the traditional sense.**

Traditional automated payments—SaaS subscriptions, advertising spend, usage-based cloud billing, and direct debits—are fundamentally based on static rules. The timing, amount, and merchant are often fixed in advance. The system executes; it does not make judgments.

The underlying logic of agent-driven payments is different. What it actually means is this:

**A user first authorizes an agent to initiate payments on their behalf, or on behalf of an enterprise, within defined boundaries. The agent then makes dynamic decisions in context and completes transactions over rails recognized by the payment system.**

“Dynamic decisions” is crucial here. It is not simply a monthly charge of $19.9. The agent must compare suppliers, understand user intent, weigh budgets and rules, and decide when to buy, whom to buy from, how much to buy, and whether to fall back to human confirmation. In introducing Intelligent Commerce, Visa already positioned AI agents as helping users discover, compare, and purchase. Mastercard's Agent Pay roadmap has repeatedly emphasized trusted agents, consumer control, and agentic tokens. In 2026, it added Verifiable Intent as a trust layer for agentic commerce.

The fundamental change, then, is not a new payment tool. It is this:

**The actors in payment networks are expanding from “people alone” to “people plus intelligent agents authorized by people.”** Visa has publicly stated that one of the central problems in agent-driven commerce is helping merchants distinguish trusted agents from malicious bots. Mastercard has likewise described Agent Pay as infrastructure that preserves trust, security, and control for consumers, merchants, and issuers in the AI era.

Why is this emerging now? At least two forces are driving it simultaneously.

First, **agents' capabilities are approaching a complete transaction loop**. AI has long been able to do more than chat. It can search, compare, filter, summarize, plan, and recommend. Once it moves from “help me look into this” to “take care of this for me,” payment becomes unavoidable.

Second, **the things being purchased are themselves becoming more granular and programmatic**. Many future payments will not correspond to a complete product, but to an API call, a data access, a model inference, a slice of GPU time, a piece of paid content, or a real-time market feed. These are precisely the scenarios Coinbase emphasizes with x402. It addresses how APIs, websites, and AI agents can exchange value natively, rather than simply how an AI can check out a pair of shoes.

As machines purchasing machine services becomes a reality, traditional payment infrastructure begins to feel increasingly awkward. The industry is not waiting for a perfect, unified end state. It has begun rebuilding the foundations along several very different architectural paths.

## 02 · Four Architectural Philosophies for Keeping Agents Under Control

If you break agent payments down, the truly difficult part has never been sending the money.

The hardest questions are four others:  
Who authorizes it?  
Who is responsible?  
Who audits it?  
Who provides recourse when something goes wrong?

Existing approaches can be grouped into roughly four typical architectures. On the surface, they all enable “agent payments,” but their underlying philosophies are very different.

### Architecture One: The Card-Network Approach—Trusted-Agent Checkout

**Core idea: Keep the basic structure of the existing global card-payment network and add the ability for agents to initiate transactions as controlled proxies within it.**

This is currently the clearest and most practical path for Visa and Mastercard.

Here, an agent is not a script floating outside the payment network. It is a new transaction participant that must be identified, verified, and constrained. When Mastercard launched Agent Pay in 2025, it explicitly referred to its Agentic Payments Program, Agentic Tokens, Payment Passkeys, and programmable payments, with the aim of maintaining trust, control, and security in AI scenarios. By the end of 2025, it announced the expansion of Agent Pay to Latin America and the Caribbean. In March 2026, it announced live transactions in the region and more explicitly incorporated Verifiable Intent as a trust layer.

Visa launched Visa Intelligent Commerce and subsequently the Trusted Agent Protocol. Its central aim is to help merchants identify legitimate agents and verify their intent, turning automated traffic that might otherwise be blocked as bots into merchant-recognized entry points for agentic commerce.

The benefits are clear.

Its biggest advantage is **compatibility with existing merchants and issuers**. Merchants do not have to rebuild checkout, and banks do not have to rebuild clearing and settlement networks. Decades of consumer protection, dispute resolution, chargebacks, risk controls, and tokenization can be retained. This makes it a natural fit for consumer-oriented agent payments: booking flights and hotels, purchasing goods, renewing services, or eventually completing in-context checkout inside an AI agent.

Its limitations are equally clear.

**It is not well suited to high-frequency, extremely low-value, machine-native micropayments.**  
This is not merely because card networks cannot subdivide transactions finely enough. Their economic structure, underlying logic, and risk models were not designed for this scenario.

First, card networks have a fixed and substantial cost structure. Interchange fees, network fees, acquiring fees, compliance costs, and fraud costs can make sense for human purchases of tens or hundreds of dollars. For payments of $0.01 or $0.001, they become highly uneconomical.

Second, card networks assume relatively heavyweight authorization and consumer-protection mechanisms. These matter for high-value purchases and human users, but can impose a significant burden on programmatic calls between machines occurring dozens or hundreds of times per second. Chargebacks, in particular, are a protection in consumer commerce but could become an enormous processing cost in machine micropayments.

Third, card-payment risk management is accustomed to asking whether a cardholder appears to be the legitimate owner or whether a transaction looks fraudulent. With agent payments, especially micropayments, the questions become whether these 100,000 small calls belong to a legitimate task, whether the agent has exceeded its authority, or whether a malfunctioning model is making repeated purchases. This is a shift from individual-transaction risk toward continuous-behavior risk.

This path is therefore much like **issuing an agent a tightly constrained, identifiable, and traceable virtual supplementary card**.

### Architecture Two: Internet-Native Micropayments—Payment at the Protocol Layer

**Core idea: Make payment a direct part of internet protocols.**

This is one of the most exciting paths for technology enthusiasts and infrastructure teams, because it seeks to bypass much of the legacy baggage of traditional payments.

The HTTP status code `402 Payment Required` has existed for a long time, but for years it was little more than a number reserved for the future. MDN still describes it as nonstandard and reserved for future use, noting that it was originally intended for digital cash or micropayment systems, but never acquired a unified standard usage. The value of x402 is that it brings this long-dormant status code back into mainstream developers' attention and offers an open payment implementation oriented toward APIs, applications, and AI agents.

In an architecture such as x402, the flow becomes:

1. An agent sends a request to an API or website.
2. The server returns `402 Payment Required`, together with payment requirements.
3. The agent or client submits a payment payload according to those requirements.
4. The server verifies it directly, or uses a facilitator for verification and settlement.
5. After successful verification, the content or response is delivered.

Coinbase's official documentation explicitly positions it as a protocol that lets servers charge directly for APIs and digital content, allowing people and machines to pay programmatically for resources without accounts, sessions, or complex authentication.

Why is this approach exciting?

Because it is particularly well suited to a new payment world: machines buying machine services, rather than people buying from people.

For example, an agent might purchase:

- A database query.
- A model inference.
- A real-time market-data stream.
- A high-quality image generation.
- A web-scraping service.
- A paid research-paper analysis.

The advantages are clear.  
**It naturally supports high-frequency, small-value billing per call, per result, or per request.**  
No account.  
No manual forms.  
No registration followed by subscription.  
Payment becomes as natural as the network request itself.

But it faces several hard barriers.

The first is **ecosystem network effects**.  
A payment protocol does not become usable merely because someone defines it. Service providers, wallets, gateways, development frameworks, agent runtimes, clearing systems, and reporting systems must be willing to support it. x402 is moving quickly, but it is still transitioning from concept to ecosystem development.

The second is **insufficient consumer protection**.  
This architecture is elegant for machines purchasing machine services. Once it enters scenarios where an agent buys things for a person, however, complexity rises immediately. What if the agent misunderstands? What if the merchant fails to deliver? What if the user changes their mind? Traditional card systems have decades of dispute and chargeback mechanisms; protocol-based micropayments are far less mature in this respect.

The third is that **an elegant protocol does not make compliance disappear**.  
Coinbase's official documentation also refers to built-in compliance, KYT, and related screening. This demonstrates that even highly programmatic payments cannot avoid longstanding issues such as AML, address screening, and cross-border compliance.

This path is therefore about **giving the network request itself a payment capability**.

### Architecture Three: Constraining Funds in Advance—Programmable Money and Subwallets

**Core idea: Rather than teaching an agent restraint, give it inherently limited access to funds.**

This is one of the most easily overlooked paths, but a particularly important one over the long term.

When people hear about agent payments, they immediately think about how to let an agent pay. This third approach asks a different question:

**Why should an agent directly access one large wallet with unrestricted permissions?**

From a payment-risk perspective, that is dangerous. A more reasonable approach is to divide the funds, create layers, and attach rules first.

That is the idea behind subwallets and programmable funds.

The 2021 digital renminbi white paper mainly set out its design framework and objectives. It was in subsequent pilots that the digital renminbi's smart-contract capabilities were gradually applied more explicitly to particular scenarios. The idea is not to turn every unit of money into a blockchain smart contract. It is that funds can carry boundaries and conditions, execute automatically according to predefined rules, or be divided into smaller units for different purposes.

Think of it this way.

You have a main account containing all your money. But you do not give an agent full access to it.

Instead, you create a few smaller wallets:

- One for a research agent, which can buy only databases and APIs.
- One for a travel agent, which can buy only flights and hotels.
- One for a procurement agent, which can buy only office software and cloud resources.

Each subwallet can have its own rules:

- Budget limits.
- Per-transaction limits.
- Merchant allowlists.
- Category allowlists.
- Time windows.
- Conditions that must be met.
- Fallback logic when limits are exceeded.

Even if the agent makes a mistake, it can operate only within this small pool of money. It does not expose the entire main account.

The benefit is that risk controls move earlier in the process. Many systems previously allowed money to move first, then applied risk management, auditing, and dispute resolution afterward. Programmable funds follow a different logic: **put boundaries around the money before letting an agent move it**.

This is particularly suitable for several kinds of scenario.

The first is enterprise budgets. A company might allow a procurement agent to buy office software automatically, but prohibit other purchases.

The second is high-risk automation. You might be happy for an agent to purchase research data automatically, while having no intention of giving it every payment permission you hold.

The third is a future multi-agent environment. When a person or company has multiple agents, assigning different funding boundaries by task will be far safer than one shared wallet with a single, blanket authorization.

The difficulty is also clear. The underlying financial system must support this granularity of control. Adding a configuration file at the application layer cannot fully solve it. Account systems, wallet systems, and sometimes deeper financial infrastructure need to cooperate. That is why systems such as the digital renminbi, which emphasize programmability and subwallets, are particularly instructive here.

The central idea of the third architecture is therefore: **do not depend on a more self-disciplined agent; give the money boundaries of its own**.

### Architecture Four: Constraining Governance in Advance—An Authorization-Proxy Layer

**Core idea: Rather than letting an agent interact directly with payment, place a supervisory operating system in front of it.**

If the third architecture puts a cage around the money, the fourth puts a cage around the process.

The funds themselves need not be strongly programmable, but every payment must pass through a unified authorization and governance system before it happens.

Think of it as a central control layer for agent payments. It typically handles many responsibilities:

- Verifying that the user has granted authorization.
- Determining whether the payment is within budget.
- Checking merchant and category allowlists.
- Deciding whether an additional confirmation is needed.
- Recording tamper-resistant audit logs.
- Assigning different permissions to different agents.
- Routing payments onto different rails according to the scenario.

Visa's Trusted Agent Protocol, and Mastercard's repeated emphasis on consumer consent and verifiable intent, are essentially building this layer. Visa wants merchants to distinguish legitimate agents from malicious bots and verify whether they are acting within the user's approval. Mastercard wants agents to do more than place orders: issuers, merchants, and payment networks must be able to see their identity, intent, and permissions.

Why does this layer matter?

Because in real deployments, the hardest question is not how to pay, but whether a particular payment should happen at all.

Suppose you have a travel agent. It has found a hotel and is ready to pay.

The critical questions are:

- Has the business trip been approved?
- Is the hotel a merchant permitted by the company?
- Does its price exceed the policy limit?
- Is the budget almost exhausted?
- Should a manager confirm again?
- Should payment use a company card, an employee advance, or a corporate account?

None of these questions can be answered by the payment rail itself. They concern governance, permissions, chains of responsibility, and auditing.

The greatest value of the authorization-proxy layer is therefore not a higher payment success rate. It is this:

**Every agent payment becomes an action with a reason, boundaries, and a record.**

It is particularly suited to:

- Environments where multiple payment rails coexist.
- Enterprise procurement and travel.
- Scenarios with demanding audit requirements.
- Systems that need separate permissions for multiple agents.
- Financial or B2B scenarios where responsibility and liability are particularly sensitive.

The cost is clear too. This is not a simple feature, but a complex permissions and policy system. Who writes the rules? How are they updated? What happens when rules conflict? How are logs retained? How can the policy system avoid slowing the experience? None of these questions is simple.

The keyword for this fourth architecture is **governance**.

## 03 · The Real Industry Contest Is over Who Defines the Trust Layer

Seen together, these four architectures show that the industry's competitive focus is more than which company launches an AI shopping assistant first.

The real question is:

**Who defines the foundations of trust, authorization, and value exchange in the agent era?**

Visa and Mastercard want to do more than connect payment functionality. They want to retain the ability to define trusted transaction entry points and determine who is accepted by merchants globally.

Another camp, represented by Coinbase and x402, aims to bypass some of traditional payments' legacy constraints and make payment an internet protocol, allowing value to flow like data packets.

The digital renminbi, programmable funds, and subwallet approaches point to a third possibility: future change may affect more than the payment entry point. **Money itself may be redesigned into a form better suited to the machine era.**

Platform players such as Stripe are filling in the middle layer, assembling merchant relationships, shared payment credentials, and checkout embedded in AI agents. Its public offering is currently an agentic commerce private preview and Shared Payment Tokens, rather than a fully open end state for machine micropayments. Even so, this makes clear that payment platforms intend to participate.

## 04 · Hard Problems for Researchers and Architects

### Challenge One: Privacy, Auditability, and Performance Pull in Different Directions

Once payment moves from a person clicking once to an agent making hundreds or thousands of calls per second, the system enters a new trilemma.

You want to protect commercial privacy, so the entire network cannot see which data your agent purchases or which models it accesses. You also want evidence to remain available for internal risk management, finance, regulators, and subsequent disputes. At the same time, the system must be fast enough that cryptography and verification do not make it unusable.

BIS Working Paper No. 1242, published in 2025, addresses this directly. It systematically reviews privacy-enhancing technologies in digital payments and identifies real trade-offs among privacy, auditability, and performance. “Hard privacy” approaches such as zero-knowledge proofs and multiparty computation have considerable potential, but still impose computational costs and performance pressures. In practice, governance is therefore more likely to combine hard and soft privacy.

In other words, future agent-payment systems probably will not solve everything with one perfectly elegant cryptographic technique. They will rely partly on cryptographic proofs, partly on institutional arrangements and access controls, and partly on minimizing data retention and designing for accountability.

### Challenge Two: AML and Sanctions Screening at Machine Speed

Much existing financial-compliance logic is still built around the speed of human transactions. In agent payments, transactions may be far more frequent and their paths more complex.

This is especially true when stablecoins, unhosted wallets, cross-border payments, and programmatic routing come together. Traditional approaches based on manual sampling and delayed review will struggle. FATF's targeted report on stablecoins and unhosted wallets, published in March 2026, explicitly highlighted illicit-finance risks associated with P2P stablecoin transactions through unhosted wallets and called for stronger controls by countries and the private sector.

Future agent-payment gateways therefore cannot be just convenient SDKs. They must also be low-latency policy-enforcement systems. AML, KYT, sanctions screening, restrictions on the use of funds, and geographical limits will increasingly need to behave like code, rather than manually processed forms.

### Challenge Three: Systemic Risk and Homogeneous Strategies

Another frequently underestimated problem is that large numbers of agents may use similar large models, optimization objectives, and routing logic.

If they all seek the lowest cost, fastest execution, and best returns, they may converge on the same rail, asset class, or group of service providers at the same moment. This could bring problems familiar from financial markets—crowded trades, liquidity runs, and correlated false triggers—into payment infrastructure.

A mature agent-payment system will therefore need more than the ability to pay. It will also require:

- Rate limits.
- Strategy diversity.
- Risk isolation.
- Circuit breakers.
- Fallbacks for abnormal behavior.
- Multiple layers of budget caps.

There are still no standard answers here. What is clear is that once agents become formal payment participants, payment systems can no longer treat them as ordinary automation scripts.

## 05 · How Will This Be Deployed?

### Near Term: Controlled Authorization and Low-Dispute Scenarios Will Scale First

The first successful scenarios will probably not involve AI spending entirely on your behalf. They will involve explicit budgets, clear authorization, and relatively low dispute costs: purchasing API calls, paying per use for data services, recurring procurement from known merchants, enterprise spending within defined limits, and in-context checkout in AI interfaces.

Public industry progress is moving in this direction. Visa has disclosed hundreds of controlled, agent-initiated transactions. Mastercard has announced live or authenticated agentic transactions in several regions. Stripe's agentic commerce remains in private preview. This suggests that the first scenarios to gain volume will have clear permission boundaries, controllable limits, and relatively straightforward accountability when something goes wrong—not unlimited AI consumer spending.

### Medium Term: Consumer Purchases on Behalf of People and Capability Purchases Between Machines Will Follow Different Needs

Over the next few years, I expect the market to develop around two different sets of needs.

One is delegated consumer payment on behalf of people. Its concerns are merchant acceptance, identity verification, consumer protection, dispute resolution, and authorization chains. The central question is whether AI can safely complete purchases for people under their authorization.

The other is payment for capabilities between machines. Its concerns are high frequency, low value, low friction, and per-call billing. The central question is whether machines can exchange value as naturally as they send requests.

These paths need not become completely separate. Visa explicitly states that the Trusted Agent Protocol should complement other protocols and that it is collaborating with Coinbase on x402 interoperability. This suggests a future in which needs are differentiated, rather than one in which the underlying rails split entirely. The two paths serve different worlds, but may gradually converge at the protocol and infrastructure levels.

### Long Term: Payment for Machine Capabilities Will Increasingly Resemble a Protocol-Layer Function

Following the currently public roadmaps, the most interesting long-term change may be more than whether AI can place orders for you. It may be whether payment becomes a foundational capability within interactions between systems.

This trend is already visible when machines buy machine capabilities. x402 embeds payment in the HTTP request flow so that APIs, applications, and AI agents can exchange value per call. Visa's Trusted Agent Protocol also builds on existing web infrastructure and HTTP message signatures, aiming to bring agent identity, intent, and payment capabilities into standardized communication. If this trajectory continues, some types of payment may recede into the background of systems, much like permission checks, identity verification, or API tokens.

The more realistic picture, however, is not that all payments become completely invisible like TCP/IP. In consumer-facing payments, the layers of authorization, risk management, disputes, and liability may actually grow more substantial. Rather than payment disappearing as a whole, the machine-to-machine layer may become increasingly protocol-based, while the human-facing layer retains stronger governance, protection, and accountability structures.

## 06 · The Final Question Is Not Whether AI Will Spend Money, but What Trust People Are Prepared to Give It

For people working in payments, I would suggest understanding this change in three successive layers.

First, **it is not about giving AI money. It is about letting AI move your money within the scope you approve**.

Second, **it is not ordinary automatic billing. It is authorized execution that incorporates judgment, context, and policy boundaries**.

Third, **it is not an isolated product. It is an infrastructure transformation that will rewrite payment authorization, risk management, clearing and settlement, auditing, and consumer protection**.

Over a longer time horizon, the change is therefore more than a wallet attaching itself to an agent. The visible form of money and payment is gradually shifting from a front-stage action people can see to a background protocol between machine systems.

When AI can independently retrieve data, purchase models, rent compute, invoke services, arrange logistics, and complete settlement, payment will increasingly resemble a parameter hidden in the background. Users will see it less often, yet it will permeate every interaction between machines.

At that point, payment may truly recede behind the scenes like today's TCP/IP, becoming invisible but ubiquitous digital infrastructure. Right now, Visa, Mastercard, Coinbase, Stripe, and the deeper systems of programmable and digital money are all competing to define the same question: in the agent era, who writes the underlying grammar for how value flows between machines?

## References

- **Find and buy with AI: Visa unveils new era of commerce**  
  https://corporate.visa.com/en/sites/visa-perspectives/newsroom/product-drop-intelligent-commerce.html

- **Visa Introduces Trusted Agent Protocol: An Ecosystem-Led Framework for AI Commerce**  
  https://investor.visa.com/news/news-details/2025/Visa-Introduces-Trusted-Agent-Protocol-An-Ecosystem-Led-Framework-for-AI-Commerce/

- **Getting Started with Visa's Trusted Agent Protocol**  
  https://developer.visa.com/capabilities/trusted-agent-protocol/docs

- **Trusted Agent Protocol**  
  https://developer.visa.com/capabilities/trusted-agent-protocol/overview

- **402 Payment Required - HTTP | MDN**  
  https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/402

- **Visa Opens the Door to AI-Driven Shopping for Businesses Worldwide**  
  https://usa.visa.com/about-visa/newsroom/press-releases.releaseId.22276.html

- **Privacy-enhancing technologies for digital payments: mapping the landscape**  
  https://www.bis.org/publ/work1242.htm

- **Targeted report on Stablecoins and Unhosted Wallets - Peer-to-Peer Transactions**  
  https://www.fatf-gafi.org/en/publications/Virtualassets/targeted-report-stablecoins-unhosted-wallets.html

- **Agentic commerce | Stripe Documentation**  
  https://docs.stripe.com/agentic-commerce

- **Shared payment tokens | Stripe Documentation**  
  https://docs.stripe.com/agentic-commerce/concepts/shared-payment-tokens

- **What is agentic commerce? A guide to getting started | Stripe**  
  https://stripe.com/guides/agentic-commerce

- **Enable Agentic Commerce for Your Business | Stripe**  
  https://stripe.com/use-cases/agentic-commerce
