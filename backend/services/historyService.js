import fs from "fs";

const HISTORY_FILE = "./history/data.json";
const MAX_HISTORY_LENGTH = 200; // keep last 200 samples per device

// Ensure file exists
function ensureFile() {
    if (!fs.existsSync(HISTORY_FILE)) {
        fs.writeFileSync(HISTORY_FILE, JSON.stringify({}));
    }
}

// Load entire history object
function loadHistory() {
    ensureFile();
    return JSON.parse(fs.readFileSync(HISTORY_FILE));
}

// Save entire history object
function saveHistory(history) {
    fs.writeFileSync(
        HISTORY_FILE,
        JSON.stringify(history, null, 2)
    );
}


function addDeviceSnapshot(deviceId, snapshot) {

    const history = loadHistory();

    if (!history[deviceId]) {
        history[deviceId] = [];
    }

    history[deviceId].push(snapshot);

    // Keep only last N samples
    if (history[deviceId].length > MAX_HISTORY_LENGTH) {
        history[deviceId].shift();
    }

    saveHistory(history);
}

// Get full history for a device
function getDeviceHistory(deviceId) {
    const history = loadHistory();
    return history[deviceId] || [];
}

export {
    addDeviceSnapshot,
    getDeviceHistory
};

/*
  Add new snapshot for a device

  snapshot example:
  {
     time: 123456,
     "BS-1": -60,
     "BS-2": -70,
     "BS-3": -80,
     connectedTo: "BS-1"
  }
*/