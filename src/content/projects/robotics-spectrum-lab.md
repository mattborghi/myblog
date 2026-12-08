---
title: Robotics Spectrum Lab
tagline: Hands-on robotics software lab spanning classical control and SLAM to imitation learning, RL, and world models.
category: Robotics
status: Active Study Lab
order: 5
cover: /myblog/projects/robotics-slam.png
secondaryImage: /myblog/projects/robotics-rrt.png
stack:
  - Python
  - NumPy / SciPy
  - Matplotlib
  - PyTorch
  - MuJoCo
  - uv
highlights:
  - "Hybrid design: fast 2D CPU scripts for mathematical intuition, PyTorch + MuJoCo where 3D contact physics matter"
  - "Phase 1 ready to run: PID, Forward/Inverse Kinematics, MPC, 2D EKF-SLAM, and RRT* motion planning"
  - Progressive roadmap through ACT, Diffusion Policy, Flow Matching, PPO Sim-to-Real, VLAs, and Latent World Models
---

## Building End-to-End Robotics Intuition

Modern robotics stacks span four decades of ideas, from PID loops and EKF-SLAM to diffusion policies and latent world models. Robotics Spectrum Lab organizes those layers into a single, reproducible `uv`-managed codebase.

## Four-Phase Progression

1. **Classical Robotics Foundations (Ready):** PID control, inverse kinematics, Model Predictive Control (MPC), 2D EKF-SLAM, and RRT* path planning with instant visual diagnostic plots.
2. **Imitation Learning:** Teleoperation, Behavior Cloning, Action Chunking with Transformers (ACT), Diffusion Policy, and Flow Matching.
3. **RL & Sim-to-Real:** PPO from scratch, reward shaping, domain randomization, and MuJoCo contact transfer.
4. **Frontier Robot AI:** Vision-Language-Action (VLA) architectures and latent world models for planning in imagination.
