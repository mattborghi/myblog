---
title: Compound Robotics Agent
tagline: Breaking the giant-agent monopoly with a fast router, local SLMs, safety validators, and offline LoRA distillation.
category: Physical AI
status: Open Source Lab
order: 3
github: https://github.com/mattborghi/compound-robotics-agent
stack:
  - Python
  - Ollama (qwen2.5:7b)
  - LoRA Distillation
  - Strict JSON Schema
  - Robotics Simulation
highlights:
  - Branch-by-branch evolution from monolithic cloud LLM prototype to vendor-independent Compound AI System
  - "Natural System 2 / System 1 split: frontier model plans rarely, local SLM handles 70%-90% of routine motion primitives"
  - Deterministic safety and schema validator catches invalid actions before touching the tabletop robot simulator
---

## Why Robotics Exposes Monolithic Cloud Agents

A single natural-language manipulation goal (*"Sort the blocks, place the glass cup safely, and fold the cloth"*) triggers 10-30 sequential perception, motion, and verification calls. Waiting 1-3 seconds per step on a cloud frontier model breaks real-time loops, multiplies token costs, and fails offline.

## System 2 / System 1 Architecture

- **Fast Router:** Classifies each step as either a routine motion primitive (`move_to`, `grasp`, `place`, `fold_cloth`) or a complex planning / fault-recovery step.
- **Local SLM (System 1):** `qwen2.5:7b` running locally via Ollama with strict JSON schema decoding handles the vast majority of steps at low latency and zero marginal API cost.
- **Safety Validator & Fallback:** Every proposed action passes through a deterministic safety and schema validator; unsafe or ambiguous outputs escalate cleanly to the cloud planner.
- **Offline LoRA Distillation:** Verified execution traces feed back into lightweight task-specific LoRA adapters.
