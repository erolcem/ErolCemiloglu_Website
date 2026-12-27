---
title: Simulating a fluid in real time
summary: A fluid simulator written in C++ from the Navier-Stokes equations, which runs across several processor cores and draws the flow as it happens.
role: Technical member and acting project manager, with Monash DeepNeuron
start: "2023-11"
end: "2024-08"
order: 3
poster: ../../assets/media/fluid-simulation.jpg
alt: Pale smoke curls and spreads across a dark square
caption: A recording of the simulator. A bright source moves through the fluid, which carries the smoke away and folds it over.
tools: [C++, OpenMP, SFML]
links:
  - label: Source code on GitHub
    url: https://github.com/MonashDeepNeuron/FluidSim
needs:
  - The numerical method that you chose, and one that you rejected.
  - The size of the grid, the frame rate and the speed gained from OpenMP.
  - Which parts you wrote yourself and which parts others wrote.
---

## The problem

The Navier-Stokes equations describe how a fluid moves, and they have no general solution that can simply be written down. A program must approximate them in small steps. The project, which began from an interest in astrophysical flows, was to do this quickly enough that the fluid could be watched while it was being computed.

## What I did

I was a technical member of the team at Monash DeepNeuron, a student team at Monash University, and acted as its project manager.

## What governed the design

Real-time display sets the constraint, because each step of the simulation must finish before the next picture is due. We wrote the engine in C++ and used OpenMP to divide the work among the processor's cores. SFML, a graphics library, provides the window and draws the result.
