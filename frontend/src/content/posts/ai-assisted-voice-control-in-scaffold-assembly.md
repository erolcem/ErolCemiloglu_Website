---
title: "A summary of my research paper: AI-assisted voice control in human–robot collaboration"
summary: Twenty-one people built a scaffold with a robot, once in silence and once with a voice assistant. They waited less, yet they felt more hurried.
date: "2026-12-29"
poster: ../../assets/media/voice-controlled-handover.jpg
alt: A person in a motion-capture suit works at a scaffold frame while a robot arm on a mobile base brings a white pipe
caption: The robot fetches a pipe and brings it to the scaffold, where a person is ready to fix it in place.
video: ../../assets/media/voice-controlled-handover.mp4
project: voice-controlled-handover
draft: true
---

I wrote this paper with Tanghan Jiang and Yihai Fang at Monash University. Whilst you can [read it in full](https://doi.org/10.22260/ISARC2026/0132) or [watch Tanghan present it](https://www.youtube.com/watch?v=VsCnxlAE23w) in 12 minutes, this post provides a brief explanation.

As robots are incorporated into more and more fields within construction, we continue to learn of practical bottlenecks to their adoption. One of the biggest has been that a robot cannot understand staff who have no technical training. Could the high-level inference of large language models, which were then just emerging, be distilled into something that a robot can act on, such that safety and effectiveness improve significantly?

## The idea

We incorporated a large language model directly into the robot's software, to give workers a more natural way to control it, and compared this with the same robot without a voice. The assistant announced what the robot was doing, and we limited its control to four actions:

- **Pause** stopped the robot where it was.
- **Resume** let it carry on.
- **Slower** reduced its speed by a step.
- **Faster** raised its speed by a step.

The robot obeyed nothing beyond these four, yet nobody had to recite them exactly. The model could infer them from other words and comments.

## The experiment

Twenty-one people each assembled part of a small scaffold with the robot. A robot arm on a mobile base fetched four pipes, one at a time, and held each in position at the frame while the participant tightened the clamps with a spanner. While the robot went back for the next pipe, the participant attached further clamps, so that there was always work to do.

![A robot arm holds a white pipe against a scaffold frame, above a person who is crouching beside it](../../assets/media/scaffold-handover.jpg "One handover. The bands on the person's head and arms hold sensors that record movement.")

Everybody did this twice, once with the silent robot and once with the voice assistant, and the order was varied between participants so that practice would not favour either one. The robot followed the same planned route and movements both times. We recorded the movement of the person and the robot, and each participant answered a questionnaire after each round.

## The good news

People stood ready for about 15 seconds before each handover instead of 25. This held for all 19 people whose recordings were usable, and participants also felt that the work went better in the questionnaires that followed.

## The surprise

Their workload score rose from 43 to 61 out of 100, chiefly because they felt pressed for time. There was also an incentive to be the fastest, which may have added to that pressure.

The conclusion seemed to be a trade. The voice made the work smoother, but it was also met with a greater cognitive load, so there may be a downside to leaving too much control to a co-worker that speaks.

## What people did and what they said

There is a second surprise in the results, and it appears once they are divided by where they came from.

| Measure | Silent robot | With voice | Significant |
| --- | --- | --- | --- |
| **From movement** | | | |
| Seconds standing ready | 25.2 | 15.2 | Yes |
| Time facing the robot | 23% | 18% | No |
| **From questionnaires** | | | |
| Workload, out of 100 | 43.4 | 61.4 | Yes |
| Performance, out of 5 | 3.5 | 4.1 | Yes |
| Safety, out of 5 | 3.9 | 4.1 | No |
| Trust, out of 5 | 4.1 | 4.1 | No |

When we asked people how safe they felt and how far they trusted the robot, their answers hardly changed. Yet the way they moved did change. They stopped bracing so early for each handover, which we read as greater confidence in what the robot was about to do. One marker of trust therefore improved significantly while the questionnaire reported almost nothing.

As Tanghan points out in the presentation, somebody who looked at the questionnaire alone could conclude that trust had hardly changed at all.

## The deeper question

This is where the study opened a deeper and more complex discussion about robot safety, efficiency and practicality. There is quite a research gap in studying perceived safety and effectiveness together, although a robot needs both to be of real use, and studies are still emerging on how to determine them by anything beyond a questionnaire.

In the presentation, Tanghan explains why that matters. Questionnaires are useful and well tested, but they look back on a task after it has ended, and they tend to treat trust as a fixed trait when it is something that shifts from moment to moment and shows in how people behave.

We therefore looked for signs in how people moved, and considered three:

- **Reaction time** is how long a person stood ready before the robot released the pipe. A shorter time suggests that they trusted its timing and did not feel the need to prepare early.
- **Attention** is how much of the time a person's head was turned towards the robot's gripper. Somebody who trusts a robot should need to watch it less. It fell with the voice, but only 11 recordings could be used and the change was not statistically significant.
- **Distance** is how much room a person leaves between themselves and the robot. We did not use it, because our participants were stationary while they worked.

Studies like this ask whether there is an objective and efficient way to learn if a robot will be both trusted and effective when it works with a human. That would be an important tool, since it could rapidly show how prototypes in these emerging fields actually function.

It matters because safety and usefulness can pull against each other. Safety is essential, yet a robot so cautious that it keeps stopping for false alarms becomes a detriment to the work, and this is possibly one reason for the slow adoption of robots today. Finding the right balance depends on having appropriate ways to measure it, and that is the question that this research left me with.
