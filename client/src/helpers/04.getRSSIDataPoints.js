//This function computes RSSI corresponding to each base station at a particular time instance.
//Returns final object corresponding to each base station.

import {getDistance } from "./01.getDistance.js";
import {getPathLoss} from "./02.getPathLoss.js"

import {baseStationsCoordinates } from "../01.basestations/01.baseStationCoordinates.js";
// import {currentMobileCoordinates} from "../02.mobilestation/00.currentMobileCoordinates.js"

//Import Network Parameters
import {gt,gr} from "../00.parameters/1.GSM/01.antennaGains.js"
import {f} from "../00.parameters/1.GSM/02.transmissionFrequency.js"

// Loop to iterate through each base station and 
// compute the corresponding distance using haversine formula.
// then using distance compute path loss
// then from path loss compute RSSI.

function getRSSIDataPoints(rssiHistoryLength,currentMobileCoordinates){

    //Create a object corresponding to the current device.
    //Add the device id to it.

    let rssiVals = [];

    //Iterate through each base station and compute RSSI corresponding to each base station.
    for(let i=0; i<baseStationsCoordinates.length; i++){
        
        //Get the coordinates of current base station.
        let baseStationCoordinates = baseStationsCoordinates[i];

        //Get the distance between device-1 and current base stations.
        let d = getDistance(currentMobileCoordinates,baseStationCoordinates);

        //Compute Path Loss
        let PL = getPathLoss(d,f,gt,gr);

        //Get RSSI by 
        //subtracting path loss from the transmitted power .
        const RSSI = baseStationCoordinates.tx - PL;

        //Add the entry to the device object.
        rssiVals.push(RSSI);

    }

    //Get the RSSI values corresponding to each base station.
    // console.log(rssiVals);

    //Add next time stamp.
    const rssiObj = {
        time:rssiHistoryLength,
        BS1:rssiVals[0],
        BS2:rssiVals[1],
        BS3:rssiVals[2],
    }

    // console.log("RSSI Object : ",rssiObj);

    return rssiObj;

}

export {getRSSIDataPoints};