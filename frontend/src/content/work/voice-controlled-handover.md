---
title: Talking to a robot while building with it
summary: We asked 21 people to assemble scaffolding with a robot, once in silence and once with a voice assistant. Speech shortened the wait and raised the workload.
role: Research assistant and co-author
start: "2025-05"
end: "2026-02"
order: 1
poster: ../../assets/media/voice-controlled-handover.jpg
alt: A robot arm on a mobile base holds out a white pipe to a person crouching beside a scaffold frame
caption: The robot brings a pipe to the scaffold, where a person in a motion-capture suit is waiting to fix it in place.
video: ../../assets/media/voice-controlled-handover.mp4
result: 10 seconds less waiting before each handover
measure:
  what: Time spent standing ready before each handover
  unit: s
  basis: The time fell for all 19 people whose recordings were complete. Workload rose from 43.4 to 61.4 on the NASA Task Load Index.
  values:
    - { label: Silent robot, value: 25.2 }
    - { label: With voice, value: 15.2 }
tools: [ROS 2, Python, UR10e arm, MiR100 mobile base, Xsens and OptiTrack motion capture]
links:
  - label: Published paper
    url: https://doi.org/10.22260/ISARC2026/0132
needs:
  - Which parts of the experiment and the analysis were yours, since the paper has three authors.
  - What you would change if you ran the experiment again.
---

## The problem

Somebody who is fixing a pipe to a scaffold has no hand free for a control panel. Speech is an obvious alternative, yet speaking to a machine also takes attention. We wanted to know what a voice assistant gives to a person working beside a robot, and what it costs them.

## What I did

I designed and ran the experiment with Tanghan Jiang and Yihai Fang at Monash University. I recorded the motion of the people and the robot, processed the measurements in Python, and co-wrote the paper.

## The experiment

A robot arm on a mobile base carried four pipes, one at a time, to a person who fixed each to a scaffold frame. All 21 participants did this twice. In one trial the robot worked silently, and in the other it announced what it was doing and obeyed four spoken commands: pause, resume, slower and faster. The robot followed the same route and made the same planned movements in both trials, so that any difference could be traced to the voice.

## What governed the design

Two motion-capture systems had to agree on time and place. One followed the robot at 120 samples a second and the other followed the person at 60. Each recording therefore began with a wave of a wand, which left a sharp peak in both signals and allowed us to align them.

We also needed to know when a person was watching the robot, without tracking their eyes. We used the direction of the head instead. A fixed angle would have counted people as attentive more or less readily according to their distance, so we asked whether the head pointed within one metre of the robot's gripper, however far away it was.

## What resulted

| Measure | Silent robot | With voice |
| --- | --- | --- |
| Time spent standing ready before each handover | 25.2 s | 15.2 s |
| Workload, by the NASA Task Load Index | 43.4 | 61.4 |
| Perceived performance, from 1 to 5 | 3.5 | 4.1 |
| Trust in safe operation, from 1 to 5 | 4.1 | 4.1 |

The time spent standing ready fell for all 19 people whose recordings were complete, and participants felt that the task went better. They also reported a heavier workload, most of all in time pressure. Trust and the sense of safety did not change reliably. People looked at the robot somewhat less, but only 11 recordings could be used for that measure, and the difference was not statistically significant.

The paper appeared in the proceedings of the 43rd International Symposium on Automation and Robotics in Construction, held in Singapore in 2026.
