import { getStrongestRSSI } from "../helpers/getStrongestRSSI.js";
import { getDeviceState,updateDeviceState } from "./stateService.js";
import { addDeviceSnapshot } from "./historyService.js";
import { getRSSI } from "../helpers/getRSSI.js";

// dB margin
const HYSTERESIS = 3; 

/*
  This function:
  1. Computes RSSI for all base stations
  2. Finds strongest BS
  3. Applies hysteresis rule
  4. Updates device state
*/
function processDeviceUpdate(device) {

    let handoffOccurred = false;
    
    //Get the strongest RSSI and BS
    let {strongestRSSI,strongestBS} = getStrongestRSSI(device);

    const previousState = getDeviceState(device.id);

    // If device seen for first time (initial selection)
    if (!previousState) {

        let firstConnectionObj = {
            currentBS: strongestBS,
            currentRSSI: strongestRSSI
        }; 

        //Update the devices state with for current device.
        updateDeviceState(device.id,firstConnectionObj);

    } 

    //Check for handoff
    else {
        const currentBS = previousState.currentBS;
        const currentRSSI = previousState.currentRSSI;

        // Apply hysteresis rule
        if (strongestBS !== currentBS && strongestRSSI > currentRSSI + HYSTERESIS){
            
            let newBestBS = {
                currentBS: strongestBS,
                currentRSSI: strongestRSSI
            }; 
            
            // Perform handoff
            //Update the current device serving BS with for best BS.
            updateDeviceState(device.id,newBestBS);
            handoffOccurred = true;
        } 
        else {
            // Stay connected to current BS
            strongestBS = currentBS;
            strongestRSSI = currentRSSI;
        }
    }

    //Get all RSSI values.
    const fullRSSIData = getRSSI(device);

    //Store the current state of device for graph plotting.
    addDeviceSnapshot(device.id, {
        time: Date.now(),
        connectedTo: strongestBS,
        "BS-1": fullRSSIData["BS-1"]?.RSSI_dbm,
        "BS-2": fullRSSIData["BS-2"]?.RSSI_dbm,
        "BS-3": fullRSSIData["BS-3"]?.RSSI_dbm,
        "D-BS-1": fullRSSIData["BS-1"]?.Distance_km,
        "D-BS-2": fullRSSIData["BS-2"]?.Distance_km,
        "D-BS-3": fullRSSIData["BS-3"]?.Distance_km
    });

    //Return the final decision object.
    return {
        device: device.id,
        connectedTo: strongestBS,
        RSSI: strongestRSSI,
        handoff: handoffOccurred
    };
}

export { processDeviceUpdate };