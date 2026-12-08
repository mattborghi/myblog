---
title: NVIDIA Isaac GR00T E2E Workflow
tagline: End-to-end humanoid robot workspace and reusable agent skills for NVIDIA Isaac GR00T and Unitree G1.
category: Physical AI
status: Workspace & Agent Skills
order: 6
stack:
  - NVIDIA Isaac Sim
  - Isaac GR00T
  - Unitree G1
  - ROS 2
  - MuJoCo
  - Agent Skills
highlights:
  - Clean, isolated workspace layout for external repos and Docker volumes without polluting host environments
  - Reusable troubleshooting agent skills for Isaac Sim hangs, GPU OOMs, RealSense D455 frame limits, and ROS_DOMAIN_ID crosstalk
  - Interactive physical-ai-tutor skill guiding step-by-step humanoid curriculum progression
---

## Accelerating Humanoid Robotics Workflows

Developing and deploying humanoid policies with **NVIDIA Isaac GR00T** and the **Unitree G1** involves coordinating Isaac Sim, Docker volumes, RealSense cameras, teleoperation stacks, and ROS 2 domains.

## Reusable Agent Skills

This repository packages practical debugging knowledge into auto-discoverable `SKILL.md` modules:
- **End-to-End Physical AI Troubleshooting:** Triages RealSense D455 frame-rate limits, Isaac vs. MuJoCo teleop conflicts, and `ROS_DOMAIN_ID` crosstalk.
- **Isaac Sim Troubleshooting:** Diagnoses stage-load stalls, shader compilation freezes, Hydra/Replicator issues, and GPU OOM crashes.
- **Physical AI Tutor:** Interactive step-by-step curriculum companion.
