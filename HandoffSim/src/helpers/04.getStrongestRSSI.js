import { getRSSI } from "./getRSSI.js";

function getStrongestRSSI(device){
    
        // Get all RSSI values of all nearby base stations.
        const rssiData = getRSSI(device);

        // Extract best candidate (strongest signal)
        let strongestBS = null;
        let strongestRSSI = -Infinity;

        //Get all the keys from the connected devices object.
        const keys = Object.keys(rssiData);

        for (let i = 0; i < keys.length; i++) {

            const key = keys[i];

            //We are only interested for BS keys.
            if (key === "device") continue;

            //Get the RSSI value of current base station.
            const value = rssiData[key].RSSI_dbm;

            if (value > strongestRSSI) {
                strongestRSSI = value;
                strongestBS = key;
            }
        }

        let strongestCandidate = {
                strongestBS:strongestBS,
                strongestRSSI:strongestRSSI
            };
        
        return strongestCandidate;
  }  

  export {getStrongestRSSI};
    
    