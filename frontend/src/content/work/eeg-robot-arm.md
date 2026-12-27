---
title: Turning brain signals into robot commands
summary: A student project that measures the electrical activity of the brain and converts it into movements for a robot arm. I managed it and helped to engineer the software.
role: Project manager and engineer, with Monash DeepNeuron
start: "2025-03"
end: "2025-08"
order: 2
poster: ../../assets/media/eeg-robot-arm.jpg
alt: A robot arm moves in a laboratory beside a frame of white pipes
caption: The robot arm moves in the laboratory in October 2025. The recording shows its motion and does not show what commanded it.
video: ../../assets/media/eeg-robot-arm.mp4
tools: [Python, PyTorch, Apache Kafka, Lab Streaming Layer, Docker, Emotiv headset, Universal Robots arm]
repo: MonashDeepNeuron/Motorola-Dream-Machine
stages:
  - name: Recording
    detail: An Emotiv headset records the brain's electrical activity.
  - name: Frequencies
    detail: A program measures the power in five bands of frequency.
  - name: Rule
    detail: A fixed rule turns the strongest bands into a direction of movement.
  - name: Limits
    detail: Movement stops along any axis that nears its limit.
  - name: Commands
    detail: A second program can send the movements to a Universal Robots arm.
needs:
  - What moved the arm in the recording of 8 October 2025. The page says that the recording does not show it.
  - Why the team chose these parts, and one alternative that you rejected.
  - A measured result, such as the delay from signal to movement.
  - Which parts you built yourself and which parts others built.
  - The month in which the project ended. The page says August 2025, and the last change to the code came in October.
---

## The problem

The electrical activity of the brain can be recorded by electrodes on the scalp, a method called electroencephalography (EEG). The project explored how such a signal could become commands for a robot arm.

## What I did

I managed the project and helped to engineer the software between the headset and the arm. Monash DeepNeuron, a student team at Monash University, carried out the work with a grant from Motorola.

## How it works

The repository holds two routes from the signal to a command. The first, which is drawn above, reads a recording and measures the power in five bands of frequency. A fixed rule assigns a direction to each band, such that the strongest bands decide where the arm should go. It makes no attempt to infer what the person intends.

The second route is meant to make that inference. Samples travel through Apache Kafka, which passes messages between programs, to a neural network called EEG2Arm, which chooses one of five commands. This route is unfinished, because the network has not been trained on real recordings.

## What governed the design

The output is meant to move a real machine, so a wrong command has physical consequences. Both routes therefore limit the movement that they may request, and the second also refuses a command when the network is not confident enough.
