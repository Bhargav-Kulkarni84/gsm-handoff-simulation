# GSM Mobility & Handoff Simulation

This project simulates mobile device movement and cellular network handoffs
based on RSSI signal strength from multiple base stations.

The system models device mobility, calculates signal strength using a
path loss model, and performs handoff decisions using a hysteresis algorithm.

## Project Structure

```
backend
 ├── services
 │   ├── analyticsService.js
 │   ├── historyService.js
 │   ├── processDevice.js
 │   └── stateService.js
 │
 ├── helpers
 │   ├── getDistance.js
 │   ├── getPathLoss.js
 │   ├── getRSSI.js
 │   └── getStrongestRSSI.js
 │
 ├── locations
 │   ├── baseStations.js
 │   └── devices.js
 │
 └── history
     ├── data.json
     └── deviceState.json

frontend
 ├── pages
 ├── components
 └── services

```

## Features

- Multi-device mobility simulation
- RSSI computation from multiple base stations
- Hysteresis-based handoff algorithm
- Historical telemetry storage
- Network analytics generation
- Visualization dashboard for signal metrics

## System Architecture

Device Simulator
→ RSSI Calculation
→ Handoff Algorithm
→ History Storage
→ Analytics API
→ React Visualization Dashboard

## Technologies Used

Backend
- Node.js
- Express

Frontend
- React
- Recharts
- TailwindCSS

Algorithms
- Haversine distance calculation
- Free-space path loss model
- RSSI signal strength estimation
- Hysteresis handoff decision algorithm

## Current Status

⚠️ Work in Progress

This project is currently being developed and additional features such as
handoff prediction and network performance analysis will be added.

## Future Improvements

- Handoff prediction
- Network congestion simulation
- Support for additional base stations
- Real-time device GPS integration
