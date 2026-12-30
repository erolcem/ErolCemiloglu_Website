---
title: Turning brain signals into robot commands
summary: A grant project with Motorola Solutions, which set out to turn brain signals from a headset into movements of a robot arm, so that people with disabilities could move things without their limbs.
role: Project manager and engineer, Monash DeepNeuron, on a grant from Motorola Solutions
start: "2025-03"
end: "2025-10"
order: 4
poster: ../../assets/media/motorola-dream-machine.webp
alt: A robot arm moves in a laboratory beside a frame of white pipes
caption: The robot arm moves from set emotiv inferences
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

This was a grant project with Motorola Solutions, carried out by [Monash DeepNeuron](/experience#deepneuron-technical-lead). It set out to turn brain signals from a headset into movements of a robot arm, so that people with disabilities could move things without their limbs

## My contributions

I managed the project. Building the simulation and kinematics logic of [the arm and its controller](/work/ur-arm-library), using a docker framework. Further I built the underlying mathematics and program that turns a recording into movements, and the connection to the headset, which used apache kafka. This data pipeline was assisted with Kartik Vashishta, and Joshua Chua the neural network.

## What resulted

We built software that takes a recording from the headset through to commands for the arm. Monash Engineering presents the project in a [short video](https://www.youtube.com/watch?v=gy8rWe713js).

## Observations 

EEG is useful for a small classification of different actuations, like buttons. However even with lightning fast inference and data transmission time, brain waves sit in the 0.5-60 Hz range, making them very slow for practical use.
