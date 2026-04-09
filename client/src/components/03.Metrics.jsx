export default function Metrics({ metrics }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-center border-collapse">
        <thead>
          <tr className="bg-slate-700">
            <th className="p-3">Base Station</th>
            <th>Latitude</th>
            <th>Longitude</th>
            <th>Distance (m)</th>
            <th>Path Loss (dB)</th>
            <th>RSSI (dBm)</th>
          </tr>
        </thead>

        <tbody>
          {metrics.map((m, i) => (
            <tr
              key={i}
              className="border-b border-slate-600 hover:bg-slate-700 transition"
            >
              <td className="p-2 font-semibold">{m.id}</td>
              <td>{m.lat}</td>
              <td>{m.lng}</td>
              <td>{m.distance?.toFixed(2)}</td>
              <td>{m.pathLoss?.toFixed(2)}</td>
              <td className="text-green-400 font-semibold">
                {m.rssi?.toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// import { getMetrics } from "../helpers/03.getMetrics";

// export default function Metrics({ coordinates }) {

//   const metrics = getMetrics(coordinates);

//   return (
//     <div className="overflow-x-auto">

//       <table className="w-full text-sm text-center border-collapse">

//         <thead>
//           <tr className="bg-slate-700">
//             <th className="p-3">Base Station</th>
//             <th>Latitude</th>
//             <th>Longitude</th>
//             <th>Distance (m)</th>
//             <th>Path Loss (dB)</th>
//             <th>RSSI (dBm)</th>
//           </tr>
//         </thead>

//         <tbody>
//           {metrics.map((m, i) => (
//             <tr 
//               key={i} 
//               className="border-b border-slate-600 hover:bg-slate-700 transition"
//             >
//               <td className="p-2 font-semibold">BS-{i + 1}</td>
//               <td>{m.bsCoordinates.lat}</td>
//               <td>{m.bsCoordinates.lng}</td>
//               <td>{(m.distance * 1000).toFixed(2)}</td>
//               <td>{m.pathLoss.toFixed(2)}</td>
//               <td className="text-green-400 font-semibold">
//                 {m.rssi.toFixed(2)}
//               </td>
//             </tr>
//           ))}
//         </tbody>

//       </table>

//     </div>
//   );
// }

// export default function Metrics ({coordinates}){
    
//     //Compute distance, rssi and pathloss from each base station (3 bases stations)
//     const metrics = getMetrics(coordinates);

//     return(

//         <div className="grid grid-cols-6 ">

//             <div>Base Station</div>
//             <div className="col-span-2">Coordinates</div>
//             <div>Distance</div>
//             <div>Path Loss</div>
//             <div>RSSI</div>


//             <div></div>
//             <div>Lattitude</div>
//             <div>Longitude</div>
//             <div></div>
//             <div></div>
//             <div></div>

//             {/* Base Station-1   */}
//             <div>Base Station-1</div>
//             <div>{metrics[0].bsCoordinates.lat}</div>
//             <div>{metrics[0].bsCoordinates.lng}</div>
//             <div>{((metrics[0].distance)*1000).toFixed(2)} m</div>
//             <div>{(metrics[0].pathLoss).toFixed(2)} dB</div>
//             <div>{(metrics[0].rssi).toFixed(2)} dBm</div>

//            {/* Base Station-2 */}
//             <div>Base Station-2</div>
//             <div>{metrics[1].bsCoordinates.lat}</div>
//             <div>{metrics[1].bsCoordinates.lng}</div>
//             <div>{((metrics[1].distance)*1000).toFixed(2)} m</div>
//             <div>{(metrics[1].pathLoss).toFixed(2)} dB</div>
//             <div>{(metrics[1].rssi).toFixed(2)} dBm</div>

//             {/* Base Station-3 */}
//             <div>Base Station-3</div>
//             <div>{metrics[2].bsCoordinates.lat}</div>
//             <div>{metrics[2].bsCoordinates.lng}</div>
//             <div>{((metrics[2].distance)*1000).toFixed(2)} m</div>
//             <div>{(metrics[2].pathLoss).toFixed(2)} dB</div>
//             <div>{(metrics[2].rssi).toFixed(2)} dBm</div>


//         </div>

//     )

// }