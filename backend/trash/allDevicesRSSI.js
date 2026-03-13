import { getRSSI } from "../helpers/getRSSI.js";
import { devices } from "./devices.js";

let RSSIObj = [];

//For each device compute the RSSI corresponding to each BS.
devices.forEach((device)=>{
    let obj = getRSSI(device);
    RSSIObj.push(obj);
})

// console.log(RSSIObj);

export {RSSIObj};