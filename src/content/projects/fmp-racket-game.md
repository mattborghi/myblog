---
title: FMP Racket Arena
tagline: Browser-based 3D physics Tennis & Padel-Lite against a Unitree G1 humanoid running ETH Zurich's 50 Hz FMP RL policy.
category: Simulation & Games
status: Playable WebGL Prototype
order: 4
cover: /myblog/projects/fmp-padel.png
secondaryImage: /myblog/projects/fmp-tennis.png
github: https://github.com/mattborghi/fmp-racket-game
stack:
  - Three.js
  - MuJoCo WASM
  - Reinforcement Learning
  - Flow-Matching Motion Prior (FMP)
  - Unitree G1
highlights:
  - Dual full physics-simulated Unitree G1 humanoids running a pretrained 50 Hz RL motion prior right in the browser
  - Switchable Tennis (1v1) and Padel-Lite (glass-wall rebounds) game modes
  - Custom 3D stadium with 4-sided tiered grandstands and instanced animated crowd
---

## Whole-Body Humanoid Control in the Browser

FMP Racket Arena brings cutting-edge humanoid reinforcement learning straight into a web browser. Both sides of the net are full physics-simulated **Unitree G1** humanoids powered by ETH Zurich's pretrained **Flow-Matching Motion Prior (FMP)** 50 Hz policy running on MuJoCo WASM and rendered with Three.js.

## Game Modes

- **Padel-Lite:** Features enclosing glass walls with lively rebounds, rewarding positioning and anticipation against the humanoid opponent.
- **Tennis:** Classic 1v1 court view with full physics rallies and responsive footwork driven by the RL controller.
