import fs from "fs";

const STATE_FILE = "./history/deviceState.json";

//If the state file is missing create a new file to avoid server crashing.
function loadState() {
    if (!fs.existsSync(STATE_FILE)) {
        fs.writeFileSync(STATE_FILE, JSON.stringify({}));
    }
    return JSON.parse(fs.readFileSync(STATE_FILE));
}

//Rewrites the entire file
function saveState(state) {
    fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));
}

//Get the device state corresponding to the device id.
function getDeviceState(deviceId) {
    const state = loadState();
    return state[deviceId];
}

function updateDeviceState(deviceId, data) {
    //Get the state from the file.
    const state = loadState();
    //Update the data.
    state[deviceId] = data;
    //Rewrite full updated object.
    saveState(state);
}

export {
    getDeviceState,
    updateDeviceState
};