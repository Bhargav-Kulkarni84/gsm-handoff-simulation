import { useState } from "react";

import CurrentMobileCoordinates from "./components/01.CurrentMobileCoordinates.jsx"
import MoveMobile from "./components/02.MoveMobile.jsx"
import Metrics from "./components/04.Metrics.jsx"

import {updateCoordinates} from './02.mobilestation/02.updateCoordinates.js'
import {startCoordinates} from  "./02.mobilestation/01.startCoordinates.js"

import PositionGraph from "./04.graphs/01.PositionGraph.jsx";
import { baseStationsCoordinates } from "./01.basestations/01.baseStationCoordinates.js";

export default function App(){

  const [coordinates, setCooridinates] = useState(startCoordinates);
  
  function move (direction){

      let step = 0.0001;

      setCooridinates((prev)=>{
              
          switch(direction){

              case "N":
              return updateCoordinates(prev,step,0);
              
              case "S":
              return updateCoordinates(prev,-step,0);
              
              case "E":
              return updateCoordinates(prev,0,step);
              
              case "W":
              return updateCoordinates(prev,0,-step);
          }
      })
  }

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
          />

          {/* Controls */}
          <div className="flex flex-col gap-6">

            <CurrentMobileCoordinates coordinates={coordinates}/>
            <MoveMobile move={move}/>

          </div>

        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="bg-slate-800 rounded-2xl p-6 shadow-lg flex items-center justify-center">
        <div className="text-xl opacity-70">
          📶 RSSI Graph (Coming Soon)
        </div>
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