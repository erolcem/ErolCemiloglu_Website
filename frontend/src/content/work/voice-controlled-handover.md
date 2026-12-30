---
title: Talking to a robot while building with it
summary: Experimented on 21 people to assemble scaffolding with a robot, once in ignorance and once with an integrated voice assistant. Speech improved safety perception but raised the workload.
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
  what: Time spent standing ready before each handover (reaction time)
  unit: s
  basis: The time fell for all 19 people whose recordings were complete. Workload rose from 43.4 to 61.4 on the NASA Task Load Index.
  values:
    - label: Silent robot
      value: 25.2
    - label: With LLM voice
      value: 15.2
stages:
  - name: Collect
    detail: The arm picks up a pipe, and the mobile base drives it to the scaffold.
  - name: Align
    detail: The arm moves the pipe into the clamps, which the person has prepared.
  - name: Release
    detail: The arm lets the pipe go, and the person tightens the clamps.
  - name: Return
    detail: The base goes back for the next of the four pipes, while the person fits additional clamps.
tools: [ROS 2, Python, UR10e arm, MiR100 mobile base, Xsens and OptiTrack motion capture]
links:
  - label: Published paper
    url: https://doi.org/10.22260/ISARC2026/0132
---

## The experiment

A robot arm on a mobile base carried four pipes, one at a time, to a person who fixed each to a scaffold frame. All 21 participants did this twice. In one trial the robot worked silently and ignorantly, and in the other it announced what it was doing and obeyed four distilled commands via a large language model integrated into the system: pause, resume, slower and faster. 

## My contributions

I designed, built, and ran the experiment under the supervision of Tanghan Jiang (phd) and professor Yihai Fang at Monash University. I recorded the motion of the people and the robot, processed the measurements in Python, and co-wrote the paper.

## What resulted

| Measure | Silent robot | With voice |
| --- | --- | --- |
| Time spent standing ready before each handover | 25.2 s | 15.2 s |
| Workload, by the NASA Task Load Index | 43.4 | 61.4 |
| Perceived performance, from 1 to 5 | 3.5 | 4.1 |
| Trust in safe operation, from 1 to 5 | 4.1 | 4.1 |

The time spent standing ready fell for all 19 people whose recordings were complete, and participants felt that the task went better. They also reported a heavier workload, most of all in time pressure. People looked at the robot somewhat less, but only 11 recordings could be used for that measure, and the difference was not statistically significant.

![Two graphs with a pair of points for each person. Attention to the robot falls for most of 11 people, from a median of about 24 to 17 per cent. Reaction time falls for all 19 people, from a median of about 26 to 15 seconds.](../../assets/media/voice-study-attention-and-time.png "Each dashed line joins one person's two trials. The baseline is the silent robot, and AI-assisted is the robot with voice. Figure 5 of the paper.")
