---
title: Simulating a fluid in real time
summary: A fluid simulator written in C++ from the Navier-Stokes equations. The mouse adds smoke and pushes it, and the flow is drawn as it is computed.
role: Project manager and technical member, Monash DeepNeuron
start: "2023-11"
end: "2024-10"
order: 3
poster: ../../assets/media/fluid-simulation.jpg
alt: Pale smoke curls and spreads across a dark square
caption: A recording of the simulator. The fluid carries the smoke away and folds it over.
stages:
  - name: Push
    detail: The mouse adds smoke and velocity to a grid of 150 by 150 cells.
  - name: Spread
    detail: Diffusion passes smoke and velocity between neighbouring cells.
  - name: Carry
    detail: The flow moves the smoke, and the velocity itself.
  - name: Correct
    detail: A pressure step removes any net flow into or out of a cell.
  - name: Draw
    detail: SFML shows the smoke or the arrows of velocity.
video: ../../assets/media/fluid-simulation.mp4
tools: [C++, CMake, SFML]
repo: MonashDeepNeuron/FluidSim
language: C++
---

## The project

This was a project of Monash DeepNeuron, a student team at Monash University, which began from an interest in astrophysical flows. It set out to solve the Navier-Stokes equations, which describe how a fluid moves, quickly enough that the flow could be watched while it was being computed.

## My contributions

I managed the project and wrote the first version of the solver: the diffusion and transport of the smoke, and then the velocity and pressure steps. I also worked on the boundaries, where the fluid meets the walls, and on building the program under Windows. Kevin Duignan built the solver into the program, and Ahnaf Masud corrected the velocity step. Aydin Ficker and Harper Jones built most of the display and the controls.

## What resulted

We built a simulator that responds to the mouse as it runs. It uses Jos Stam's stable fluids method, which traces each cell backwards along the flow to find what arrives there, so that a large time step does not make the simulation blow up.
