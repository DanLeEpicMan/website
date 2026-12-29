+++
title = "Purpose and Integrity" 
date = "2026-12-26" 
description = "Some thoughts surrounding my first major project." 
[taxonomies] 
"blog/tags" = ["thoughts"]
+++

# Tension All Around

For the past six months, I've been working on a research project within survival analysis{{ footnote() }}. During this time, several major developments occurred within mathematics. On September 8th, [OpenAI claimed a solution to the Navier-Stokes problem](https://openai.com/index/navier-stokes-solution/). About two months later on November 20th, [Anthropic claimed a solution to the Riemann hypothesis](https://www.scientificamerican.com/article/anthropic-mathematician-claims-to-prove-riemann-hypothesis-most-famous-problem-in-all-of-math/). Beyond these two Millennium Prize Problems, there have been countless other significant LLM-assisted results, such as the [$abc$-conjecture](https://en.wikipedia.org/wiki/Abc_conjecture).

My project is not nearly as high profile as any of these results, which leaves me uneasy. If these machines can tackle 200-year old open problems, whose difficulty eluded even the most brilliant minds, I worry that anything I come across will be low-hanging fruit for them. Something similar may be true of other humans, but the difference is that a machine can scale, while a human cannot.

Beyond fears of obsolescence, there remains the question of how to proceed with research going forward. On one extreme aisle, I can forfeit ever touching a large language model and work without them. On the other, I can forfeit my own involvement and prompt the model without much thought. [The latter is obviously horrible](https://executiveeducation.wharton.upenn.edu/thought-leadership/wharton-at-work/2026/05/thinking-fast-slow-and-artificially/), yet the former is growing unrealistic. For one, the expectations of my role will only grow larger, and the scope of problems available to me will only grow harder. I cannot meet these demands without making pyrrhic tradeoffs elsewhere in my life. Another problem is the simple fact that those who use LLMs will be more efficient than before, and therefore, look more attractive for vocational opportunities.

Either way, the bar is raised notwithstanding how I feel about it. I began questioning to what extent I should involve an LLM in my work, and what must be given up to accommodate its presence or lack thereof.

As is hopefully clear, the past few months were transformative. It left me with many tensions surrounding my purpose and integrity as a researcher. Am I destined to a life where I am nothing but noise in the system? To what extent am I sacrificing ownership over my own work, and legitimacy as a researcher?

{% footnote_body() %}

As of writing, I have yet to finish the manuscript, so I will be vague about the details.

{% end %}

# Noise in the System

About a month ago, I read an essay titled [The Bitter Lesson](https://www.cs.utexas.edu/~eunsol/courses/data/bitter_lesson.pdf). It argues that general methods which take advantage of compute power will outperform human-knowledge-based approaches by virtue of [Moore's law](https://en.wikipedia.org/wiki/Moore%27s_law). Despite being written in 2019, the essay is relevant now more than ever. The following passage was particularly enlightening.

> In computer chess, the methods that defeated the world champion, Kasparov, in 1997, were based on massive, deep search. At the time, this was looked upon with dismay by the majority of computer chess researchers, who had pursued methods that leveraged human understanding of the special structure of chess. When a simpler, search-based approach with special hardware and software proved vastly more effective, these human-knowledge-based chess researchers were not good losers. They said that "brute force" search may have won this time, but it was not a general strategy, and anyway it was not how people played chess. These researchers wanted methods based on human input to win and were disappointed when they did not.

In essence, the simple model based upon brute force was the model that ultimately outclassed humans. Down-the-line, chess engines would improve by self-play, without human input needed for training. Indeed, chess eventually reached the point where the best chess players don't involve a human whatsoever.

If I read The Bitter Lesson seven years ago, I would have shrugged off the essay as a good point yet one unrelated to me. But the reality is that the essay is very much related to me. The past five years were largely devoted towards honing my mathematical skill, and now a model which can leverage compute power exceptionally well is outpacing many in my field, particularly those on the lower rungs such as myself. To what purpose will I serve going forward?

I doubt this is a tension I will resolve soon, but I believe my framing of the concern is wrong. No matter how I feel, I was always noise in the system. My studying of mathematics did not advance humanity in any way. It is not part of some grand scheme which will permanently alter human knowledge. My studies were an action that advanced myself, and myself only.

My new framing came apparent to me through a conversation with a friend. Lovingly, he called me a pompous prick. His point was not to insult me, but to highlight that pursuing research with the intention of grand advancement is silly. No matter how arrogant, no matter how noble. Truthfully, most research is incremental, cared by no one but yourself and maybe a handful of others if you're lucky.

I pursue research because I enjoy building solutions with math and want to offer positive contributions towards humanity, no matter how marginal. I care very little to make a name for myself. Yet regardless of how I feel, my friend is right. LLMs notwithstanding, most of what I do{{ footnote() }} will continue to be noise in the system. That is my bitter lesson.

Is being noise inherently a bad thing? I think not. There are plenty of tailors and seamstresses despite the fashion industry creating clothes for pennies at scale. Clearly, someone values their work. More on topic to mathematics, there are plenty of reading groups which do not pursue publication. Maybe noise is subjective to the beholder.

The grand fear underpinning this entire section is whether society will ever deem me as noise. Because something needs to bring food to the table. I suppose my error is conflating substantial advancement with making ends meet in research jobs, though it does feel really good to know your ideas are helping others.

{% footnote_body() %}

Don't get the impression that I believe my actions lack meaning altogether. That is absolutely not what I am communicating here. Those I've tutored probably saw me as useful signal over noise, for instance. The concern is more about whether my individual actions will be viewed as increasingly nosier in the grand scheme of things.

{% end %}

# To Be, or Not to Be

To understand my concerns over ownership and integrity, it is necessary to walk through my history with the project.

I began working on the project in July, after I had mentally recovered from my qualifying exams. The goal was to balance statistical efficiency and privacy concerns for survival curve estimates. My advisor and I believed that the problem was trivial. Indeed, we spent a month ironing out a method, which was mostly busywork and learning the field. By August, an outline for our method was complete. By September, we finished most of our simulation studies and proofs of various statistical consistencies. We believed the project to be over, with small details and a manuscript as the final task.

Alas, I had an uneasy feeling that something was wrong towards the end. Upon careful inspection, I realized a critical oversight that jeopardized all of our privacy objectives. In that moment, it was apparent to me that the problem is far more complicated than either of us had believed. So we started over from scratch.

Addressing my oversight proved to be very difficult, in large part because I had little exposure to both privacy and survival analysis prior to this project. I conversed with some peers about ideas, and they helped immensely. After some time, they recommended posing the problem to a large language model. At first I was hesitant, but considering the various math announcements, along with my running into dead ends, I figured it's worth an attempt.

I decided to give GPT-6 Sol a chance. Astoundingly, it proved to be immensely helpful, both for correcting my misunderstandings, as well as making progress. I finished an outline for the current method within two weeks{{ footnote() }}. After another week, I finished the proofs of correctness and statistical consistency.

Up until my use of GPT-6, the extent of my LLM usage was the AI summary on Google for basic definitions. I avoided them due to skepticism. Out of principle, I dislike how invasive{{ footnote() }} tech companies are, as well as the various controversies surrounding them. My main gripe, however, lies with growth and integrity. The two questions holding me back for all that time were the following.

1. To what extent will their usage sacrifice my learning ability and research skills?
2. To what extent will their usage sacrifice my ownership over this solution, and consequentially, my title as a researcher?

And now that I bit the bullet, I am facing these questions head on.

To begin with the first, I am jaded over two related phenomena. The first is cognitive surrender. It begets learned helplessness that is damaging outside job responsibilities. Models producing plausible nonsense exacerbates this problem deeply. The second is anecdotes of those slopping their way through academia. Aside from compounding publish-or-perish problems, I really question how one is comfortable tying their name to something they don't even understand.

I made a conscious effort to use GPT-6 as responsibly as possible. And despite that, the fears remained. What struck me hardest was the vastly different learning environment. My undergrad curriculum placed great emphasis on struggle and failure. The moments where I learned most came after I spent a grave amount of effort bashing my head against a wall. Established mathematicians today certainly honed their skills through a similar process. Yet now, it feels foolish to do so when my confusions can be perfectly explained at the click of a button and some back-and-forth. Even though I learn something new each time, I feel as if I turn my brain into a mindless zombie, one small piece at a time, à la cognitive surrender.

My second concern is more along the lines of integrity as a researcher. To some extent, I am being harsh on myself. It's not like I prompted the model to handle everything, there is still a component of myself in the solution. At the bare minimum, my use of GPT-6 was not nearly as bad as others in academia. Nevertheless, the concerns remain, for I felt I traded my title for ease. After all, being better than the worst does not imply correctness.

Both concerns were more easily addressed with the same friend from before. He was far more critical of what I had to say, and for good reason. For the sacrificing of learning ability and research skills, he largely disagreed. His main point was that introducing skepticism and actively challenging everything mitigates many of my worries. In fact, because of my math background, he argued that structuring learning environments is now easier than ever, though it is important to maintain intellectual curiosity and hardship.

Normally, I would need more evidence to believe in the efficacy for learning, but for specifically mathematics, I've come to agree. Unlike science, humanities, and most other fields, mathematics is unique in that the pursuit of answers is significantly more straightforward. Studying established mathematical theory is very logical, for everything is either true or false. The dichotomy is blurrier near the boundaries of novel research, yet it's still better defined than other fields. LLMs excel{{ footnote() }} in these environments, for they are great at exploring large combinatorial spaces.

For the point on integrity, my friend was very critical. Specifically, he disliked my use of "ownership", which is what led to "pompous prick". From one perspective, my output is a direct result of my academic history of professors, textbooks, colleagues, etc. I can only claim ownership over a vague process of synthesizing ideas, and maybe some increments. At the crux though, he rejected any connection between ownership and research identity. Ultimately, the values are contributing to scholarship and responsibility. To solve problems because they interest you, without overly attributing yourself. Put differently, research is more about discovering stories for ideas rather than taking credit for them. Whether I feel I own the solution is irrelevant, for my efforts brought it into existence.

Building on the last point, the framing of my concern is a bit unfair. Each of the examples in the introduction are LLM-**assisted** results. No one prompted the LLM to "solve the Riemann hypothesis". The mathematicians spearheading each contribution all have at least 10 years of experience. It is unlikely that anyone else could have achieved such a result.

A similar sentiment exists for me. My work is LLM-**assisted**. It was precisely my background and refining of the trajectory that led to the solution. Because these models have astronomically more activations than the number of atoms in the universe, the result I achieved was likely guided by my input rather than the model's exploration alone. Still, both my friend and I conceded that these models only get better. A few years down-the-line, we may find that the best mathematicians are also the best chess players.

I doubt the growing capabilities of LLMs imply the obsolescence of research jobs altogether, but it nevertheless changes the role substantially, perhaps in ways that leave me uneasy. In the dystopian world where the role consists only of prompting, can I even call myself a researcher?

{% footnote_body() %}

There is a bit of history I'm omitting. I started working with it using my second idea. Within a week, the LLM found a paper publishing the exact idea. So I started over once again. The third idea, discussed here, took about two weeks to flesh out.

{% end %}

{% footnote_body() %}

So much so that I switched to Linux after Microsoft kept forcing bloat onto my system and breaking compatibility with video games. That decision spiraled into switching to FOSS as much as I could.

{% end %}

{% footnote_body() %}

See: Riemann hypothesis, Navier-Stokes, $abc$-conjecture, etc.

{% end %}

# Going Forward

There are many sentiments to take away from this blog. There are even more tensions. The truth of the matter is that I'm unlikely to resolve most of them anytime soon. Nevertheless, I feel much better now than I did a few months ago while formulating these existential crises.

What is my stance on LLM usage? For one, I will never use it for any creative activity, in particular writing. Differentiation in approach matters significantly for such activities, and that is where I believe the human component shines most.

There are some tasks I feel no shame offloading onto an LLM though, such as front-end development. I find it tedious, and my attempts to improve that skill often left me more frustrated. Coding in general is a weak point for me, so I've found LLMs helpful with debugging. Of course, I avoid vibe-coding in major tasks, for I find that just as irresponsible as slopping through academia.

Prior to writing this blog, my stance on usage was very hesitant. I viewed LLMs more as a cheap solution than a legitimate means, and generally shunned them except for mundane tasks. I feel less confident in this belief now. No matter what I think, my work with GPT-6 legitimately improved my understanding and helped me come up with a solution. And while I understand the solution in its entirety with good intuition, I cannot claim this is an intuition formed through my thoughts alone.

I grow more and more doubtful about the necessity of claiming intuitions came only from myself. I feel this is an insult to those who taught me. More to the point, I feel that desiring such self-sufficiency is unrealistic and edges ever so closer to pompous prick territory. Still, it is important for me to possess the means by which to solve problems. Otherwise, I truly am contributing nothing.

Going forward, I'll probably continue to use LLMs for learning new mathematical theory. My friend is right on the money, as those learning environments are incredibly productive. Fascinatingly, they have the same efficacy as the conversations in office hours with my favorite professors. I'm less convinced in the efficacy for learning environments outside mathematics though, and probably won't venture there too much, if at all.

For use in research, I am still at a major crossroads. There's a balance between my development and my productivity, although there probably is no golden rule for the tipping point. I will need to adapt on a case-by-case basis. At the very least, tedious algebra that can take me days now can take me minutes. Same with mundane software implementation details, although my stance on coding is largely the same.

There is a chance that my worries of obsolescence won't manifest as I believe. Yet at the end of the day, I don't think it matters too much how I feel. These technologies exist and will continue to get better. The question I should be asking isn't what I would do in a counterfactual world without them, but what is the best way to adapt going forward. The answer evolves both with myself and with the growing capacities of these models.
