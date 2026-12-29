---
title: A summary of my research paper
summary: AI-assisted voice control in human–robot collaboration - 5 min read
date: "2026-12-29"
poster: ../../assets/media/voice-controlled-handover.jpg
alt: A person in a motion-capture suit works at a scaffold frame while a robot arm on a mobile base brings a white pipe
caption: The robot fetches a pipe and brings it to the scaffold, where a person is ready to fix it in place.
video: ../../assets/media/voice-controlled-handover.mp4
project: voice-controlled-handover
---

I co-wrote this paper with Tanghan Jiang and Yihai Fang at Monash University. Whilst you can [read it in full](https://doi.org/10.22260/ISARC2026/0132) or [watch Tanghan present it](https://www.youtube.com/watch?v=VsCnxlAE23w) in 12 minutes, this post provides a brief summary.

As robots are incorporated into more and more fields within construction, we continue to find practical bottlenecks to their adoption. An evergreen challenge has been that a robot cannot understand staff who have no technical training. Could large language models provide inferences that a robot can act on, such that safety and effectiveness improve significantly?


## Building an intelligent robot

We incorporated a large language model directly into the robot's software, which provided a more natural way to control it, and compared this with the same robot without a voice. The assistant announced what the robot was doing, and we limited its control to four actions:

- **Pause** stopped the robot where it was.
- **Resume** let it carry on.
- **Slower** reduced its speed by a step.
- **Faster** raised its speed by a step.

The robot obeyed nothing beyond these four, and better yet, nobody had to recite them exactly. The model could infer them from anything spoken.


## The experiment

21 people each assembled part of a small scaffold with the robot. A robot arm on a mobile base fetched four pipes, and held each in position at the frame while the participant tightened the clamps. 

Everybody did this twice, once with the control robot and once with the voice assistant.  We recorded the movement of the person and the robot, and each participant answered a questionnaire after each round.


## Conclusion: LLMs had benefits

People stood ready for about 15 seconds before each handover for the assistant instead of 25. And a reduction held true for every single experiment. Which was a marker of greater safety perception. And participants also felt that the work went better in the questionnaires that followed. 


## And surprises?

Their workload score rose from 43 to 61 out of 100, chiefly because they felt pressed for time. There was also an incentive to be the fastest, which may have added to that pressure.

The conclusion seemed to be a trade. The voice made the work smoother and more trusted in some aspects, but it was also met with a greater cognitive load, so there may be a downside to leaving too much control to a co-worker that speaks.


## Actions speak louder than words

There is a second surprise in the results, when we asked people how safe they felt and how much they trusted the robot, their answers hardly changed. Yet the way they moved did change. They stopped bracing so early for each handover, which we read as greater confidence in what the robot was about to do.

One marker of trust therefore improved significantly while the questionnaire reported almost nothing. Thus, somebody who looked at the questionnaire alone might conclude that trust had hardly changed at all.

## A deeper question

This is where this study opens a deeper and more complex discussion. In that, there is still a noticeable research gap in studying perceived safety and effectiveness together. After all, a robot needs both to be of real use, and studies are still emerging on how to determine them by anything beyond a questionnaire.

Questionnaires are useful and well standardised, but they look back on a task retroactively. They are tend to treat trust reductively when in reality it is something that shifts from moment to moment.

We therefore researched signs in how people moved, and considered three:

- **Reaction time** is how long a person stood ready before the robot released the pipe. A shorter time suggests that they trusted its timing and did not feel the need to prepare early.
- **Attention** is how much of the time a person's head was turned towards the robot's gripper. Somebody who trusts a robot should need to watch it less. It did fall with the voice assistant, but the change was not statistically significant, so we draw no conclusion from it.
- **Distance** is how much room a person leaves between themselves and the robot. We did not use it, because our participants were stationary while they worked.

Safety and usefulness can pull against each other. A robot must not harm the person beside it, yet one so cautious that it halts at every false alarm will soon stand unused in a corner.  Perhaps this is one reason why so few have found their way onto our building sites. Somewhere between the balance of safety and efficiency is a robot that people will both trust and want to work with, but to find it, we must first learn to recognise trust when we see it. Our participants did not tell us that they trusted the robot more. They simply stopped bracing for it. What else might people be telling us without saying a word?
