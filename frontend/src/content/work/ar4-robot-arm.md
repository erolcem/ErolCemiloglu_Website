---
title: Building an AR4 robot arm
summary: I built a robot arm with six axes from scratch, which took 3D printing, mechanical assembly, soldering, wiring, kinematics testing and firmware implementation.
start: "2026-02"
end: "2026-02"
order: 2
poster: ../../assets/media/ar4-robot-arm.jpg
alt: A metal robot arm stands on a wooden board beside its wiring and a laptop that shows the control program
caption: The arm moves on the bench using a self made controller.
stages:
  - name: Print
    detail: Parts for the arm are made on a 3D printer.
  - name: Assemble
    detail: The parts and the motors are put together into six joints.
  - name: Wire
    detail: The electronics are soldered and wired to the motors.
  - name: Test
    detail: The joints are moved and tested, and faults are diagnosed.
video: ../../assets/media/ar4-robot-arm.mp4
tools: [3D printing, Mechanical assembly, Soldering, Wiring, Stepper motors, Arduino]
links:
  - label: The AR4 design
    url: https://www.anninrobotics.com
needs:
  - When the building of the arm began and ended. The page gives only the month of the recording.
  - One thing that went wrong, and how you solved it.
---

## The hardware

I built this arm from parts to movement, as part of [my work at MindPerfect](/experience#mindperfect-engineer). I 3D printed parts, assembled the structure and its six joints, soldered the electronics, and wired the motors to their controller.

## Testing and diagnosis

I tested the joints, and diagnosed the faults that appeared in them. This also required joint kinematics, which relates the angles of the joints to the position of the tool at the end of the arm. And further, built the firmware that it would run on for basic movement. 

## Where it stands

The arm moves on the bench under its control program, as the recording shows, and is a foundation for further tasks. The design is the AR4, by Chris Annin of [Annin Robotics](https://www.anninrobotics.com), who publishes it for others to build.
