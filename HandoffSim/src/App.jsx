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

  return (
  <div className="min-h-screen bg-slate-900 text-white p-6">

    {/* Header */}
    <div className="text-4xl font-bold text-center mb-8 tracking-wide">
      Mobile Network Analyzer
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
        <div className="text-xl mb-4 border-b white">RSSI Graph</div>
        <RSSIGraph rssiHistory={rssiHistory}/>
     </div>

    </div>

    {/* Metrics Section */}
    <div className="mt-10 bg-slate-800 rounded-2xl p-6 shadow-lg">
      <div className="text-xl font-semibold mb-4">
        Signal Metrics
      </div>

      <Metrics coordinates={coordinates}/>
    </div>

  </div>
);

}