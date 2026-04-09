import { useEffect, useRef, useState } from "react";
import axios from "axios";

import CurrentMobileCoordinates from "./components/01.CurrentMobileCoordinates.jsx";
import Metrics from "./components/03.Metrics.jsx";
import HandoffInfo from "./components/04.HandoffInfo.jsx";
import RSSIGraph from "./04.graphs/02.RSSIGraph.jsx";
import PositionGraph from "./04.graphs/01.PositionGraph.jsx";

import { baseStationsCoordinates } from "./01.basestations/01.baseStationCoordinates.js";

export default function App() {
  const [coordinates, setCoordinates] = useState({
    lat: 12.8447,
    lng: 80.1523,
    distance: 0,
  });

  const [metrics, setMetrics] = useState([]);
  const [rssiHistory, setRssiHistory] = useState([]);
  const [servingBS, setServingBS] = useState("BS1");
  const [handoffCount, setHandoffCount] = useState(0);
  const [handoffPoints, setHandoffPoints] = useState([]);
  const [handoffTimes, setHandoffTimes] = useState([]);

  const prevServingBSRef = useRef("BS1");
  const pollIndexRef = useRef(0);
  const prevCoordinatesRef = useRef({ lat: 12.8447, lng: 80.1523 });

  useEffect(() => {
    let intervalId;

    async function fetchLiveData() {
      try {
        const res = await axios.get("http://localhost:5000/api/live-data");
        const data = res.data;

        if (!data || !data.coordinates || !data.metrics) return;

        const newCoordinates = {
          lat: data.coordinates.lat,
          lng: data.coordinates.lng,
          distance: 0,
        };

        const newMetrics = data.metrics;

        setCoordinates((prev) => {
          const samePoint =
            prev.lat === newCoordinates.lat && prev.lng === newCoordinates.lng;

          if (samePoint) return prev;
          return newCoordinates;
        });

        setMetrics(newMetrics);

        // Build RSSI point for graph
        const rssiPoint = {
          time: pollIndexRef.current,
          BS1: newMetrics[0]?.rssi ?? null,
          BS2: newMetrics[1]?.rssi ?? null,
          BS3: newMetrics[2]?.rssi ?? null,
        };

        setRssiHistory((prev) => {
          const last = prev[prev.length - 1];

          // avoid duplicates if same values keep coming
          if (
            last &&
            last.BS1 === rssiPoint.BS1 &&
            last.BS2 === rssiPoint.BS2 &&
            last.BS3 === rssiPoint.BS3
          ) {
            return prev;
          }

          pollIndexRef.current += 1;
          return [...prev, rssiPoint];
        });

        // Find best BS
        let bestBS = "BS1";
        let maxRSSI = newMetrics[0]?.rssi ?? -Infinity;

        for (let i = 1; i < newMetrics.length; i++) {
          if (newMetrics[i].rssi > maxRSSI) {
            maxRSSI = newMetrics[i].rssi;
            bestBS = newMetrics[i].id;
          }
        }

        // Handoff detection
        const previousServing = prevServingBSRef.current;
        if (bestBS !== previousServing) {
          setHandoffCount((prev) => prev + 1);
          setHandoffTimes((prev) => [...prev, pollIndexRef.current]);

          setHandoffPoints((prev) => {
            const last = prev[prev.length - 1];
            if (
              last &&
              last.lat === newCoordinates.lat &&
              last.lng === newCoordinates.lng
            ) {
              return prev;
            }
            return [...prev, newCoordinates];
          });

          prevServingBSRef.current = bestBS;
          setServingBS(bestBS);
        } else {
          setServingBS(previousServing);
        }

        prevCoordinatesRef.current = newCoordinates;
      } catch (error) {
        console.error("Error fetching live data:", error.message);
      }
    }

    fetchLiveData();
    intervalId = setInterval(fetchLiveData, 200);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <div className="text-4xl font-bold text-center mb-8 tracking-wide">
        📡 Mobile Network Analyzer
      </div>

      <div className="grid grid-cols-2 gap-8">
        <div className="bg-slate-800 rounded-2xl p-6 shadow-lg">
          <div className="text-xl font-semibold mb-4 text-center">
            Serving Area Visualization
          </div>

          <div className="flex gap-6 justify-center items-center">
            <PositionGraph
              coordinates={coordinates}
              baseStations={baseStationsCoordinates}
              handoffPoints={handoffPoints}
            />

            <div className="flex flex-col gap-6">
              <CurrentMobileCoordinates coordinates={coordinates} />
            </div>
          </div>

          <div className="w-full text-center border border-white-2 p-2 m-4">
            <HandoffInfo servingBS={servingBS} handoffCount={handoffCount} />
          </div>
        </div>

        <div className="bg-slate-800 rounded-2xl p-6 shadow-lg flex flex-col items-center justify-center gap-4">
          <div className="text-xl mb-4">📶 RSSI Graph</div>
          <RSSIGraph rssiHistory={rssiHistory} handoffTimes={handoffTimes} />
        </div>
      </div>

      <div className="mt-10 bg-slate-800 rounded-2xl p-6 shadow-lg">
        <div className="text-xl font-semibold mb-4">📊 Signal Metrics</div>
        <Metrics metrics={metrics} />
      </div>
    </div>
  );
}


// import { useState, useEffect } from "react";

// import CurrentMobileCoordinates from "./components/01.CurrentMobileCoordinates.jsx"
// import MoveMobile from "./components/02.MoveMobile.jsx"
// import Metrics from "./components/03.Metrics.jsx"
// import HandoffInfo from './components/04.HandoffInfo.jsx'
// import RSSIGraph from "./04.graphs/02.RSSIGraph.jsx";

// import {updateCoordinates} from './02.mobilestation/02.updateCoordinates.js'
// import {startCoordinates} from  "./02.mobilestation/01.startCoordinates.js"
// const startRSSIDataPoints = getRSSIDataPoints(0,startCoordinates);

// import PositionGraph from "./04.graphs/01.PositionGraph.jsx";
// import { baseStationsCoordinates } from "./01.basestations/01.baseStationCoordinates.js";
// import { getMetrics } from "./helpers/03.getMetrics.js";
// import { getRSSIDataPoints } from "./helpers/04.getRSSIDataPoints.js";

// import axios from 'axios';


// export default function App(){

//   const [coordinates, setCooridinates] = useState(startCoordinates);
//   const [rssiHistory,setRssiHistory] = useState([startRSSIDataPoints]);
//   const [servingBS, setServingBS] = useState("BS1");
//   const [handoffCount, setHandoffCount] = useState(0);
//   const [handoffPoints, setHandoffPoints] = useState([]);
//   const [handoffTimes, setHandoffTimes] = useState([]);
  
//   function move(direction) {

//     let step = 0.0001;

//     setCooridinates((prev) => {

//       let newCoordinates;

//       switch(direction){
//         case "N":
//           newCoordinates = updateCoordinates(prev, step, 0);
//           break;
//         case "S":
//           newCoordinates = updateCoordinates(prev, -step, 0);
//           break;
//         case "E":
//           newCoordinates = updateCoordinates(prev, 0, step);
//           break;
//         case "W":
//           newCoordinates = updateCoordinates(prev, 0, -step);
//           break;
//       }

//       // RSSI HISTORY
//       setRssiHistory((prevRssi) => {
//         const newPoints = getRSSIDataPoints(prevRssi.length, newCoordinates);
//         return [...prevRssi, newPoints];
//       });

//       //METRICS
//       const metrics = getMetrics(newCoordinates);

//       // FIND BEST BS
//       let bestBS = "BS1";
//       let maxRSSI = metrics[0].rssi;

//       for (let i = 1; i < metrics.length; i++) {
//         if (metrics[i].rssi > maxRSSI) {
//           maxRSSI = metrics[i].rssi;
//           bestBS = `BS${i + 1}`;
//         }
//       }

//       //HANDOFF LOGIC
//       const HYSTERESIS = 2;

//       const prevIndex = parseInt(servingBS.replace("BS","")) - 1;
//       const prevRSSI = metrics[prevIndex].rssi;

//       const bestIndex = parseInt(bestBS.replace("BS","")) - 1;
//       const bestRSSI = metrics[bestIndex].rssi;

//       let newServingBS = servingBS;

//       if (
//         servingBS !== bestBS &&
//         (bestRSSI > prevRSSI + HYSTERESIS)
//       ) {

//         newServingBS = bestBS;

//         // Increment counter
//         setHandoffCount((count) => count + 1);

//         setHandoffTimes((prev) => [...prev, rssiHistory.length]);

//         // Store point (avoid duplicates)
//         setHandoffPoints((prevPoints) => {
//           if (prevPoints.length > 0) {
//             const last = prevPoints[prevPoints.length - 1];

//             if (
//               last.lat === newCoordinates.lat &&
//               last.lng === newCoordinates.lng
//             ) {
//               return prevPoints;
//             }
//           }
//           return [...prevPoints, newCoordinates];
//         });
//       }

//       // UPDATE SERVING BS
//       setServingBS(newServingBS);

//       return newCoordinates;
//     });
//   }

//   useEffect(() => {

//   const interval = setInterval(async () => {
//     try {
//       const res = await axios.get("http://localhost:3005/coordinates");
//       const data = res.data;

//       console.log("API DATA:", data);
      
//       if (!data) return;

//       const newCoordinates = {
//         lat: data.lat,
//         lng: data.lng
//       };

//       //For avoiding Duplicates
//       setCooridinates((prev) => {

//         if (typeof newCoordinates.lat !== "number" || 
//           typeof newCoordinates.lng !== "number" || 
//           isNaN(newCoordinates.lat) || 
//           isNaN(newCoordinates.lng))  {return prev};

//       const isSame = prev.lat === newCoordinates.lat && prev.lng === newCoordinates.lng;

//       if (!isSame) {

//         // RSSI HISTORY
//         setRssiHistory((prevRssi) => {
//           const newPoints = getRSSIDataPoints(prevRssi.length, newCoordinates);
//           return [...prevRssi, newPoints];
//         });

//         const metrics = getMetrics(newCoordinates);

//         let bestBS = "BS1";
//         let maxRSSI = metrics[0].rssi;

//         for (let i = 1; i < metrics.length; i++) {
//           if (metrics[i].rssi > maxRSSI) {
//             maxRSSI = metrics[i].rssi;
//             bestBS = `BS${i + 1}`;
//           }
//         }

//         const HYSTERESIS = 2;

//         const prevIndex = parseInt(servingBS.replace("BS","")) - 1;
//         const prevRSSI = metrics[prevIndex].rssi;

//         const bestIndex = parseInt(bestBS.replace("BS","")) - 1;
//         const bestRSSI = metrics[bestIndex].rssi;

//         let newServingBS = servingBS;

//         if (servingBS !== bestBS && (bestRSSI > prevRSSI + HYSTERESIS)) {
//           newServingBS = bestBS;

//           setHandoffCount(c => c + 1);
//           setHandoffTimes(prev => [...prev, rssiHistory.length]);
//           setHandoffPoints(prev => [...prev, newCoordinates]);
//         }

//         setServingBS(newServingBS);
//       }

//       return newCoordinates;
//     });

//     } catch (err) {
//       console.error(err);
//     }
//   }, 500);

//   return () => clearInterval(interval);
//   }, []);


//   return (
//   <div className="min-h-screen bg-slate-900 text-white p-6">

//     {/* Header */}
//     <div className="text-4xl font-bold text-center mb-8 tracking-wide">
//       📡 Mobile Network Analyzer
//     </div>

//     {/* Main Section */}
//     <div className="grid grid-cols-2 gap-8">

//       {/* LEFT SIDE */}
//       <div className="bg-slate-800 rounded-2xl p-6 shadow-lg">

//         <div className="text-xl font-semibold mb-4 text-center">
//           Serving Area Visualization
//         </div>

//         <div className="flex gap-6 justify-center items-center">

//           {/* Graph */}
//           <PositionGraph 
//             coordinates={coordinates} 
//             baseStations={baseStationsCoordinates}
//             handoffPoints={handoffPoints}
//           />


//           {/* Controls */}
//           <div className="flex flex-col gap-6">

//             <CurrentMobileCoordinates coordinates={coordinates}/>
//             {/* <MoveMobile move={move}/> */}

//           </div>

//         </div>

//         <div className="w-full text-center border border-white-2 p-2 m-4">
//           <HandoffInfo servingBS={servingBS} handoffCount={handoffCount} />
//         </div>

//       </div>

//       {/* RIGHT SIDE */}
//      <div className="bg-slate-800 rounded-2xl p-6 shadow-lg flex flex-col items-center justify-center gap-4">
//         <div className="text-xl mb-4">📶 RSSI Graph</div>
//         <RSSIGraph rssiHistory={rssiHistory}  handoffTimes={handoffTimes}/>
//      </div>

//     </div>

//     {/* Metrics Section */}
//     <div className="mt-10 bg-slate-800 rounded-2xl p-6 shadow-lg">
//       <div className="text-xl font-semibold mb-4">
//         📊 Signal Metrics
//       </div>

//       <Metrics coordinates={coordinates}/>
//     </div>

//   </div>
// );

//   // return(

//   // <div className="flex flex-col gap-6">

//   //   {/* Seriving BS Options */}
//   //     <div className="mt-5 text-3xl text-center p-2">
//   //       Current Serving Base Station
//   //     </div>

//   //   {/* Graph-1 */}
//   //   <div className="flex flex-rows gap-20 justify-center">
    
//   //       <div className="flex flex-cols border-2">

//   //       {/* Triangular Graph Representing the mobile station from the 3 base stations */}
//   //         {/* <div className="flex flex-row item-center bg-slate-200 h-100 w-80"> */}
//   //           <PositionGraph coordinates={coordinates} baseStations={baseStationsCoordinates}/>
//   //         {/* </div> */}

//   //       {/* Movement Options */}
//   //         <div className="flex flex-col items-center h-100 w-70 gap-6">

//   //           {/*Current Coordinates block */}
//   //           <div className="">
//   //               <CurrentMobileCoordinates coordinates={coordinates}/>
//   //           </div>
    
//   //           {/*Movement Option*/}
//   //             <div>
//   //               <MoveMobile move={move}/>
//   //             </div>

//   //         </div>
        
//   //       </div>

//   //       {/* Graph-2 */}
//   //       <div className="bg-slate-200 h-100 w-150">
//   //         RSSI Graph
//   //       </div>
      
//   //   </div>

//   //   <div>
//   //     <Metrics coordinates={coordinates}/>
//   //   </div>
    

//   //   </div>

//   //   )

// }