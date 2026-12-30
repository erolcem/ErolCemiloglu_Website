---
title: Library for Universal Robots arms
summary: A general controller for Universal Robots arms, in simulation or on hardware, which became the foundation of my other projects with the arm.
start: "2025-07"
end: "2025-09"
order: 5
poster: ../../assets/media/eeg-robot-arm.jpg
alt: A robot arm with a gripper reaches over a frame of white pipes in a laboratory
caption: A Universal Robots arm moved from this library.
video: ../../assets/media/eeg-robot-arm.mp4
repo: erolcem/Universal_robotics_controller
tools: [Python, ur_rtde, ROS 2, URSim, Docker, UR10e arm]
links:
  - label: Earlier iteration in ROS 2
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

I began with a draft in ROS 2, packed in a container so that a simulated arm would start in the same way on any environment. I then wrote the library in Python, starting from the arm control that I had made for [the brain signals project](/work/eeg-robot-arm). It moves the arm to a pose or by a small step, and it can follow a file as another program adds commands to it.
