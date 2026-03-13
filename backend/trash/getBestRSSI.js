import {RSSIObj} from './allDevicesRSSI.js';

const RSSIS = RSSIObj;

//Iterate through all the devices, choose the best RSSI station.

let bestRSSIS = [];

RSSIS.forEach((RSSI)=>{

    //Get the device;
    const device = RSSI.device;

    let bestRSSI = RSSI['BS-1'];
    let bestRSSIBS = "BS1";

    //Get the RSSI of each base station.
    const BS1_RSSI = RSSI['BS-1'].RSSI_dbm;
    const BS2_RSSI = RSSI['BS-2'].RSSI_dbm;
    const BS3_RSSI = RSSI['BS-3'].RSSI_dbm;

    if(BS1_RSSI > BS2_RSSI){
        if(BS1_RSSI>BS3_RSSI){
            bestRSSI = BS1_RSSI;
            bestRSSIBS = "BS1";
        }
        else{
            bestRSSI = BS3_RSSI;
            bestRSSIBS = "BS3";
        }
    }
    else{
        if(BS2_RSSI>BS3_RSSI){
            bestRSSI = BS2_RSSI;
            bestRSSIBS = "BS2";
        }
        else{
            bestRSSI = BS3_RSSI;
            bestRSSIBS = "BS3";
        }
    }

    let obj = {device:device,
               bestBS: bestRSSIBS,
                bestRSSI : bestRSSI
    }

    bestRSSIS.push(obj);
})

console.log(bestRSSIS);