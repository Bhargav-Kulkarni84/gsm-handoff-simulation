import { baseStations } from "../locations/baseStations.js";
import { getDistance } from "./getDistance.js";
import {getPathLoss} from "./getPathLoss.js"

//Fixed Parameters Considering the GSM Technology

//F in Hz
// const f = 9 * Math.pow(10,6);

//F in MHZ
const f = 900

//Fix the Transmitter and Receiver Antenna Gain as 1.
const gt = 1;
const gr = 1;

// Loop to iterate through each base station and 
// compute the corresponding distance using haversine formula.
// then using distance compute path loss
// then from path loss compute RSSI.

function getRSSI(device){

    //Create a object corresponding to the current device.
    //Add the device id to it.
    let deviceResult = {device : device.id};

    for(let i=0; i<baseStations.length; i++){
        
        //Get the coordinates of current base station.
        let baseStation = baseStations[i];

        //Get the distance between device-1 and current base stations.
        let d = getDistance(device,baseStation);

        //Compute Path Loss
        let PL = getPathLoss(d,f,gt,gr);

        //Get RSSI by 
        //subtracting path loss from the transmitted power .
        const RSSI = baseStation.tx - PL;

        //Add the entry to the device object.
        deviceResult[baseStation.id] = {
            Distance_km : d,
            Path_Loss_dbm : PL,
            RSSI_dbm : RSSI 
        }

    }

    // console.log(deviceResult)
    return deviceResult;

}

export {getRSSI};