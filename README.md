# GSM Mobility & Handoff Simulation

A web-based simulation of **mobile device movement and cellular network handoffs** using RSSI-based signal strength estimation and a hysteresis handoff algorithm.

The project simulates a mobile device moving through the coverage areas of multiple base stations and visualizes how the connected base station changes as the received signal strength varies.

---

## Live Demo

🔗 **Live Application:**
https://gsm-handoff-simulation.vercel.app/

---

## Overview

In a cellular network, a mobile device continuously moves between different geographical locations while maintaining a connection with the network.

As the device moves away from its current Base Station and closer to another Base Station, the signal strength changes. A **handoff** is required when another Base Station becomes a better candidate for serving the mobile device.

This project simulates that process by:

1. Moving a mobile device through a defined path.
2. Calculating the distance between the mobile device and each Base Station.
3. Estimating the RSSI received from each Base Station.
4. Comparing signal strengths.
5. Applying a hysteresis-based handoff decision.
6. Updating the connected Base Station.
7. Visualizing movement, RSSI, and handoff information.

---

## Objectives

* Simulate cellular mobile-device movement.
* Model multiple Base Stations.
* Calculate signal strength based on distance.
* Identify the strongest serving Base Station.
* Prevent unnecessary handoffs using hysteresis.
* Visualize mobile movement and network conditions.
* Display the current serving Base Station and handoff events.

---

## Features

### Mobile Station Simulation

The application simulates the movement of a mobile device through a predefined geographical area.

The mobile device's coordinates are continuously updated during the simulation.

### Multiple Base Stations

Multiple Base Stations are positioned within the simulation area.

Each Base Station has a defined location and transmission characteristics.

### RSSI Calculation

The system estimates the received signal strength from each Base Station.

RSSI depends primarily on the distance between the mobile device and the Base Station.

### Handoff Detection

The application determines when the mobile device should switch from its current serving Base Station to another Base Station.

A hysteresis threshold is used to prevent frequent switching between Base Stations when their signal strengths are close.

### Visualization

The dashboard provides visual feedback for:

* Mobile device position
* Base Station locations
* RSSI values
* Connected Base Station
* Handoff events
* Network metrics

---

# 🧠 How the Simulation Works

The overall flow of the system is:

```text
Mobile Movement
       ↓
Calculate Distance
       ↓
Calculate Path Loss
       ↓
Calculate RSSI
       ↓
Compare Base Stations
       ↓
Apply Hysteresis
       ↓
Handoff Decision
       ↓
Update Connected Base Station
       ↓
Visualize Results
```

---

## 📐 Distance Calculation

The distance between the mobile device and each Base Station is calculated using their geographical coordinates.

The distance calculation allows the simulation to determine how far the mobile device is from each Base Station.

Conceptually:

```text
Mobile Device
      ●
     /|\
    / | \
   /  |  \
  ●   ●   ●
 BS1 BS2 BS3
```

As the mobile device moves, these distances continuously change.

---

## 📶 RSSI Estimation

The project uses a path-loss based approach to estimate RSSI.

A simplified relationship is:

```text
RSSI = Transmit Power - Path Loss
```

As distance increases:

```text
Distance ↑
    ↓
Path Loss ↑
    ↓
RSSI ↓
```

Therefore, a Base Station that is closer to the mobile device will generally provide stronger signal strength.

---

## 🔄 Handoff Algorithm

Simply selecting the Base Station with the strongest RSSI can result in unnecessary handoffs.

For example:

```text
BS1 RSSI = -70 dBm
BS2 RSSI = -71 dBm
```

If the mobile device moves slightly:

```text
BS1 RSSI = -71 dBm
BS2 RSSI = -70 dBm
```

The strongest signal has changed, but immediately switching Base Stations can cause **ping-pong handoffs**.

To reduce this problem, the simulation uses a **hysteresis threshold**.

Conceptually:

```text
Handoff if:

New BS RSSI > Current BS RSSI + Hysteresis
```

This ensures that the new Base Station must provide a sufficiently better signal before a handoff occurs.

---

# 🖥️ Application Screenshots

## Dashboard

<img width="945" height="684" alt="Screenshot 2026-08-22 000913" src="https://github.com/user-attachments/assets/f60eb46d-f36c-44ef-958a-cc79d19c1646" />


> Main application dashboard showing Base Stations, mobile device position, and network information.

<br>

---

## Mobile Movement

<img width="247" height="151" alt="image" src="https://github.com/user-attachments/assets/5156d96c-f093-4fbb-8aa5-d0e4b137a3ae" />

> Mobile device moving through the simulated cellular network.

<br>

---

## RSSI Graph

<img width="942" height="678" alt="Screenshot 2026-08-22 000921" src="https://github.com/user-attachments/assets/22bbfece-8665-45e4-8015-ac916d06b4d9" />

>  RSSI values from different Base Stations during mobile movement.

<br>

---

## Handoff Event

<img width="1845" height="649" alt="image" src="https://github.com/user-attachments/assets/0012f7e6-488d-4695-90f6-fc3c9d3637cd" />


> Demonstration of the mobile device switching from one Base Station to another.

<br>

---

## Network Metrics

<img width="1867" height="275" alt="Screenshot 2026-08-22 000928" src="https://github.com/user-attachments/assets/1446b044-7a12-4020-9ace-57e9b9e67aab" />

> Network and handoff metrics displayed by the application.

---

# Tech Stack

### Frontend

* React
* Vite
* JavaScript
* Tailwind CSS
* Recharts

### Networking / Simulation

* RSSI modelling
* Path-loss calculation
* Distance calculation
* Hysteresis-based handoff algorithm

### Deployment

* Vercel

---

# Getting Started

## 1. Clone the Repository

```bash
git clone https://github.com/Bhargav-Kulkarni84/gsm-handoff-simulation.git
```

---

## 2. Navigate to the Frontend

```bash
cd gsm-handoff-simulation/HandoffSim
```

---

## 3. Install Dependencies

```bash
npm install
```

---

## 4. Start the Development Server

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

---

## 5. Build for Production

```bash
npm run build
```

The production build will be generated inside:

```text
dist/
```

---

# Simulation Flow

A typical simulation follows this sequence:

```text
       Start
         │
         ▼
  Initialize Network
         │
         ▼
 Initialize Base Stations
         │
         ▼
 Initialize Mobile Device
         │
         ▼
   Move Mobile Device
         │
         ▼
 Calculate Distance to
   Each Base Station
         │
         ▼
   Calculate RSSI
         │
         ▼
 Find Candidate Base
      Station
         │
         ▼
 Apply Hysteresis
         │
     ┌───┴───┐
     │       │
     ▼       ▼
  Handoff   Stay
     │       │
     └───┬───┘
         │
         ▼
 Update Visualization
         │
         ▼
    Continue
```

---

# Key Concepts Demonstrated

This project demonstrates several important concepts in wireless communication and cellular networks:

* Cellular network architecture
* Base Station coverage
* Mobile station mobility
* Signal propagation
* Path loss
* RSSI
* Signal strength comparison
* Handoff decision making
* Hysteresis
* Ping-pong handoff prevention
* Real-time visualization

---

# 🔬 Example Scenario

Consider three Base Stations:

```text
              BS2
               ●
              / \
             /   \
            /     \
       BS1 ●-------● BS3
```

A mobile device starts near **BS1**:

```text
Mobile → BS1
```

As it moves toward BS2:

```text
BS1 RSSI ↓
BS2 RSSI ↑
```

Eventually, BS2 becomes sufficiently stronger than BS1.

When the RSSI difference exceeds the hysteresis threshold:

```text
BS2 RSSI > BS1 RSSI + Hysteresis
```

the system performs:

```text
BS1 → BS2
```

The connected Base Station is then updated.

---

# Why Hysteresis Is Important

Without hysteresis, small fluctuations in RSSI can cause repeated handoffs:

```text
BS1 → BS2 → BS1 → BS2 → BS1
```

This is known as the **ping-pong effect**.

With hysteresis:

```text
BS1 ────────────────┐
                    │
                    ▼
                 Hysteresis
                    │
                    ▼
BS2 ────────────────┘

       BS1 → BS2
```

The new Base Station must have a sufficiently stronger signal before the handoff occurs.

---

#Future Improvements

Potential extensions to the project include:

* [ ] Handoff prediction using machine learning
* [ ] Dynamic Base Station deployment
* [ ] Network congestion simulation
* [ ] Additional Base Stations
* [ ] Real-world GPS integration
* [ ] Multiple simultaneous mobile devices
* [ ] More advanced propagation models
* [ ] Handoff performance analytics
* [ ] Handoff failure detection
* [ ] Handoff success-rate analysis
* [ ] Real-time network monitoring
* [ ] 5G / LTE handoff simulation

---

# Learning Outcomes

Through this project, the following concepts are explored:

1. Cellular network mobility management
2. RSSI-based signal estimation
3. Path-loss modelling
4. Handoff decision algorithms
5. Hysteresis mechanisms
6. React-based data visualization
7. Simulation of wireless network behavior
8. Interactive visualization of network events

https://github.com/Bhargav-Kulkarni84/gsm-handoff-simulation
