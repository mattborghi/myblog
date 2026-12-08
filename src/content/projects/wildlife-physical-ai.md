---
title: Wildlife Physical AI
tagline: Solar-powered roadside wildlife detection and LoRa LED driver-warning system for Argentine highway corridors.
category: Wildlife & Conservation
status: Field Roadmap & Simulation
order: 2
cover: /myblog/projects/wildlife-corridor.jpg
secondaryImage: /myblog/projects/wildlife-architecture.jpg
stack:
  - Edge AI
  - Thermal / NoIR Vision
  - LoRa
  - Solar Power
  - Python
  - Remotion
highlights:
  - Sub-300 ms edge inference latency with < 1 false positive per 24 h stress target
  - Two-phase deployment from Necochea coastal testbed (capybara, fox, rhea) to Misiones jaguar corridors (RN 12 / RN 101)
  - Designed for >= 7 days winter solar autonomy and 46-source audited conservation engineering brief
---

## Protecting Wildlife Corridors

Highway mortality is one of the sharpest threats to endangered Neotropical wildlife, including jaguars (*yaguareté*) crossing National Routes 12 and 101 in Misiones, Argentina.

## Phased Engineering Roadmap

- **Stage A ($0 Simulation & Software):** Validate edge detection, thermal vs. NoIR trade-offs, and < 300 ms end-to-end alert latency in simulation before buying hardware.
- **Stage B (Necochea Local Testbed):** Build a lean 2-node solar pole + upstream LoRa LED warning beacon to test winter solar autonomy (>= 7 days including 50% shade) and 60-day coastal burn-in on local fauna (*carpincho*, Pampas fox, *ñandú*).
- **Stage C (Misiones Jaguar Corridors):** Deploy a logging-only shadow-mode node for subtropical humidity and thermal calibration before scaling to top RAMFA hotspot pinch points with solar VMS and ranger alerts.
