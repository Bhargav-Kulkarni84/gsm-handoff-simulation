// //Get the connected mobile device GPS coordinates from the user.

// const devices = [
//     { id: 'device-1', lat: 12.8400, lng: 80.1500 },   // Chennai side
//     { id: 'device-2', lat: 13.0827, lng: 80.2707 },   // Chennai central
//     { id: 'device-3', lat: 12.9716, lng: 77.5946 },   // Bangalore
//     { id: 'device-4', lat: 17.3850, lng: 78.4867 },   // Hyderabad
//     { id: 'device-5', lat: 19.0760, lng: 72.8777 }    // Mumbai
// ];

// export {devices};


import { processDeviceUpdate } from "../services/processDevice.js";

/*
   Multi-device circular mobility simulation

   Each device moves in a circular trajectory.
   This guarantees:
   - Continuous boundary crossings
   - Continuous handoffs
   - Smooth RSSI curves
*/

const INTERVAL = 1000; // 1 second

// Center of movement (near your base stations)
const CENTER_LAT = 12.845;
const CENTER_LNG = 80.150;

// Radius in degrees (~0.005 ≈ ~500 meters)
const RADIUS = 0.005;

// Each device has its own angle
let deviceState = {
    "device-1": { angle: 0 },
    "device-2": { angle: 2 },
    "device-3": { angle: 4 }
};

async function startSimulation() {

    console.log("STM-32 started Waiting for the data ...");
    await delay(5);
    

    setInterval(() => {

        Object.keys(deviceState).forEach((deviceId) => {

            // Increase angle
            deviceState[deviceId].angle += 0.05;

            const angle = deviceState[deviceId].angle;

            // Circular path
            const lat = CENTER_LAT + RADIUS * Math.sin(angle);
            const lng = CENTER_LNG + RADIUS * Math.cos(angle);

            const device = {
                id: deviceId,
                lat: lat,
                lng: lng
            };

            const result = processDeviceUpdate(device);

            console.log(result);

        });

    }, INTERVAL);
}

export { startSimulation };






































function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function example() {
    console.log("Start");
    
    await delay(2000); // 2 seconds delay
    console.log("After 2 seconds");
    
    await delay(3000); // 3 seconds delay
    console.log("After 3 more seconds");
}

example();