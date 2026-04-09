import { getGraphCoordinates } from "../helpers/07.getGraphCoordinates.js";

export default function PositionGraph({ coordinates, baseStations, handoffPoints }) {
    
    const width = 400;
    const height = 400;
    const padding = 40;

    const mobileCoords = getGraphCoordinates(width,height,padding,coordinates)
    const mobileX = mobileCoords.x;
    const mobileY = mobileCoords.y;

  return (

    <svg width={width} height={height} className="bg-slate-100 rounded-xl shadow-inner">
      
        <polygon    
            points={baseStations.map(bsCoordinates => {
                
                const bsCoords = getGraphCoordinates(width,height,padding,bsCoordinates);
                const x = bsCoords.x;
                const y = bsCoords.y;
                return `${x},${y}`;
                
            }).join(" ")}
            
            fill="none"
            stroke="black"
        />

        {baseStations.map((bsCoordinates,index)=>{
            
            const bsCoords = getGraphCoordinates(width,height,padding,bsCoordinates);
            const bsX =  bsCoords.x;
            const bsY =  bsCoords.y;

            return(

                <g key={index}>
                    <circle cx={bsX} cy={bsY} r="8" fill="#ef4444" />
                    <text x={bsX - 20} y={bsY - 12} fontSize="12" fill="#111">BS-{index + 1}</text>
                </g>

            )

        })}
        

        {/* Handoff Points */}
        {handoffPoints?.map((point, index) => {
            
            const pt = getGraphCoordinates(width, height, padding, point);

            return (
                <g key={index}>
                    <circle cx={pt.x} cy={pt.y} r="10" fill="red" opacity="0.2" />
                    <circle cx={pt.x} cy={pt.y} r="5" fill="red" stroke="black" strokeWidth="1" />
                    <text x={pt.x + 6} y={pt.y - 6} fontSize="10" fill="red">H</text>
                </g>
            );
        })}


      {/* Mobile */}
    
        <g>
            <circle cx={mobileX} cy={mobileY} r="7" fill="#3b82f6" />
            <text x={mobileX - 10} y={mobileY - 12} fontSize="12" fill="#111"> MS </text>
        </g>

    </svg>
  );
}