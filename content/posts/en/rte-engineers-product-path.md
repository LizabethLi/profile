# The Product Journey Through an Engineer’s Eyes: What I Saw at the RTE Conference

At the 2025 RTE Conference, I attended a talk about a home companion robot. The speaker was an engineer with a technical background. Starting with a prototype he built himself, he had spent seven years refining the same character IP through user feedback.

For me, the talk offered a way to observe how a technical person comes to understand products at their own pace, iterates on interactions, and tries to make a product something people need in real life.

The first half of this article retells the talk; the second half contains my own reflections prompted by the case. It takes about 10 minutes to read.

### Three Insights from the Speaker That I Took Away

## Finding Emotional Resonance in Real Situations: Emotion Is Not a Feature, but a Moment That Stays with You

The speaker described two **specific situations**—everyday moments at home that are easy to overlook:

- **Welcoming someone home**
  - Detecting the door opening.
  - Identifying the person.
  - Analyzing their behavior.
  - Responding through speech or action.
- **Saying goodbye as someone leaves**
  - Recognizing departure behavior.
  - Following the person or deciding whether to stay put.
  - Comparing the situation with previous behavior.
  - Exchanging emotional signals or deciding whether comfort is needed.

The mainstream approach is usually **speech recognition / image recognition → decide what to say**.  
But they found in practice that **speech and image recognition do not capture that many subtle human states. Recognizing behavior often gets closer to how a person actually feels.**

They therefore broke the “coming home” scenario down in exceptional detail—into **229 individual points** internally—to observe questions such as:

- When someone gets home, do they go straight to the sofa, or change their shoes and get some water first?
- Do they rush to their room, or stand blankly at the entrance?
- How does their behavior this time differ from their usual habits?

One representative example from the talk:

> A single woman comes home late after working overtime. She walks in, throws her bag onto the sofa, and collapses there without even changing her shoes.  
> At that moment, the robot **does not necessarily need to speak**. Instead, it slowly moves closer and quietly settles near her feet.  
> What she feels in that moment is: “Someone is waiting for me. At least I’m not coming back to a completely empty room.”

What moves someone here is not a line such as “You’re home—you must be tired.”  
It is the machine’s judgment about when to speak and when to remain silent.

## Personality as a Boundary: Use a Character to Frame User Expectations

A “personality” is not a cute outer shell. It provides the **boundaries and framework** for the entire interaction system.

The speaker drew an important comparison:

- Smart speakers and AI assistants without a personality:
  - Users instinctively treat them as tools they can ask anything.
  - They throw everything at them—weather, stocks, exchange rates, jokes, news—to see how far their capabilities extend.
- Intelligent characters with a personality:
  - With characters such as Sun Wukong or Pikachu, people naturally understand what they should and should not ask.
  - Nobody seriously asks Pikachu what it thinks about the latest tariff war.

**The presence of a personality is itself a way of managing user expectations.**

When you tell users what kind of character this is, they automatically work out a great deal:

- What kind of relationship it represents: master and servant, teammates, or companions.
- What they can expect: talking about their mood, chatting about nothing in particular, or efficiently completing tasks.
- What they should not expect: professional investment advice or a serious medical diagnosis.

Traditional smart speakers are closer to a master–servant relationship. What this team wants is a relationship between acquaintances or companions: the robot is “someone who lives with you,” rather than “a tool that is always waiting for your instructions.” **Personality then becomes a transparent boundary between what users can and cannot expect**, so they neither rely on it excessively nor feel that they have been lured in under false pretenses.

## The Essence of Interaction Design: Technology Is Not Interaction—Gamified Content Is

A clear thread running through the talk can be summarized in one sentence:

> **Technology ≠ interaction. What determines the experience is the “gamified content” designed around the technology.**

Descriptions of robots often drift back toward technology and specifications:

- Camera resolution, joint degrees of freedom, and the number of sensor channels.
- Whether they can patrol, support two-way communication, or connect to a certain number of smart-home devices.

But what users actually remember is often something else:

- The moments when the robot suddenly appears.
- The little challenges or surprises it creates.
- The everyday rituals that the two of you repeat and that feel uniquely yours.

The speaker compared copy for a functional robot with promotional copy for a game:

- A functional robot emphasizes **how much work it can do**.
- Game copy emphasizes **the world you will enter, the story you will experience, and the choices you will make**.

They are aiming more for the latter:  
Treat the home as a space that can be played in, and make the robot an **intelligent NPC** in real life.

- It can do more than execute instructions; it can help move the story forward with you.
- Through pacing, small tasks, and little events, it can draw you into a gentle sense of immersion.
- It can make you feel that you have someone new to play with, rather than simply a smarter household appliance.

In other words, **technology is only the infrastructure for interaction. What makes an experience immersive is the gamified content and stories woven around it.**

### Further Reflections

## From Assumptions to Insight-Driven Thinking

The “welcome home” scenario contains a particularly common misconception that technical people easily miss. Many engineers’ first reaction is:

> Add speech / image recognition → detect that someone has come home → play “Welcome home” → end of workflow.

Yet the speaker’s research found that:

- Real homecoming situations are far more complex.
- In many cases, **recognizing behavior is more likely than speech to reach someone emotionally**.

That led the team to examine “coming home” in much finer detail.

The same applies to those of us who work in technology. When we encounter a problem, our first thought is often: “Oh, that just needs technology X. It isn’t difficult.”

But this technical intuition can easily make us overlook the other half of the picture: **users’ psychology, the complexity of the situation, and differences in what people need.**

If you notice yourself focusing only on the technology without taking another step into the situation, that is a useful prompt: am I taking too much for granted?

Could I ask one more question? Might people in this scenario be in very different states? Does this user group have distinctive habits or preferences? Are there emotions, intentions, or points of friction beyond the technical problem? Once you begin asking these questions habitually, you are already quietly training your product and business thinking.

Another small observation: at exhibitions and industry events, technical people and product managers often focus on entirely different dimensions when describing a product. Engineers tend to break it down from its technical capabilities, while product managers more often work backward from scenarios and users’ mental models.

If you get the chance, listen to how product managers describe their products. At this exhibition, for instance, one product manager explained that their product recommends content based on “users similar to you.” In technical terms, that is the familiar user-based collaborative filtering.

But the more interesting questions are:

- **Why would they instinctively choose this method in their particular setting?**
- Is it because users’ decision-making depends on similar groups of people?
- Is it because the content experience itself relies more heavily on the cognitive habit of referring to others?
- Or is this a mental model that has proved effective in their business over a long period?

Connect these questions, and another logic becomes visible beyond the technology: how a product chooses technology based on actual user behavior and psychology. This is precisely a capability that technical people are likely to overlook, yet one especially worth developing. It is always helpful to listen and observe more.

## Beyond Personality: What Else Manages User Expectations?

“Personality as a boundary” is a very intuitive way to manage user expectations, but it is never the only one.

When building agent-related products, we can keep asking:

- Besides character design, what else helps us manage expectations?
- This applies to robots and to any other agent product.

For example:

- **Interaction format:** conversational, task-panel-based, story-driven, or tool-style commands?
- **How capabilities are presented:** a list of what the system can do, or capabilities that emerge naturally within a scenario?
- **How errors and uncertainty are expressed:** an abrupt error message, or another kind of gentler, understandable feedback signal?

Consider a more familiar example: many multi-agent frameworks now design their systems around roles.

- Each agent has a particular role and task boundary.
- For users, this naturally manages expectations: they have a rough idea of what each agent is responsible for.

If we look one level deeper, though, might multi-agent systems serve another purpose? **Dividing responsibilities** can improve the efficiency of the overall system: filtering noise faster, extracting key information more reliably, and feeding high-quality information into context engineering more clearly.

In other words, multi-agent systems seem to be doing this: **improving the signal-to-noise ratio through division of labor**. That raises another question worth exploring. If the key is division of labor in extraction, do we necessarily need the quasi-human narrative of “roles”? Could we divide tasks directly by functional module—information extraction, structuring, reasoning, and verification—and achieve a higher signal-to-noise ratio that way as well?

Of course, that would take us much further afield. I only want to use it as an example of how **seemingly separate design principles, product approaches, and engineering methods gradually connect**. As you keep breaking things down, questioning them, abstracting them, and recombining them across different situations, you eventually find that their underlying logic connects and extends across contexts.

## Gamification Goes Beyond Embodied Interaction

Although the talk was about applying gamification to embodied robots, the value of gamified interaction extends far beyond that. I have come across several representative examples before:

- Foldit uses gamification to involve the public in solving **protein-folding** problems. It turns a complex research question into a game of progressing through challenges, allowing ordinary players to participate in scientific exploration. In essence, it is **gamified scientific exploration**.
- The research project **Aivilization**, which attracted a lot of attention recently, uses cooperation, trading, and conversation between people and agents, and between agents themselves. It creates an engaging game experience for agent education while continuously collecting valuable data that can feed back into research.
- Gamifying data annotation, among other examples.

## From Engineer to Observer and Builder

The real shift begins quietly when a technical person starts observing the world while building things.

We often think technology is about compute, models, and implementation details. Yet good products in the real world often emerge along a different path: technology becomes embedded in everyday life, and algorithms connect with people.

That can only happen through sustained observation and interaction:

- Observe small everyday actions, overlooked emotions, and needs that have never been expressed in a sentence.
- Talk to people, and hear how different perspectives interpret the same situation and its difficulties.
- Let these signals from everyday life recalibrate what you are building.

This cycle gradually changes the way an engineer thinks:

> From “What can I implement?”  
> toward “What does the world actually need?”  
> From “Write a feature”  
> toward “Respond to a situation.”

In this process, technology is no longer detached from life. It takes root in everyday experience and develops alongside real needs.  
Your work, too, gains new forms, texture, and vitality through that back-and-forth.

Perhaps this cycle of “observe—build—observe again” is how a mature builder develops. It is something I hope we can keep working toward together.

P.S. A little secret: I did not format this article manually! I built a small open-source tool for the headaches of WeChat article formatting. You are welcome to use it, fork it, submit a PR, and help us all escape the frustration—with a playful wink.

- How to use it: [WeChat Article Formatting Driving You Mad? I Wrote an Open-Source Tool](https://mp.weixin.qq.com/s?__biz=MzE5MTU5MjcwNw==&mid=2247483807&idx=1&sn=da3e615b13d188ca5ccfc5b41dfe9a93&scene=21#wechat_redirect)
- Online tool: https://lizabethli.github.io/markdown-to-wechat-converter/
- GitHub repo: https://github.com/LizabethLi/markdown-to-wechat-converter

**Click below to follow.**
