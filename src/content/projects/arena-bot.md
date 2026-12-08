---
title: ArenaBot
tagline: Low-cost, open-source autonomous "Spot-Sifter" beach-cleaning robot for Argentine coastal municipalities.
category: Wildlife & Conservation
status: Active R&D (Sim-First)
order: 1
cover: /myblog/projects/arenabot.jpg
github: https://github.com/mattborghi/arena-bot
stack:
  - Python
  - YOLO11
  - ROS 2
  - Simulation
  - Raspberry Pi 5 / Jetson Orin Nano
  - Telegram / WhatsApp Alerts
highlights:
  - Target $700-$1,200 USD DIY BOM using locally repairable hoverboard BLDC hub motors and wide balloon tires
  - 3-class visual triage (scoop small plastics, GPS-alert human crews for bulky debris, preserve shells and wildlife)
  - Simulation-first ($0) validation before hardware fabrication for Playa de Necochea, Mar del Plata, and Pinamar
---

## The Problem

Commercial beach cleaners fall into two extremes: tractor-towed rakes that compact sand, burn fuel, and disturb coastal wildlife, or $50,000+ electric rovers that require dedicated human operators and sift all sand indiscriminately.

## Triage & Act Architecture

ArenaBot replaces brute-force sifting with selective, low-impact autonomy:

1. **Small trash** (cigarette butts, bottle caps, wrappers, microplastics): Autonomously scoop and vibrate-sift on the spot.
2. **Large objects** (tires, broken chairs, bulky debris): Avoid collision, capture a photo with a GPS pin, and alert a municipal crew via Telegram or WhatsApp.
3. **Natural & protected items** (shells, seaweed, birds, beachgoers): Ignore and preserve the coastal ecosystem.

## Design Philosophy

Every subsystem is chosen for local repairability in Argentina: off-the-shelf hoverboard BLDC hub motors, low-pressure sand tires, a retractable vibrating spot-sifter, and a Boustrophedon coverage planner backed by GPS + IMU.
