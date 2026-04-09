export default function CurrentMobileCoordinates({ coordinates }) {
  return (
    <div className="bg-slate-700 p-4 rounded-xl shadow-md text-sm">
      <div className="font-semibold mb-2 text-center">
        📍 Mobile Position
      </div>

      <div className="space-y-1">
        <div>
          Latitude: <span className="text-blue-400">{coordinates.lat}</span>
        </div>
        <div>
          Longitude: <span className="text-blue-400">{coordinates.lng}</span>
        </div>
      </div>
    </div>
  );
}

// export default function CurrentMobileCoordinates({ coordinates }) {
//   return (
//     <div className="bg-slate-700 p-4 rounded-xl shadow-md text-sm">

//       <div className="font-semibold mb-2 text-center">
//         📍 Mobile Position
//       </div>

//       <div className="space-y-1">
//         <div>Latitude: <span className="text-blue-400">{coordinates.lat}</span></div>
//         <div>Longitude: <span className="text-blue-400">{coordinates.lng}</span></div>
//         <div>
//           Distance: 
//           <span className="text-green-400">
//             {(coordinates.distance * 1000).toFixed(2)} m
//           </span>
//         </div>
//       </div>

//     </div>
//   );
// }

// export default function CurrentMobileCoordinates({coordinates}){

//     return(

//         <div className="flex flex-row gap-6">
        
//             <div className="flex flex-col gap-6 p-4">

//                 <div>Lattitude = {coordinates.lat}°</div>
//                 <div>Longitude = {coordinates.lng}°</div>
//                 <div>Distance Moved = {((coordinates.distance)*1000).toFixed(2)}m</div>

//             </div>
         
//         </div>

//     )

// }