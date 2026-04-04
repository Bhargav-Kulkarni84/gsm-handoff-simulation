export default function MoveMobile({ move }) {
  return (
    <div className="grid grid-cols-3 gap-2 w-40 text-center">

      <div></div>
      <button 
        onClick={() => move("N")}
        className="bg-slate-700 hover:bg-blue-500 p-3 rounded-lg transition"
      >
        ↑
      </button>
      <div></div>

      <button 
        onClick={() => move("W")}
        className="bg-slate-700 hover:bg-blue-500 p-3 rounded-lg transition"
      >
        ←
      </button>

      <div></div>

      <button 
        onClick={() => move("E")}
        className="bg-slate-700 hover:bg-blue-500 p-3 rounded-lg transition"
      >
        →
      </button>

      <div></div>
      <button 
        onClick={() => move("S")}
        className="bg-slate-700 hover:bg-blue-500 p-3 rounded-lg transition"
      >
        ↓
      </button>
      <div></div>

    </div>
  );
}

// export default function MoveMobile({move}){

//     return(
//     <div className="flex flex-col justify-between w-40 h-40 border rounded-full text-3xl p-2 hover:cursor-pointer">

//             <div className="text-center" onClick={()=> move("N")}>
//                 N
//             </div>

//             <div className="flex justify-between">

//                 <div onClick={()=> move("W")}>W</div>
//                 <div onClick={()=> move("E")}>E</div>

//             </div>

//             <div className="text-center" onClick={()=> move("S")}>
//                 S
//             </div>

//     </div>
//     )

// }
 