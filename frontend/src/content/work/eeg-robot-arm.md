---
title: Turning brain signals into robot commands
summary: A grant project with Motorola Solutions, which set out to turn brain signals from a headset into movements of a robot arm, so that people with disabilities could move things without their limbs.
role: Project manager and engineer, Monash DeepNeuron, on a grant from Motorola Solutions
start: "2025-03"
end: "2025-10"
order: 2
poster: ../../assets/media/eeg-robot-arm.jpg
alt: A robot arm moves in a laboratory beside a frame of white pipes
caption: The robot arm moves beside a frame of pipes in the laboratory, October 2025.
video: ../../assets/media/eeg-robot-arm.mp4
stages:
  - name: Record
    detail: An Emotiv headset records the brain's electrical activity.
  - name: Separate
    detail: Software splits the signal into bands of frequency, such as alpha and beta.
  - name: Decide
    detail: The strength of the bands is turned into a direction of movement.
  - name: Move
    detail: The direction is sent to a Universal Robots arm as a speed.
tools: [Python, PyTorch, Apache Kafka, Lab Streaming Layer, Docker, Emotiv headset, Universal Robots arm]
repo: MonashDeepNeuron/Motorola-Dream-Machine
links:
  - label: Video of the project
    url: https://www.youtube.com/watch?v=gy8rWe713js
  - label: The project at Monash DeepNeuron
    url: https://deepneuron.org/oc-projects
---

## The project

This was a grant project with Motorola Solutions, carried out by Monash DeepNeuron, a student team at Monash University. The purpose was to build and innovate together: Motorola provided the grant, supported the work and reviewed our projects.

## My contributions

I managed the project. I also built the simulation of the arm and its controller, the program that turns a recording into movements, and the connection to the headset. Kartik Vashishta built the main data pipeline, and Joshua Chua the neural network.

## What resulted

We built software that takes a recording from the headset through to commands for the arm. Monash Engineering presents the project in a short video. The public repository holds an earlier version of the software.
