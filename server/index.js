const express = require("express");
const { SerialPort } = require("serialport");
const { ReadlineParser } = require("@serialport/parser-readline");

const app = express();
const PORT = 5000;

// Change this to your actual COM port
const SERIAL_PORT = "COM4";
const BAUD_RATE = 9600;

// In-memory latest parsed packet
let latestData = {
  coordinates: {
    lat: 12.8447,
    lng: 80.1523,
  },
  metrics: [
    { id: "BS1", lat: 12.8500, lng: 80.1500, distance: 0, pathLoss: 0, rssi: 0 },
    { id: "BS2", lat: 12.8400, lng: 80.1600, distance: 0, pathLoss: 0, rssi: 0 },
    { id: "BS3", lat: 12.8350, lng: 80.1450, distance: 0, pathLoss: 0, rssi: 0 },
  ],
  updatedAt: null,
};

// Temporary packet being built from DATA ... END
let currentPacket = null;

// Base station coordinates map
const bsMap = {
  BS1: { lat: 12.8500, lng: 80.1500 },
  BS2: { lat: 12.8400, lng: 80.1600 },
  BS3: { lat: 12.8350, lng: 80.1450 },
};

// Manual CORS headers so React on localhost:5173 can access backend
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  next();
});

// Health route
app.get("/", (req, res) => {
  res.send("Serial API is running");
});

// Live data route
app.get("/api/live-data", (req, res) => {
  res.json(latestData);
});

// Open serial port
const port = new SerialPort({
  path: SERIAL_PORT,
  baudRate: BAUD_RATE,
});

const parser = port.pipe(
  new ReadlineParser({ delimiter: "\r\n" })
);

parser.on("data", (line) => {
  const trimmed = line.trim();

  if (!trimmed) return;

  console.log("SERIAL:", trimmed);

  // Start of packet
  if (trimmed === "DATA") {
    currentPacket = {
      coordinates: null,
      metrics: [],
    };
    return;
  }

  // End of packet
  if (trimmed === "END") {
    if (
      currentPacket &&
      currentPacket.coordinates &&
      currentPacket.metrics.length > 0
    ) {
      latestData = {
        coordinates: currentPacket.coordinates,
        metrics: currentPacket.metrics,
        updatedAt: new Date().toISOString(),
      };

      console.log("Updated live data:", latestData);
    }

    currentPacket = null;
    return;
  }

  // Ignore anything outside DATA...END block
  if (!currentPacket) return;

  // Parse coordinates
  if (trimmed.startsWith("LAT:")) {
    // Expected: LAT:12.844700,LNG:80.152300
    const match = trimmed.match(
      /LAT:([-\d.]+),LNG:([-\d.]+)/
    );

    if (match) {
      currentPacket.coordinates = {
        lat: parseFloat(match[1]),
        lng: parseFloat(match[2]),
      };
    }

    return;
  }

  // Parse base station line
  // Example: BS1,Dist:615.12,PL:123.50,RSSI:-93.50
  const metricMatch = trimmed.match(
    /^(BS\d+),Dist:([-\d.]+),PL:([-\d.]+),RSSI:([-\d.]+)$/
  );

  if (metricMatch) {
    const id = metricMatch[1];
    const distance = parseFloat(metricMatch[2]);
    const pathLoss = parseFloat(metricMatch[3]);
    const rssi = parseFloat(metricMatch[4]);

    currentPacket.metrics.push({
      id,
      lat: bsMap[id]?.lat ?? null,
      lng: bsMap[id]?.lng ?? null,
      distance,
      pathLoss,
      rssi,
    });
  }
});

port.on("open", () => {
  console.log(`Serial port opened on ${SERIAL_PORT} at ${BAUD_RATE} baud`);
});

port.on("error", (err) => {
  console.error("Serial port error:", err.message);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});