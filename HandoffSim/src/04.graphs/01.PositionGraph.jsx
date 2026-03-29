import { getGraphCoordinates } from "../helpers/07.getGraphCoordinates.js";

export default function PositionGraph({ coordinates, baseStations }) {
    
    const width = 400;
    const height = 400;
    const padding = 40;

    const mobileCoords = getGraphCoordinates(width,height,padding,coordinates)
    const mobileX = mobileCoords.x;
    const mobileY = mobileCoords.y;

  return (

    <svg width={width} height={height} className="bg-slate-200">
      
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

                    <circle cx={bsX} cy={bsY} r="6" fill="red"/>
                    <text x={bsX-20} y={bsY-10}> BS-{index+1} </text>

                </g>

            )

        })}

      {/* Mobile */}
    
        <g>
            <circle cx={mobileX} cy={mobileY} r="5" fill="blue"/>
            <text x={mobileX-5} y={mobileY-10} fontSize="14"> MS </text>
        </g>

    </svg>
  );
}