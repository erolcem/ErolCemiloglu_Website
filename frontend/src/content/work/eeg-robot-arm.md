---
title: Moving a robot arm with brain signals
summary: One streaming pipeline joins an electroencephalography (EEG) headset, a neural network and a robot arm. I managed the project and helped to engineer it.
role: Project manager and engineer, with Monash DeepNeuron
start: "2025-03"
end: "2025-08"
order: 2
poster: ../../assets/media/eeg-robot-arm.jpg
alt: A robot arm moves in a laboratory beside a frame of white pipes
caption: The arm moves in the laboratory during a recording of October 2025.
tools: [Python, PyTorch, Apache Kafka, Lab Streaming Layer, Docker, Emotiv headset, Universal Robots arm]
repo: MonashDeepNeuron/Motorola-Dream-Machine
stages:
  - name: Headset
    detail: An Emotiv headset records the EEG signal.
  - name: Streaming
    detail: Lab Streaming Layer and Kafka carry the samples.
  - name: Frequencies
    detail: The signal is converted into its frequency content.
  - name: Model
    detail: A network called EEG2Arm infers the intended movement.
  - name: Safety check
    detail: Each command is validated before it is sent.
  - name: Robot arm
    detail: A Universal Robots arm carries out the movement.
needs:
  - Why the team chose these parts, and one alternative that you rejected.
  - A measured result, such as the accuracy of the model or the delay from signal to movement.
  - Which parts you built yourself and which parts others built.
  - Whether the recording of 8 October 2025 shows the EEG2Arm model in control. The repository lists training on real data and the physical arm as undone.
  - The month in which the project ended. The page says August 2025, and the last change to the code came in October.
---

## The problem

People can imagine a movement without making it, and doing so changes the electrical activity of the brain in ways that electrodes on the scalp can record. The project set out to turn that activity into commands for a robot arm in real time.

## What I did

I managed the project and helped to engineer the pipeline that carries the signal from the headset to the arm. Monash DeepNeuron, a student team at Monash University, carried out the work with a grant from Motorola Solutions.

## How it works

The headset's samples travel through Lab Streaming Layer, which is a system for collecting laboratory signals, and through Apache Kafka, which passes messages between programs. The pipeline converts them into frequencies, and these go to a neural network that we named EEG2Arm. The network joins a three-dimensional convolutional stage to a transformer.

## What governed the design

The output moves a real machine, so a wrong inference has physical consequences. Every command is therefore validated for safety before it reaches the arm. The system also had to run on different computers without being set up afresh on each one, which is why it is packaged with Docker.
