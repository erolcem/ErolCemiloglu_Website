---
title: A Python library for Universal Robots arms
summary: A general controller for Universal Robots arms, in simulation or on hardware, which became the foundation of my other projects with the arm.
start: "2025-07"
end: "2025-09"
order: 5
poster: ../../assets/media/eeg-robot-arm.jpg
alt: A robot arm with a gripper reaches over a frame of white pipes in a laboratory
caption: A Universal Robots arm moves beside a frame of pipes in the laboratory.
video: ../../assets/media/eeg-robot-arm.mp4
repo: erolcem/Universal_robotics_controller
tools: [Python, ur_rtde, ROS 2, URSim, Docker, UR10e arm]
links:
  - label: The early draft in ROS 2
    url: https://github.com/erolcem/construction-robotics-pipeline
stages:
  - name: Command
    detail: A program, or a line added to a file, gives the next pose or step.
  - name: Check
    detail: For a real arm, a speed or a pose beyond the set limits is refused.
  - name: Send
    detail: The command goes to the arm over the RTDE interface.
  - name: Move
    detail: A simulated or a real arm carries it out.
---

## The project

This is a general controller for Universal Robots arms. A program can be tried on the manufacturer's simulator and then run on a real arm, with only a file of settings to change.

## What I built

I began with a draft in ROS 2, packed in a container so that a simulated arm would start in the same way on any Ubuntu computer. I then wrote the library in Python, starting from the arm control that I had made for [the brain signals project](/work/eeg-robot-arm). It moves the arm to a pose or by a small step, and it can follow a file as another program adds commands to it.

The real arm at first refused every connection. It has to call back to the computer that controls it, and one field in its settings held the wrong address.

## What resulted

The code first moved a real arm, a UR10e, in July 2025. I then extended the code with a gripper, a mobile base, and commands to pause, resume and change speed, to carry pipes to a scaffold as in [the voice assistance study](/work/voice-controlled-handover).

One limit remains. The library checks where a pose lies, but for a small step it checks only the speed, so the arm's own safety system is the last safeguard.
