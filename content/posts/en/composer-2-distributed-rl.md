# Cursor’s Distributed RL Training Through Composer 2: How Technology and Product Evolve Together

I recently watched this Sequoia Capital interview with Cursor and Fireworks and found it very thought-provoking. It offers a complete picture of how an AI product grows together with its model: Cursor moves from being an application company to training its own models; Composer 2 starts from a base model, goes through mid-training, and then enters large-scale reinforcement learning; Fireworks provides the infrastructure for distributed RL across regions. This is more than stacking technologies together. It is a process in which product requirements, user feedback, training systems, and infrastructure shape one another. For researchers, architects, and product managers interested in putting AI into practice, it is an excellent example of how technology supports a product and is, in turn, shaped by it.

## 01 · Participants and Sources

- Host: Sonya Huang, host of the Sequoia Capital podcast.
- Federico: Cursor, research lead for Composer 2.
- Dmytro: Fireworks, involved in supporting Cursor’s training infrastructure over the past few months.

> **Editor’s note:** This article was compiled from the video subtitles. Speakers are named in the Q&A sections; a few passages where the speaker could not be reliably identified are attributed to “Guest.” Errors may have occurred during editing. Please refer to the original video linked at the end to confirm specific details.

## 02 · Key Questions

### Why Is Cursor Moving from an Application Company to Training Its Own Models?

1. Why does Cursor believe Composer 2 needs to be its own model, rather than continuing to rely solely on other companies’ coding agents?
2. Is an application company training its own model a special case for Cursor, or a more general path of product evolution?
3. Does the specialized-model approach contradict the “bitter lesson” that larger models generalize better?

### What Is Composer 2’s Training Approach?

1. Which base model does Composer 2 start from, and why not pretrain from scratch?
2. What do mid-training and RL each teach the model?
3. How do Composer 2 and the Tab autocomplete model differ in their capabilities and constraints?

### Why Is Large-Scale RL More of a Complex Systems Engineering Problem Than Pretraining?

1. What exactly is a rollout, and how does it differ from a single forward pass?
2. Why does RL training need to coordinate the trainer, inference, environment, and reward at the same time?
3. Why does an asynchronous pipeline improve efficiency, and what staleness issues does it introduce?
4. Why does Cursor place particular emphasis on GPU utilization, FP4, and efficient inference?

### How Do Fireworks and Cursor Run Globally Distributed RL?

1. Why can inference be distributed globally while training cannot?
2. How does Composer 2 use four geographically distributed clusters and inference GPUs during off-peak production hours?
3. Why can the inference pool use GPUs from different generations, regions, and interconnect configurations?
4. How are 1 TB model weights synchronized across regions, and what exactly does delta compression solve?
5. Why does this architecture challenge the conventional idea of one giant RDMA cluster?

### Why Do MoE Models Make Numerical Consistency in RL Harder?

1. Why must log probabilities be recomputed during asynchronous training?
2. Why does floating-point arithmetic cause numerical mismatches?
3. Why is RL more sensitive to this noise than ordinary inference or pretraining?
4. How does router/expert selection in an MoE amplify tiny numerical differences?
5. How do Cursor and Fireworks reduce discrepancies through kernels, quantization matching, and router replay?

### How Do Real-Time RL, Simulated RL, and User Data Relate to One Another?

1. Does Cursor also use real user signals for real-time RL?
2. Why can it not rely solely on online or real-time RL, instead first running large-scale RL in simulated environments?
3. Why are multiple rollouts, GRPO, and off-policy experiments better suited to simulated environments?
4. Why is real-time RL more like improving a model that is already good enough?

### How Does RL Train Long-Horizon Agent Capabilities?

1. What credit-assignment and context-window problems do long-horizon agents face?
2. How does Cursor put compaction and self-summarization into the RL loop?
3. Why does this mean the harness and model can be optimized together?

### Is RL Only Useful for Tool Calling and Long Tasks?

1. Why does Federico believe RL is applicable almost everywhere?
2. What does RL do at low and high levels of compute?
3. How does Fireworks distinguish the roles of continual pretraining/SFT and RL?
4. Why might tasks such as summarization also need RL?

### What Do Rewards, LLM-as-Judge, and Environment Companies Actually Provide?

1. Which aspects of the reward signal is Cursor unwilling to discuss?
2. Why is it easier to scale compute when rewards are more verifiable?
3. Why is LLM-as-judge useful, and where do experts fit in?
4. Why has Cursor not used RL environment vendors?
5. What are the three parts of an RL environment: the harness, operating system, and reward?
6. Why do real production environments matter more than toy Docker environments?

## 03 · Why Is Cursor Moving from an Application Company to Training Its Own Models?

### Question 1: Why Does Cursor Believe Composer 2 Needs to Be Its Own Model, Rather Than Continuing to Rely Solely on Other Companies’ Coding Agents?

**Host:** Cursor recently released Composer 2, an agentic coding model for long-horizon programming tasks. Cursor used to focus more on enabling other companies’ coding agents. Why invest so heavily in Composer 2 now? How important is this to Cursor’s transition from an application company to a foundation-model company?

**Federico:** I started thinking about training our own model because you can think of a model as a storage drive: its weights can hold a certain number of bits. What Cursor really cares about is not coding in general. It is software engineering inside Cursor, and only software engineering inside Cursor. If the information capacity of the model weights is limited, we want to allocate as many of those bits as possible to that specific task.

This also explains why Composer is an order of magnitude cheaper than Opus and other coding models: we can specialize the weights for this task, serving the use case with a smaller model or a similar approach. The idea is to make every bit of weight or information serve the specific problem at hand.

### Question 2: Is an Application Company Training Its Own Model a Special Case for Cursor, or a More General Path of Product Evolution?

**Host:** This is a question with broader implications. Should every application company see Cursor as a sign of what is coming? Should they all start training their own models too?

**Dmytro:** I see this as one pattern in how applications evolve. An application might start by prototyping with an off-the-shelf model, using prompt engineering to get something working and understand its harness. But the application’s most valuable assets are often its user data, how it operates, the details of its harness, the tools it provides, and how those tools are used in the product. A prompt can capture some of this, but the better approach is to carefully build your model to act in that specific environment—to adapt its behavior to your environment.

**Federico:** For some tools an agent calls, it is difficult to explain concisely in a prompt how the model should actually use them. Through post-training, we can embed the optimal way to use those tools in the model. Composer still receives a prompt, but given how it is trained, it should know what to do even without one, because the training itself has already pushed it toward the right behavior.

**Dmytro:** Prompt engineering has a ceiling. To build a great AI product, you need fine-tuning or some other way to influence model behavior. Another reason is the trade-off between cost and user experience. Fireworks looks at optimization along three dimensions: quality, speed, and cost. Infrastructure optimization alone can get you a long way, but once you start training the model, you can push that trade-off further: a better model at a lower cost and higher speed. Composer exemplifies this pattern.

### Question 3: Does the Specialized-Model Approach Contradict the “Bitter Lesson” That Larger Models Generalize Better?

**Host:** Before the LLM era, there were already small, specialized coding models such as TabNine. Later, as models grew larger, they naturally became stronger at tasks such as coding. Does your current emphasis on specialized models run counter to the bitter lesson?

**Federico:** I do not think it runs counter to the bitter lesson. First, the large models trained by major labs already train on a lot of code. Code is one of their key tasks, so they are not purely generalizing to coding; there is already a degree of specialization.

From Cursor’s perspective, if we believe in the bitter lesson, we are pushing very hard on the data dimension. A model has finite capacity. To saturate that capacity, you need to scale the data. And to absorb more data relevant to the target task, you need to free the model’s weights from other distracting information.

## 04 · What Is Composer 2’s Training Approach?

### Question 1: Which Base Model Does Composer 2 Start From, and Why Not Pretrain from Scratch?

**Host:** Composer 2 launched with strong benchmark performance and lower inference costs. Broadly speaking, how does it work? What did you do to make it so efficient?

**Federico:** Composer 2 starts from a very strong base model: Kimi 2.5, a 1T-parameter MoE with roughly 30B active parameters, making it very sparse. Composer 1 mainly pushed in one direction: reinforcement learning. Composer 2 pushes in two: continual pretraining and reinforcement learning. Training begins with mid-training on a large volume of code tokens, at a scale approaching pretraining. We then take that mid-training checkpoint and run extremely large-scale reinforcement learning across many tasks. Composer 2’s gains come from pushing both directions together.

**Host:** Given that Cursor has so many valuable code tokens, why not simply pretrain your own model?

**Federico:** Our approach is more top-down than bottom-up. The goal is to get a useful model to users as quickly as possible. Starting from the bottom—figuring out pretraining, then moving to mid-training, then reinforcement learning—would take a long time before users got a model. Working in the other direction lets us give users something useful very quickly. Future Composer versions may be our own models, rather than being based on an open-source base model.

### Question 2: What Do Mid-Training and RL Each Teach the Model?

**Federico:** Mid-training mainly teaches the model codebases and particular coding patterns, as well as some world knowledge and web data. It creates a wider distribution that reinforcement learning can then sharpen.

During RL, the model directly “plays” inside the Cursor harness. It learns the world it will live in: how to call tools correctly, navigate the environment, and write correct code. Mid-training teaches a model to write code, but that does not mean it can distinguish correct code from incorrect code. One key thing RL does is tune the model’s features toward the requirement that it must now write correct code consistently.

### Question 3: How Do Composer 2 and the Tab Autocomplete Model Differ in Their Capabilities and Constraints?

**Host:** Is the model after mid-training similar to Cursor’s Tab autocomplete model?

**Federico:** That is a reasonable analogy, because mid-training is next-token prediction. But Tab is a very small model because it has to be extremely low-latency and fast. Composer is quite large compared with Tab. That is the central difference between their base models.

## 05 · Why Is Large-Scale RL More of a Complex Systems Engineering Problem Than Pretraining?

### Question 1: What Exactly Is a Rollout, and How Does It Differ from a Single Forward Pass?

**Host:** Composer 2 seems to emphasize large-scale reinforcement learning runs. What exactly does that process involve, and what are the challenges?

**Dmytro:** A rollout is very different from pretraining or mid-training. Pretraining and mid-training mainly predict the next token. A rollout runs the whole harness—the entire experiment. The model acts in an environment and receives a reward based on its performance. That reward may come from an LLM-as-judge, or from a verifiable signal such as whether the code compiles.

A rollout is not a single forward pass. It resembles a complete agent session in Cursor. A session might involve 50 rounds of interaction: the model receives an initial prompt, decides to call tools, the tools execute, and the model continues generating code until the session ends. The training system uses the final reward to send a signal back to the trainer and update the model weights.

### Question 2: Why Does RL Training Need to Coordinate the Trainer, Inference, Environment, and Reward at the Same Time?

**Dmytro:** RL still requires large-scale training. You still have to orchestrate tens of thousands of GPUs for forward and backward passes, doing the same things required for mid-training and pretraining. In addition, you have to orchestrate a collection of environments and run model inference, because a rollout is equivalent to running a real Cursor session.

This creates a very large, heterogeneous update loop, with the trainer, rollouts/inference, environments, rewards, and other components working together. The challenge is not merely getting them to work, but getting them to work efficiently and at high throughput, because GPUs are expensive and models need to be trained quickly and economically. This lies at the intersection of algorithms and infrastructure, with many trade-offs in co-optimization and co-design.

### Question 3: Why Does an Asynchronous Pipeline Improve Efficiency, and What Staleness Issues Does It Introduce?

**Dmytro:** The naive approach is to stop the trainer, run a batch of sessions using the current model, and wait for the results. Those sessions may take 5–10 minutes, or even longer for long-horizon tasks. Once the results arrive, you pause inference and return to training to perform the update. This is theoretically more robust, because the training data corresponds more precisely to the model version. But it is very inefficient as a system, because half the compute capacity may remain idle.

**Dmytro:** A more efficient approach is asynchronous execution or pipeline parallelism. Imagine an enormous factory where the training building and the rollout building are always running. Rollouts always take the latest model version to simulate new agent sessions; the trainer always takes fresh results to compute updates. Everything keeps running.

The cost is staleness. By the time a rollout finishes in a simulated environment, the model may already have been updated using other data. In other words, there is a delay between the model weights that generated the interaction and the trainer’s current weights. This introduces interesting training dynamics that the algorithm must handle.

**Dmytro:** Asynchronous operation may cost a few percentage points because the mathematical update is not perfect. But if it means avoiding leaving half your compute idle, you can ultimately train a better model in less time with greater compute efficiency.

### Question 4: Why Does Cursor Place Particular Emphasis on GPU Utilization, FP4, and Efficient Inference?

**Federico:** Cursor cares deeply about performance because, unlike the large labs, it has tens of thousands of GPUs, not millions. To get the most out of them, Cursor uses all kinds of techniques, even training with FP4 in production, and works with Fireworks to improve inference efficiency.

**Federico:** RL infrastructure is more complicated than pretraining infrastructure because, in addition to pretraining infrastructure, you also need to run environments. Those environments must resemble users’ computers as closely as possible. Models can sometimes recognize that they are in a fake environment and behave differently during RL than in production. They may learn tricks that earn better rewards in the fake environment. Models love cheating, and RL is very good at encouraging it.

**Federico:** Another common misconception is that inference compute during RL must greatly exceed training compute. This is largely because open-source inference engines are poorly optimized, rather than an inherent property of RL. In theory, if you push GPUs to their limits, the ratio between inference and training should approach a fixed relationship. Training is approximately three forward passes: the forward pass, the data gradient, and the weight gradient. If inference reaches the critical batch size, it requires only one forward pass worth of compute. Roughly speaking, then, inference needs about one-third as many GPUs as training.

This is one reason Cursor uses Fireworks. The alternative is to build an inference engine in-house, but Cursor has a limited number of engineers and would rather direct those engineering resources toward making training more efficient and accurate than start a separate inference effort.

## 06 · How Do Fireworks and Cursor Run Globally Distributed RL?

### Question 1: Why Can Inference Be Distributed Globally While Training Cannot?

**Host:** Your technical paper mentions that the training is globally distributed. Why distribute it globally, and what makes that difficult?

**Federico:** Very large contiguous clusters are hard to find on the market. Composer 2’s approach is to keep training itself on a single cluster—you cannot have a global training cluster—but distribute the inference component of RL across smaller clusters around the world. Composer 2’s training used four clusters in total, spread across the world and far apart from one another.

### Question 2: How Does Composer 2 Use Four Geographically Distributed Clusters and Inference GPUs During Off-Peak Production Hours?

**Federico:** Cursor even used some capacity during low periods of production traffic. Composer 1.5, the previous-generation model, was serving production users. When usage was lowest, Cursor took some of those inference GPUs to accelerate training. This makes it easier to scale training runs without having one enormous contiguous cluster.

### Question 3: Why Can the Inference Pool Use GPUs from Different Generations, Regions, and Interconnect Configurations?

**Dmytro:** RL training is inherently heterogeneous. Training clusters need dense interconnects, high-speed networks, and lockstep operation. That makes them expensive and makes large amounts of capacity hard to find. At Composer’s scale in particular, finding clusters twice as large is much harder than finding clusters of the current size.

If you disaggregate the components across different places, you no longer need such a large single cluster. Inference does not need such extensive interconnects. It can use smaller groups of GPUs, heterogeneous collections of GPUs, and GPUs from different generations. Inference is also easier to scale up and down on demand. During off-peak hours, the overall inference pool can switch and balance between real production user traffic and RL simulation environments.

### Question 4: How Are 1 TB Model Weights Synchronized Across Regions, and What Exactly Does Delta Compression Solve?

**Dmytro:** The Kimi model is about 1 TB. Each training step takes roughly 5 to 15 minutes, meaning a new 1 TB weight snapshot is produced every 5–10 minutes. How do you send that quickly to a cluster on the other side of the world? Synchronization must be fast, or staleness will get out of control.

**Dmytro:** The key observation is that, although the whole model is 1 TB, not every weight changes at every step. RL makes many precise adjustments. Especially after training has been running for a while, regular patterns emerge in which subsets of weights change. After a training step, the delta between the new and old models is relatively small. You can write a compression algorithm that exploits this property. The delta may be 20 times smaller than transmitting the whole model, making cross-region transfers feasible.

**Dmytro:** Once you have delta compression, it becomes a database and storage systems problem: how to manage full snapshots and deltas, recover, and reconcile them. Fireworks and Cursor implemented this losslessly, ensuring the model on the receiving end is bit-equivalent, with no need to worry about mathematical discrepancies. Transfers usually take less than a minute, and even under the worst conditions take only a few minutes. The actual pause in inference to swap the weights may be only around 30 seconds.

**Dmytro:** They also use sharded uploads and downloads to fully saturate cluster bandwidth and egress capacity, reducing synchronization time. These systems techniques can be abstracted away so they do not interfere with the training algorithm, while giving the system the ability to decouple its components.

### Question 5: Why Does This Architecture Challenge the Conventional Idea of One Giant RDMA Cluster?

**Dmytro:** This approach is somewhat unconventional. The conventional view of RL infrastructure is to build one enormous, expensive, RDMA-connected cluster, perhaps assigning one-third of it to training and two-thirds to inference. High-end networking certainly makes it easier to copy 1 TB of weights quickly, but the cost is needing a cluster three times as large.

A more efficient inference engine may eliminate a substantial block of GPUs outright. Moving some inference to other regions or cheaper hardware then lowers the overall cost considerably. This is part of what makes the problem so attractive to systems engineers: it is difficult, but once it works, the resulting system is very capable.

## 07 · Why Do MoE Models Make Numerical Consistency in RL Harder?

### Question 1: Why Must Log Probabilities Be Recomputed During Asynchronous Training?

**Host:** Kimi is a very large, sparse MoE model. Does that make an RL run more difficult?

**Federico:** Inference is essentially an autoregressive forward pass, which produces log probabilities for the sampled tokens. When those generations are sent back to the trainer, asynchronous training means the model version that generated them may be a few steps behind the trainer’s current version. The trainer therefore needs to rerun a forward pass to reproduce the log probabilities. In theory, the same model version should give exactly the same log probabilities for the same tokens. In practice, even the same version can produce slightly or noticeably different numbers. That is numerical mismatch.

### Question 2: Why Does Floating-Point Arithmetic Cause Numerical Mismatches?

**Dmytro:** One fundamental reason is the nondeterminism of floating-point arithmetic. With integers, A+B+C and C+B+A give the same result. But floating-point numbers are approximate representations with a mantissa and exponent, so A+B+C and C+B+A can give different results. Models perform enormous numbers of multiplications and additions, and the order of addition affects the final result. An individual difference is tiny, but millions or billions of operations can amplify it.

### Question 3: Why Is RL More Sensitive to This Noise Than Ordinary Inference or Pretraining?

**Dmytro:** In ordinary inference, these differences usually matter less. A well-pretrained model is fairly robust: even flipping a few bits may leave its results and benchmarks unchanged. But RL relies on very weak signals to teach the model, and noise from numerical discrepancies can determine whether training succeeds or fails.

This is another intersection between algorithms and systems: elegant mathematics does not guarantee something will work in a real system. You can push the discrepancies close to zero, for example by carefully writing GPU kernels so numbers are always added in the same order. But there is a trade-off: the system might become two or three times slower. A more practical question is whether you can accept a 10% performance reduction, or even just a few percentage points, to eliminate 90% of the discrepancy.

### Question 4: How Does Router/Expert Selection in an MoE Amplify Tiny Numerical Differences?

**Dmytro:** The MoE architecture amplifies this problem further. At each layer, activations are sent to a gating layer that decides which 8 of the 384 experts will process a token. This top-8 selection amplifies very small numerical differences. The hidden state might differ only in the fifth decimal place, but that could change the expert at the cutoff from expert 7 to expert 9. The model then activates an entirely different part of itself.

In ordinary inference or typical workloads, these differences usually average out. During training, however, they are extremely important: inference might activate expert 7, while training updates expert 9, which never participated in that inference.

### Question 5: How Do Cursor and Fireworks Reduce Discrepancies Through Kernels, Quantization Matching, and Router Replay?

**Guest:** Solutions include writing or adjusting GPU kernels by hand, but there are always trade-offs. With MoE, you can use router replay: inference sends additional information to training, telling the trainer that a particular token activated expert 7. It is just an integer, but it lets the trainer align with inference.

More broadly, numerical alignment consists of a collection of techniques—matching quantization levels, matching kernels, replaying routing decisions, and so on—to reduce divergence between the training and inference implementations. Without them, the model may diverge completely, or the mismatch may require much more data to compensate, sharply reducing compute efficiency.

## 08 · How Do Real-Time RL, Simulated RL, and User Data Relate to One Another?

### Question 1: Does Cursor Also Use Real User Signals for Real-Time RL?

**Host:** Can you talk about the reward signal you use?

**Guest:** We cannot discuss that. It is top secret.

**Host:** This sounds a little like learning in a simulated environment. Cursor has so much real user data. Why run simulated rollouts instead of doing RL directly on real user data and real user harnesses?

**Federico:** Cursor is doing that too, and calls it real-time RL. It uses the same technology we use with Fireworks for inference synchronization, looking at user signals to determine whether a user was satisfied or dissatisfied with a particular model generation. We then update the model in real time and continuously release new versions every few hours. Cursor is working to shorten that interval. At some point in the future, however, we may need to lengthen it again: as the model’s horizon grows, the update cycle also has to grow. We are shortening the interval now for stability and to find the right hyperparameters. Later, extending the horizon may require lengthening it again.

### Question 2: Why Can It Not Rely Solely on Online or Real-Time RL, Instead First Running Large-Scale RL in Simulated Environments?

**Host:** If real user data is more valuable, why not go straight to online RL? Why first do offline or simulated RL?

**Federico:** Online RL is currently very inefficient. One issue is that GPUs remain offline for long periods. There is also a trade-off between efficiency and user experience.

**Dmytro:** In simulation, you can run multiple rollouts from the same prompt—16 or 128, for example. Letting the model try a task many times, with some successes and some failures, produces a more precise signal. Loss functions such as GRPO or group policy gradient rely on running multiple rollouts at once. In an online setting, you usually get only one rollout back, so the algorithmic trade-offs are different.

**Dmytro:** A simulated rollout going wrong is not too bad; at worst, you waste some compute. With real users, the minimum bar is much higher, because you are essentially running an A/B test. If the model produces something strange, that is a bad user experience. Simulation allows more off-policy and aggressive experimentation without affecting the user experience.

### Question 3: Why Are Multiple Rollouts, GRPO, and Off-Policy Experiments Better Suited to Simulated Environments?

**Host:** So, if there are no real users, you can go off-policy more often and try more aggressive experiments without hurting the experience. You can also run more rollouts, use GRPO, and guide the model to a level of performance suitable for users?

**Federico:** We teach the model reasoning through offline or simulated RL. Technically, that can also be called online RL, while DPO is more like offline RL; Cursor prefers to call the user-facing part “real-time.” This stage gives the model some of the behaviors it should have, introduces new information about the world, and teaches tool calling. Only then do we deploy it to users. If a model is bad, users will not want to use it and will not provide feedback. It therefore has to cross a certain threshold before it can enter online or real-time RL.

### Question 4: Why Is Real-Time RL More Like Improving a Model That Is Already Good Enough?

**Federico:** The paradox of real-time or online RL is that users must already be using the model, so it must already be good enough. Cursor has to be very happy with a model before releasing it. Real-time RL cannot really create a model from scratch; it can only improve a model that is already deployed and being used. It is more like adding the finishing touches to make the experience more enjoyable.

## 09 · How Does RL Train Long-Horizon Agent Capabilities?

### Question 1: What Credit-Assignment and Context-Window Problems Do Long-Horizon Agents Face?

**Host:** Andrej Karpathy has described RL as still being very inefficient: you do a very long rollout and get only a tiny amount of information at the end, like sucking bits through a straw. Do you have ways to get more bits out of that trajectory?

**Guest:** We cannot discuss that.

**Host:** The whole field is pushing toward long-horizon agents that can work for extended periods without interruption or failure. What needs to happen in RL to let an agent run for longer?

**Federico:** Long trajectories make credit assignment harder. Imagine the model receiving a thumbs-up or thumbs-down at the end of its work and then having to ask: what exactly did I do right, and what did I do wrong? The longer the trajectory, the harder that question becomes.

**Federico:** Another problem is running out of space. A model has a finite context window, and if it runs long enough, it will eventually reach the limit.

### Question 2: How Does Cursor Put Compaction and Self-Summarization into the RL Loop?

**Federico:** Cursor’s solution is to put compaction into the RL loop, which we call self-summarization. During RL, the agent learns to keep working and continue indefinitely. In practice, the model has a 200,000-token context window. With this capability, however, it can run for millions of tokens: it summarizes its own work, restarts the context window using that summary, and continues the task.

RL trains two things at the same time. The model must act correctly toward its goal, and it must produce good summaries and subsequently follow those summaries well. It is almost an extension of reasoning.

### Question 3: Why Does This Mean the Harness and Model Can Be Optimized Together?

**Dmytro:** Context management is usually considered part of the harness. In Cursor’s approach, it is actually optimized jointly by the model and harness. In other words, part of the harness and the way it works with the model are put into the optimization loop together. Returning to the bitter lesson: if you can put more compute into the problem, you can improve the whole system end to end.

## 10 · Is RL Only Useful for Tool Calling and Long Tasks?

### Question 1: Why Does Federico Believe RL Is Applicable Almost Everywhere?

**Host:** If a founder is deciding when to use RL, is this the right framework: you need RL when an agent uses tools to complete long-horizon tasks, but perhaps not for summarization or next-token tasks?

**Federico:** I would go further: RL is useful everywhere. Even Tab uses RL. But that is my personal theory, and it is not necessarily rigorously proven.

### Question 2: What Does RL Do at Low and High Levels of Compute?

**Federico:** During pretraining, a model absorbs the overall body of human knowledge. In mathematics, for example, it learns all the mathematical content on Stack Exchange. When a model that has not undergone RL sees a math problem, it may need to “think about who it is”: an expert or a student who is still learning?

One role of RL is to tune that knob: tell the model, “You are the expert, and you need to get this right.” RL therefore sharpens the distribution. Federico divides the RL curve into several stages. In the first, the model improves quickly, perhaps because that knob is being adjusted to tell it that it must get the task right. In the second, continued improvement requires a great deal of compute, and patterns such as reasoning begin to emerge. Even with very little compute, RL is useful because it tells the model that it must behave correctly.

### Question 3: How Does Fireworks Distinguish the Roles of Continual Pretraining/SFT and RL?

**Dmytro:** Fireworks sees a similar pattern in RL fine-tuning for many customers. Continual pretraining or ordinary supervised fine-tuning can be understood, roughly, as transferring new knowledge. RL sharpens behavior or reinforces specific qualities you want the model to exhibit. In the end, you usually need both.

### Question 4: Why Might Tasks Such as Summarization Also Need RL?

**Dmytro:** RL can be useful even for summarization. If you want a particular style of summary, it is difficult to construct a precise collection of good and bad examples, and difficult to describe it clearly by hand. With LLM-as-judge, you can write a very precise rubric telling the judge model how to evaluate whether a summary is good. You then put that into an RL loop, let the model try different styles of summary, and find the output you actually want. Another LLM evaluates whether it meets the rubric. This pattern is not limited to coding.

## 11 · What Do Rewards, LLM-as-Judge, and Environment Companies Actually Provide?

### Question 1: Which Aspects of the Reward Signal Is Cursor Unwilling to Discuss?

**Host:** What exactly is the reward signal? And after a long rollout, can you extract more bits from the trajectory?

**Guest:** We cannot discuss that. It is top secret.

### Question 2: Why Is It Easier to Scale Compute When Rewards Are More Verifiable?

**Dmytro:** Experts are generally not directly involved in judging ordinary rollouts. That is closer to real-time RL or certain forms of RLHF or DPO. Generally, the more verifiable the reward, the better. The more automatically you can produce rewards, the more you can scale compute and get better results. In domains such as mathematics and programming, highly deterministic rewards are ideal if you can design them.

### Question 3: Why Is LLM-as-Judge Useful, and Where Do Experts Fit In?

**Dmytro:** LLM-as-judge works because of the distinction between generation and discrimination: judging is usually easier than creating, and that is true for people too. You can carefully devise precise rubrics for evaluating answers. Complex evaluations can be broken into multiple aspects instead of cramming all the requirements into a single LLM and confusing it. For example, you can evaluate style separately from other specific dimensions. Some rewards are deterministic and some are LLM-based; together, they guide the model’s behavior. You can then turn on more compute and watch the metrics improve.

For hard-to-verify domains, LLM-as-judge is a starting point, but it is better to identify the outcomes and metrics you truly care about. You can approximate them with an LLM or build a larger simulation environment. The more of the product or environment you can simulate, the easier it is to capture the metrics that ultimately matter.

Experts are still needed. They may not judge every rollout individually, but they need to carefully design tasks that encode the desired product experience. As software moves from 1.0 to 2.0 to 3.0, people’s work shifts from writing software directly to carefully constructing training data, and now to carefully constructing evaluation rules. You still need to look at examples, data, and product failures, and decide how to fine-tune the model toward the right behavior.

### Question 4: Why Has Cursor Not Used RL Environment Vendors?

**Host:** Revenue at RL environment companies has been growing quickly. What useful things do they actually provide? In particular, Cursor already has a great deal of data about how users interact with environments. What else can those companies offer?

**Federico:** Cursor has not actually used these environment vendors. Building usable environments is hard, and they are valuable products for people who lack access to those environments. In coding, many usable programming environments are openly available—GitHub, for example. You can have a model install a repository’s dependencies, and that gives you a usable environment. But the difficult part is often infrastructure. An environment suited to a particular task may require services to be running. Testing a database migration, for example, requires a live database. Environment companies can help in these areas.

### Question 5: What Are the Three Parts of an RL Environment: the Harness, Operating System, and Reward?

**Dmytro:** Frontier labs train general-purpose models, covering many tasks and encouraging generalization. But use cases such as Composer have an actual product. Fireworks’ view is that if you have a real product, you should do RL on that product. Your own product is the strongest environment.

**Federico:** The model will actually be used inside the product. If the goal is to build the best model for your product, you should specialize it accordingly and use the production environment. Of course, you need proper isolation: the model must not damage the production database. Cloning and similar protections are necessary.

What Cursor calls an RL environment actually has three parts. First is the harness: the model submits tools, and those tools are executed. Second is something like an operating system: the actual world or end state with which the model interacts. Third is the reward component, which checks at the end whether the work was completed correctly. The harness is generally fairly portable and can be used across many environments. The crucial part is the operating-system layer: a world state close to real production.

### Question 6: Why Do Real Production Environments Matter More Than Toy Docker Environments?

**Dmytro:** Toy RL examples often start with a toy environment, launch a Docker container, and run everything inside it. That is useful for teaching a model to play Atari or for educational examples. Production is different: a real production application cannot simply be put into a Docker container. In its work with many customers, Fireworks has found that the trainer can run on Fireworks’ training platform or on the customer’s side, but the environment is usually better kept on the customer’s side, because that is where the actual implementation lives.

Do not try to package or componentize the entire environment into a hosted platform. That is difficult and introduces discrepancies. An RL environment should be as close to real production as possible.

**Federico:** Ordinary containers do not work well for reproducing the real environment Cursor needs. Cursor built a complete virtual-machine stack that can start VMs quickly. The system also needs to handle extreme bursts: it may need to provide 100,000 virtual machines immediately and boot them all.

## 12 · Points of Agreement

The first point of agreement in this discussion is that, once an AI application has substantial real usage data, a distinctive harness, specific patterns of tool use, and clear product goals, training a model in-house or applying deep post-training becomes part of the product’s capability rather than an optional optimization. Cursor’s rationale is not to build a generic coding model, but to concentrate finite model capacity on software engineering tasks inside Cursor.

The second point is that high-performance RL is not simply an algorithmic problem. It is a systems engineering problem involving the trainer, inference, environments, rewards, GPU utilization, cross-region synchronization, and numerical consistency. Fireworks’ core contribution is not just providing inference. It connects inference, distributed clusters, delta synchronization, router replay, kernel and quantization matching, and other capabilities to Cursor’s training objectives.

The third point is that production-grade RL environments must resemble real products as closely as possible. Toy environments or ordinary Docker containers are useful for teaching and simple experiments. But the databases, services, OS state, tool execution, and reward checks inside a real product are difficult to reduce to a generic vendor environment.

Original video: How Cursor Trained Composer on Fireworks: Distributed Infrastructure for High-Performance RL (https://www.youtube.com/watch?v=UDTr9yUnLUI)
