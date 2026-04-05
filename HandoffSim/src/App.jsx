import { useState,useEffect } from "react";
import axios from 'axios';

import CurrentMobileCoordinates from "./components/01.CurrentMobileCoordinates.jsx"
import MoveMobile from "./components/02.MoveMobile.jsx"
import Metrics from "./components/03.Metrics.jsx"
import HandoffInfo from './components/04.HandoffInfo.jsx'
import RSSIGraph from "./04.graphs/02.RSSIGraph.jsx";

import {updateCoordinates} from './02.mobilestation/02.updateCoordinates.js'
import {startCoordinates} from  "./02.mobilestation/01.startCoordinates.js"
const startRSSIDataPoints = getRSSIDataPoints(0,startCoordinates);

import PositionGraph from "./04.graphs/01.PositionGraph.jsx";
import { baseStationsCoordinates } from "./01.basestations/01.baseStationCoordinates.js";
import { getMetrics } from "./helpers/03.getMetrics.js";
import { getRSSIDataPoints } from "./helpers/04.getRSSIDataPoints.js";

const HYSTERESIS = 2; // dB

export default function App(){

  const [coordinates, setCoordinates] = useState(startCoordinates);
  const [rssiHistory,setRssiHistory] = useState([startRSSIDataPoints]);
  const [servingBS, setServingBS] = useState("BS1");
  const [handoffCount, setHandoffCount] = useState(0);
  const [handoffPoints, setHandoffPoints] = useState([]);
  
  useEffect(() => {

    const interval = setInterval(async () => {

      const res = await axios.get("http://localhost:3001/coords");
      const data = res.data;
      const newCoordinates = data.json();

      // Update to new coordinates.
      setCoordinates(newCoordinates);

      // Update RSSI history.
      setRssiHistory((prevRssi) => {
        const newPoints = getRSSIDataPoints(prevRssi.length, newCoordinates);
        return [...prevRssi, newPoints];
      });

      // Compute Metrics.
      const metrics = getMetrics(newCoordinates);

      // Get Best BS cooresponding to new coordinates.
      let bestBS = "BS1";
      let maxRSSI = metrics[0].rssi;

      for (let i = 1; i < metrics.length; i++) {
        if (metrics[i].rssi > maxRSSI) {
          maxRSSI = metrics[i].rssi;
          bestBS = `BS${i + 1}`;
        }
      }

      // HANDOFF Logic
      const prevIndex = parseInt(servingBS.replace("BS","")) - 1;
      const prevRSSI = metrics[prevIndex].rssi;

      const bestIndex = parseInt(bestBS.replace("BS","")) - 1;
      const bestRSSI = metrics[bestIndex].rssi;

      let newServingBS = servingBS;
      
      //If handoff occured
      //Increase handoff point
      //Save handoff point
      //Update serving base station.
      if (servingBS !== bestBS && (bestRSSI > prevRSSI + HYSTERESIS)){
        newServingBS = bestBS;
        setHandoffCount((count) => count + 1);
        setHandoffPoints((prev) => [...prev, newCoordinates]);
        setServingBS(newServingBS);
      }

    }, 500);

    return () => clearInterval(interval);

  }, [servingBS]);

  // function move (direction){

  //     let step = 0.0001;

  //     //Update the current coordinates.
  //     setCoordinates((prev)=>{

  //         let newCoordinates;
              
  //         switch(direction){

  //             case "N":
  //             newCoordinates = updateCoordinates(prev,step,0);
  //             break;
              
  //             case "S":
  //             newCoordinates = updateCoordinates(prev,-step,0);
  //             break;
              
  //             case "E":
  //             newCoordinates = updateCoordinates(prev,0,step);
  //             break;

  //             case "W":
  //             newCoordinates = updateCoordinates(prev,0,-step);
  //             break;
  //         }

  //         //Push the changes to new RSSI History.
  //         setRssiHistory((prevRssi)=>
  //           {
  //             const newPoints = getRSSIDataPoints(prevRssi.length,newCoordinates);

  //             const updated = [...prevRssi,newPoints];

  //               // if (updated.length > 50) updated.shift();
  //               return updated;

  //           }
  //         );

  //         //Calculation For best base station
  //         const metrics = getMetrics(newCoordinates);

  //         // Find max RSSI BS
  //         let bestBS = "BS1";
  //         let maxRSSI = metrics[0].rssi;

  //         for (let i = 1; i < metrics.length; i++) {
  //           if (metrics[i].rssi > maxRSSI + HYSTERESIS){
  //             maxRSSI = metrics[i].rssi;
  //             bestBS = `BS${i + 1}`;
  //           }
  //         }

  //         //Update Serving Base Station based on rssi
  //         setServingBS((prevBS) => {
  //           if (prevBS !== bestBS) {
  //             setHandoffCount((count) => count + 1);
  //             return bestBS;
  //           }
  //           return prevBS;
  //         });
          
  //         // Store handoff location
  //         setHandoffPoints((prevPoints) => [
  //           ...prevPoints,
  //           newCoordinates
  //         ]);

  //         return newCoordinates;

  //     })

     
  // }

  return (
  <div className="min-h-screen bg-slate-900 text-white p-6">

    {/* Header */}
    <div className="text-4xl font-bold text-center mb-8 tracking-wide">
      📡 Mobile Network Analyzer
    </div>

    {/* Main Section */}
    <div className="grid grid-cols-2 gap-8">

      {/* LEFT SIDE */}
      <div className="bg-slate-800 rounded-2xl p-6 shadow-lg">

        <div className="text-xl font-semibold mb-4 text-center">
          Serving Area Visualization
        </div>

        <div className="flex gap-6 justify-center items-center">

          {/* Graph */}
          <PositionGraph 
            coordinates={coordinates} 
            baseStations={baseStationsCoordinates}
            handoffPoints={handoffPoints}
          />


          {/* Controls */}
          <div className="flex flex-col gap-6">

            <CurrentMobileCoordinates coordinates={coordinates}/>
            {/* <MoveMobile move={move}/> */}

          </div>

        </div>

        <div className="w-full text-center border border-white-2 p-2 m-4">
          <HandoffInfo servingBS={servingBS} handoffCount={handoffCount} />
        </div>

      </div>

      {/* RIGHT SIDE */}
     <div className="bg-slate-800 rounded-2xl p-6 shadow-lg flex flex-col items-center justify-center gap-4">
        <div className="text-xl mb-4">📶 RSSI Graph</div>
        <RSSIGraph rssiHistory={rssiHistory}/>
     </div>

    </div>

    {/* Metrics Section */}
    <div className="mt-10 bg-slate-800 rounded-2xl p-6 shadow-lg">
      <div className="text-xl font-semibold mb-4">
        📊 Signal Metrics
      </div>

      <Metrics coordinates={coordinates}/>
    </div>

  </div>
);

  // return(

  // <div className="flex flex-col gap-6">

  //   {/* Seriving BS Options */}
  //     <div className="mt-5 text-3xl text-center p-2">
  //       Current Serving Base Station
  //     </div>

  //   {/* Graph-1 */}
  //   <div className="flex flex-rows gap-20 justify-center">
    
  //       <div className="flex flex-cols border-2">

  //       {/* Triangular Graph Representing the mobile station from the 3 base stations */}
  //         {/* <div className="flex flex-row item-center bg-slate-200 h-100 w-80"> */}
  //           <PositionGraph coordinates={coordinates} baseStations={baseStationsCoordinates}/>
  //         {/* </div> */}

  //       {/* Movement Options */}
  //         <div className="flex flex-col items-center h-100 w-70 gap-6">

  //           {/*Current Coordinates block */}
  //           <div className="">
  //               <CurrentMobileCoordinates coordinates={coordinates}/>
  //           </div>
    
  //           {/*Movement Option*/}
  //             <div>
  //               <MoveMobile move={move}/>
  //             </div>

  //         </div>
        
  //       </div>

  //       {/* Graph-2 */}
  //       <div className="bg-slate-200 h-100 w-150">
  //         RSSI Graph
  //       </div>
      
  //   </div>

  //   <div>
  //     <Metrics coordinates={coordinates}/>
  //   </div>
    

  //   </div>

  //   )

}