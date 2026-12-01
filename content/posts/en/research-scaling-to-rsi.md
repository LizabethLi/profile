# From Research Scaling to RSI: Can AI Find a “Divine Move”? A Close Reading of Two OpenAI Essays—Is AI Research Multiplying Experiments or Reshaping Judgment?

Note: This is my original article, first published by Research AI+. After it came out, I discussed the questions it raises with many researchers and received a lot of positive feedback. I am sharing the full text here. Thank you for reading, and I would love to keep the conversation going =D

> _In Go, a “divine move” usually refers to an exceptionally rare move that defies conventional judgment yet can change the entire position, or even change how people understand the game._

On September 6, OpenAI published two essays about AI research on the same day.

One, “Research acceleration: The view inside OpenAI,” describes how AI has already entered OpenAI's internal research process. The other, “An Alien Mind,” by its chief scientist Jakub Pachocki, asks a longer-term question: if AI becomes increasingly involved in developing the next generation of AI, where will that path ultimately lead?

They make for a fascinating pair. AI used to be the object of research. In the accounts these essays provide, it has begun participating in the creation of the next generation of AI.

OpenAI's internal figures are striking. At the beginning of 2026, the median researcher ranked by agent usage still used coding agents only to a limited extent. By mid-August, agents were part of their daily workflows. Normalized to a standard eight-hour workday, agent runtime across the research organization had reached 3.1 agent-workdays for every human workday. Researchers were submitting more code, running more experiments, and delegating tasks that were becoming longer and more complex.

At the same time, OpenAI itself is cautious about these numbers. A 3.1-fold amount of agent runtime clearly cannot be translated directly into “3.1 times as much research progress.” Research is a long chain, and any stage that has not been automated can become a new bottleneck. In particular, high-level planning still makes up only a tiny share of agent output. That means humans remain primarily responsible for setting research priorities, deciding which ideas and results merit further work, and determining when to scale, pause, or deploy.

OpenAI says it has achieved its earlier goal of an “automated research intern”: AI can complete well-defined research tasks under human guidance, including work that might previously have taken a skilled researcher several days. A true “automated AI researcher” remains a more distant goal.

We should pay attention to that distinction. What is clearly being scaled today is the bandwidth for **doing research**. **Deciding what to research** is still far from being automated to the same extent.

This makes me think that the question worth discussing has expanded beyond scaling laws in the traditional sense. Over the past few years, we have repeatedly tested whether model performance can continue to improve predictably as model size, training data, and training compute increase. Now another question is emerging: **can research itself be scaled?**

## From scaling intelligence to scaling research

The basic relationship in AI development used to be: Human Research → Better AI. People proposed algorithms, built systems, designed experiments, and trained models, producing the next generation of more capable AI. As AI enters the research process, that relationship is gradually becoming: Better AI → More / Better Research → Better AI.

Pachocki's assessment in “An Alien Mind” is that, if current capability progress continues, AI will increasingly drive its own development over the next few years. Automated AI research can itself be understood as a more aggressive way of “using compute to scale intelligence.” Recursive self-improvement is consequently moving from a distant hypothesis into practical discussion.

But before we reach RSI, there is a more basic question: **can increasing the resources devoted to the research process produce research progress as reliably as increasing training compute?**

A concept needs to be unpacked first. Training compute is relatively easy to define, but the inputs to research are not a single variable. Human researcher time is a resource; an agent's inference budget is a resource; the compute used to run experiments and train models is also a resource. Evaluation budgets, concurrent execution capacity, and experimental infrastructure all affect final research throughput as well. More precisely, then, we are not dealing with an already well-defined quantity called “research compute,” but with an entire set of **research resources / research budget**. Machine-side computation can certainly still be called research compute, but it is not the whole picture.

What OpenAI can currently measure are proxies such as agent runtime, agent-workdays, experiment counts, code volume, and task complexity. We do not yet know the functional relationship between those proxies and actual research progress.

The evidence so far also suggests that what AI scales first is not some abstract form of “scientific wisdom,” but something that has always been scarce in research: **the breadth of exploration**.

## AI first changes how much research can run concurrently

Human research has a very physical limitation: it is difficult to do it truly in parallel. A researcher can think of many questions at once, but turning a hypothesis into code, setting up an experiment, running it, debugging it, analyzing the results, and deciding what to do next all take time. Often, the problem is not a complete absence of ideas. It is the lack of time to seriously test every one of them.

This is the first constraint that begins to loosen when AI enters the research process. We can already see researchers running more agents simultaneously and delegating longer tasks. Take that one step further: if a researcher can reliably run dozens of agents or more at the same time, a previously sequential research process could expand on a large scale. One agent could implement a new architecture, another fill gaps in evaluation, several run ablations in parallel, and others investigate experimental anomalies. If the system further develops stronger hypothesis-generation and planning capabilities, different agents could also pursue different hypotheses independently.

The original pattern is roughly Idea → Experiment → Result → Next Idea. A theoretical alternative could become: One Idea → Many Experimental Paths → Filter Results → Open Up More Paths in the Next Round.

This does not necessarily amount to directionless brute force. Models already contain substantial knowledge and priors. They can judge which paths are worth trying, change strategy in response to intermediate results, and use critique among multiple agents to rule out some obviously unproductive directions. Google and other organizations have begun demonstrating early forms of such systems, with different agents generating, discussing, ranking, and iterating on hypotheses. At least based on the data OpenAI published this time, however, we cannot yet say that massively parallel hypothesis search has actually been achieved. A more precise statement is that large-scale concurrent research execution is opening up the possibility of massively parallel hypothesis search.

The potential of this change should not be underestimated. Some research achievements we previously attributed to “intuition” may, when unpacked, be less mysterious than they appear. The underlying constraint may simply have been an insufficient search budget. A researcher can seriously test only a finite number of directions over a lifetime. After ten approaches fail in one area, they may have no choice but to move away from it for a while. If AI can try a large number of variations at a much lower marginal cost, some things once described as “something nobody thought of” may turn out to have been “something nobody had the time to try.”

But “nobody thought of it” actually covers two very different situations. In the first, the problem is known, but the solution has not been found. In the second, researchers have not even realized that the real problem lies somewhere other than where they have been looking. The first is well suited to being addressed through research width. The second begins to approach what I understand as a “divine move” in research.

## A “divine move” means more than searching ten thousand additional paths

A “divine move” in Go is memorable. The interesting question is not how many more variations a machine calculates than a human, but whether it can enter regions that existing human experience assigns an extremely low probability.

The same applies to research. If everyone is optimizing a benchmark and AI finds an untried combination of parameters that improves the score by another 3%, that is certainly progress. But a more interesting case is when everyone thinks a direction is no longer worth pursuing, yet AI decides it still merits resources; when everyone treats a result as experimental noise, yet AI decides to keep following the anomaly; or when it discovers that two problems discussed in entirely separate fields for decades may share an underlying structure. It might go further still and ask: Why are we continuing to optimize this benchmark? Was the problem formulated incorrectly from the outset?

The nature of the work is beginning to change here. It is no longer simply “searching more within a given search space.” It is changing the search distribution: which regions deserve more resources, which paths should take priority, and what evidence is sufficient to change direction. In more extreme cases, it may even redefine the search space itself.

That is why I think the real test of a “divine move” is not whether AI has a sufficiently large search budget, but whether it can form, update, and ultimately improve its own **research prior**.

If we treat the research process as a search, width determines “how much can be tried,” while judgment determines “where to look first.” These are very different things. Ten thousand agents with highly similar priors may look like ten thousand researchers, yet they could simply be searching the same region more diligently. Research width can be amplified directly through concurrency. Whether research judgment can grow in the same way is much less obvious.

## A researcher who thinks for ten minutes may really have been thinking for ten years

If judgment determines “where to search next,” a natural question is: where does this research prior come from?

For human researchers, much of it is compressed from a long research trajectory. A senior researcher might hear an experimental result at a group meeting, fall silent for ten minutes, and then say: “Wait—have we been approaching this entire direction backward?” On the surface, the judgment took ten minutes. Behind those ten minutes, however, might lie a failed project from ten years ago, a similar phenomenon encountered five years ago, a paper read last month, and a conversation with a researcher in another field. It may even draw on things that seemed completely useless at the time: a novel, a film, a trip, or something with no apparent connection to the current research can leave behind an abstraction. Years later, when another problem arises, two things that once seemed very distant suddenly match at a structural level.

It is easy to drift here toward a romantic claim: humans have lives, and therefore possess inspiration that AI can never acquire. That claim is not necessarily wrong, but it may miss the key point. Papers, books, historical material, and knowledge of mathematics, physics, and biology can all enter the context available to AI through training, retrieval, and tools. Looking only at the scope of accessible information, saying that “AI has no research history” is not entirely accurate. Whether that information can truly develop into inspiration or intuition is a separate question, and one we do not yet have an answer to. So perhaps the better question is not whether AI has a history, but **whether possessing a history is the same as being changed by it**.

## Scientific literature, research trajectory, and research prior are different things

I think at least three layers need to be distinguished here.

The first is **scientific literature**. Papers, books, and publicly available experimental results record the knowledge that the academic community ultimately retains. In a sense, this is certainly research history.

The second is **research trajectory**. Anyone who has done research knows that the final paper and the research process that actually occurred are often different things. The paper may ultimately present a beautiful sequence: Hypothesis → Method → Experiment → Result → Conclusion. The real process might have been: try A and fail; suspect B is the problem and change B; discover a data problem and redo A; encounter C by chance; suddenly realize the earlier understanding of B may have been wrong; try D, which also fails; and only after a long detour arrive at E, which looks perfectly logical in the paper.

Much of what actually happened has disappeared by the time the paper is published. Failed but unpublished directions, why they were abandoned, which anomaly was initially ignored, which result changed the researcher's understanding of the whole problem, or which chance conversation produced an idea—these are all difficult to capture fully in the scientific literature.

The third is **research prior**, or more precisely, research policy. After going through those experiences, what will you try first when you face a new problem? Which results will make you alert? When will you decide that further optimization no longer makes sense? When is an anomaly worth pursuing for three months? Have past experiences genuinely changed how you allocate attention and search budget today?

This is the central distinction. Knowing that a direction failed ten years ago is not inherently equivalent to developing an intuition that “something may be wrong here” after experiencing a series of failures. The real value of research history lies not only in whether it can be retrieved, but in whether it ultimately becomes: History → Updated Research Prior.

## Memory is not experience, and experience is not judgment

This is also the step most easily skipped when discussing AI researchers.

Imagine a future AI researcher that can preserve its entire research trajectory. After conducting ten thousand experiments, it could retain a far more complete record than an individual human researcher: which paths failed and why; which intuitions repeatedly proved wrong; which anomalies later turned out to matter greatly; which directions failed only because of a condition that subsequently changed; and which seemingly unrelated problems repeatedly exhibited similar structures.

Now imagine many AI researchers working simultaneously. If they merely conduct large numbers of experiments independently and then finish, they have essentially only multiplied research width. But if their failures, anomalies, path choices, and changes of hypothesis can all enter a shared system, what accumulates is different. The human scientific community has long tried to do something similar. Papers, conferences, group meetings, and mentorship all fundamentally transfer one person's research experience to another. The bandwidth of that process is low, however, and much tacit knowledge is lost. In theory, AI need not be inherently constrained in the same way.

We cannot jump from this to the conclusion that shared memory will scale judgment. **Memory ≠ Experience ≠ Judgment**: storing ten thousand failed experiments in a database does not automatically produce scientific intuition.

The crucial question is whether a system can compress trajectories into policy. After past experiments have occurred, can the system determine what caused success or failure? Can it extract abstractions from large amounts of concrete experience? Can those abstractions genuinely change what it searches for next, where it searches first, and when it should reformulate the current problem?

Roughly speaking, at least this sequence lies in between: Experience → Credit Assignment → Abstraction → Prior Update → Future Research Behavior. We do not yet know whether it will ultimately depend on retrieval, reflection, reinforcement learning, continual learning, meta-learning, or an architecture that does not yet exist. But this step matters enormously.

Viewed this way, the relationship between research width and judgment scaling is no longer “more agents → smarter researchers.” It is more likely to be: More Parallel Research → More Research Trajectories → More Experience to Learn From → If the System Can Update Its Research Prior from Experience → Better Judgment.

In other words, **the most important long-term value of width scaling may not simply be that it lets us run ten thousand more experiments today, but that it could generate the experience needed for judgment scaling tomorrow**.

## Three layers of research scaling

Returning to what is happening at OpenAI today, I would roughly divide research scaling into three layers.

The first is **scale execution**: letting AI write more code, debug, set up experiments, and fill gaps in evaluation, freeing researchers from a substantial amount of execution work. This layer is already clearly developing. OpenAI's “automated research intern” can largely be understood at this level: delegating increasingly long and complex research tasks while humans define the problems and guide the direction.

The second is **scale exploration**. A researcher originally could seriously test only a few paths at a time. As concurrent agents, automated experiments, and hypothesis-generation capabilities continue to develop, the research process could gradually shift from sequential work toward more massively parallel search. Early systems and signs of this layer have already appeared, but it is still far from mature.

The third is **scale judgment**. Can past experiments genuinely change the next question a system asks? Can a failure make it reinterpret an entire direction? Can an inconspicuous anomaly from three months ago be recognized anew when fresh evidence appears? Can knowledge from another field change the current problem formulation at the right moment, without anyone explicitly asking it to “make a cross-disciplinary analogy”?

The central issue is no longer “how many experiments can run in one day,” but **whether yesterday's experiments have changed today's search distribution**.

This layer is still at a very early exploratory, or even hypothetical, stage. If it can eventually scale, however, the nature of an automated AI researcher will change substantially. It will no longer be merely “one researcher supervising 100 AI interns.” Each round of research will leave behind more than an ever-growing experiment log: it will leave a system continually rewritten by its own research experience. Only then might the feedback loop Better AI → Better Research → Better AI close with an entirely different strength.

## So, has a research scaling law arrived?

We cannot say that yet.

What we can now see with reasonable confidence is that machine computation devoted to research, agent runtime, and experimental throughput are increasing rapidly. Agent runtime can be measured; code volume can be measured; experiment counts and task success rates can be measured. But we still do not know the functional relationship between these quantities and genuine research progress. More experiments may certainly yield more discoveries, or they may quickly run into diminishing returns. If ten thousand agents share similar training distributions, priors, and benchmarks, they may look numerically like ten thousand researchers while still exploring the same region.

Unlike traditional model scaling laws, moreover, we do not yet even have a single, clearly defined independent variable. Can human researcher time, agent inference, experimental compute, and evaluation budget substitute for one another? Does increasing the agent inference budget tenfold produce the same marginal return in research progress as increasing experimental compute tenfold? None of these questions has been answered yet.

As I currently understand it, the strongest statement we can make is: **research scaling has begun, but a research scaling law is still far from validated**. We have seen AI begin to scale the volume of research search. We do not yet know whether it can scale the strategy behind that search.

For the past decade, we have studied how to scale intelligence: more parameters, more data, and more compute ultimately produced today's large models. A new cycle is now beginning to emerge: intelligence itself is participating in the creation of the next generation of intelligence.

Over the next few years, the metric worth watching may no longer be simply “how many experiments can an AI researcher run in a day,” but **whether the experiments it ran yesterday have changed the questions it asks today**.

If increasing research resources in the future does more than let AI try additional answers—if it makes AI increasingly good at judging which questions are worth asking, which regions are worth searching, and when to abandon an old formulation—then research scaling will truly have entered a different stage.

At that point, “Can AI come up with a divine move?” will no longer be merely a philosophical question about machine creativity. It will be an observable question: does an AI researcher that continuously accumulates experience actually develop a better research prior over time? And might it one day look at the problem everyone is working hard to solve and say: **Perhaps we have been asking the wrong question all along.**

## References

https://openai.com/index/research-acceleration-view-inside-openai/

https://openai.com/index/an-alien-mind/
