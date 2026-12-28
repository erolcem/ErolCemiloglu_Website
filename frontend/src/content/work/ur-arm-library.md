---
title: A Python library for Universal Robots arms
summary: It moves an arm through poses or small steps, in simulation or on hardware, within set limits of speed and workspace.
start: "2025"
end: "2025"
order: 5
repo: erolcem/Universal_robotics_controller
tools: [Python, ur_rtde, URSim, Docker]
stages:
  - name: Commands
    detail: A program or a file of commands gives the next pose or step.
  - name: Limits
    detail: On a real arm, a command beyond the limits is refused.
  - name: Connection
    detail: The library sends it over the RTDE interface.
  - name: Arm
    detail: A simulated or a real arm carries out the movement.
needs:
  - Why you built it, and what you used it for.
  - Which real arms it has moved, and when.
  - One thing that went wrong, and how you solved it.
  - A short clip of an arm moving under the library.
---

## The problem

A Universal Robots arm accepts commands over a network connection, yet a program that uses this connection directly must also manage the connection, the units and the limits by itself. A mistake in such a program moves a real machine. It therefore helps to try the same program on a simulated arm first.

## How it works

The library is written in Python over `ur_rtde`, which speaks to the arm through the manufacturer's interface for real-time data exchange. A script starts the manufacturer's simulator in a container, and one file of settings says whether the library should connect to the simulator or to a real arm. The program itself stays the same.

An arm can be told to move to a pose, given as a position and a rotation of its tool, or to move by a small step. Commands can also come from a text file with one command on each line. The library then either works through the file in order, or watches its end and follows the newest command, so that another program can steer the arm by adding lines.

## What limits the movement

For a real arm, the library checks each command before it sends it. It refuses a speed or an acceleration above the maximum in the settings, and it refuses a target pose outside a box that the settings describe along three axes.

The box is checked only for a command that names a pose. A step is sent as a velocity, for which the library checks the speed and the acceleration but not where the movement will end. The arm's own safety system remains the last safeguard.
