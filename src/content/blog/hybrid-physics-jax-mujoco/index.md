---
layout: post
title: "Building a Hybrid Robotics Physics Engine with JAX, MuJoCo MJX & Equinox"
image: ./studio_3d_showcase.png
author: [Matias Borghi]
date: 2026-12-08T19:25:00.000Z
excerpt: "Combining an analytical MuJoCo MJX rigid-body core with a data-driven Equinox neural residual to learn hard-to-model physics (stiction, ground effect, anisotropic friction, and soft sand) purely from trajectory data."
tags: ['Robotics', 'JAX', 'MuJoCo', 'SciML', 'Machine Learning']
---

Standard robotics simulators are great at rigid-body kinematics, mass/inertia matrices, and gravity — and notoriously brittle at the messy parts of reality: Stribeck stiction, gearbox backlash, rotor ground effect, spatially varying friction, or granular sand sinkage.

On the flip side, purely data-driven physics engines often drift over long horizons or struggle with out-of-distribution generalization. Inspired by **Scientific Machine Learning (SciML)** and Universal Differential Equations, I built a **hybrid physics simulator** that keeps an analytical **MuJoCo MJX** core and attaches a learned **Equinox** residual force network trained end-to-end through differentiable multi-step rollouts.

> **Source code, trained weights & 3D Studio demo:** [github.com/mattborghi/jax-hybrid-physics](https://github.com/mattborghi/jax-hybrid-physics)

## How the Hybrid Core Works

Instead of letting a neural network overwrite the next state directly, we inject it as a generalized residual force inside MuJoCo's `qfrc_applied`:

```text
state (q, q̇), ctrl (u)
   ├──► MuJoCo MJX Analytical Core  ──► base dynamics (M(q), C(q, q̇), gravity)
   └──► Equinox ResidualForceNet    ──► qfrc_applied (learned residual force)
                                              │
                                       mjx.step() (differentiable)
                                              │
                                       next state (q', q̇')
```

Key design details that make training stable:

1. **Zero-initialized output layer:** Before training starts, the hybrid simulator behaves *identically* to the analytical MuJoCo baseline.
2. **State-only supervision:** The network is never shown the hidden ground-truth forces during training — it learns them purely by backpropagating state trajectory errors `(qpos, qvel)` through `jax.lax.scan` rollouts.
3. **Curriculum rollout horizon:** Training starts with short 10-step windows and expands to 25-step windows with `optax` AdamW + cosine decay + gradient clipping, preventing long-horizon rollout blow-up.

## Four Showcase Scenarios (Out-of-Distribution Results)

To test the framework on phenomena that analytical simulators commonly miss, I benchmarked the exact same hybrid architecture across four scenarios on unseen OOD control profiles:

![Cross-Scenario Summary Dashboard](./summary_dashboard.png)

| Scenario | Unmodeled "Real-World" Physics | Baseline RMSE | Hybrid RMSE | Error Reduction | Hidden Force Recovered |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **1. 2-DOF Arm** | Stribeck stiction, asymmetric friction, torque loss, cable coupling | `6.6361` | **`0.0985`** | **-98.5%** | 59.4% |
| **2. Quadrotor** | Proximity ground effect, quadratic drag, blade-flapping pitch | `1.3338` | **`0.0396`** | **-97.0%** | 72.6% |
| **3. Planar Push** | Spatially varying roughness, body-frame anisotropic friction, swirl | `0.8696` | **`0.3562`** | **-59.0%** | 52.1% |
| **4. Soft Terrain** | Bekker sand sinkage, viscoelastic damping, lateral plowing drag | `0.4289` | **`0.0255`** | **-94.1%** | 77.2% |

In the **Soft Terrain** scenario below, the analytical baseline bounces endlessly across a rigid floor, while the hybrid model recovers the nonlinear granular plowing drag peak (~`-11 N`) and matches the ground-truth sand sinkage closely:

![Soft Terrain Comparison](./soft_terrain_comparison.png)

## One Practical Gotcha with Differentiable MuJoCo MJX

When differentiating through `mjx.step`, MJX's constraint solver (`solver.solve`) uses `jax.lax.while_loop` whenever active contacts run with `iterations > 1` — which JAX cannot reverse-mode differentiate. For Scenario 4 (`soft_terrain`), keeping MJX for rigid-body inertia/integration while expressing the analytical rigid-floor baseline as a smooth differentiable penalty force keeps gradients clean and fast on GPU.

## Real-Time 3D Interactive Showcase (MuJoCo Studio)

To inspect the difference visually, I exported the trained Equinox weights to a zero-overhead NumPy evaluator and built a **MuJoCo Studio** plugin (`studio/sim_plugin.py` + `studio/viewer_plugin.py`) that streams all four scenarios live in 3D at 60 FPS:

![MuJoCo Studio 3D Web Viewer](./studio_3d_showcase.png)

You can toggle between **Hybrid (MuJoCo + Equinox NN) [Blue]** and **Analytical MuJoCo Baseline [Red]** in real time alongside a translucent **Ground-Truth Reference Ghost [Green]**, watching the analytical baseline drift away while the hybrid model locks right onto the reference trajectory.

Check out the full repository, run the benchmarks, or launch the 3D viewer yourself at [github.com/mattborghi/jax-hybrid-physics](https://github.com/mattborghi/jax-hybrid-physics).
