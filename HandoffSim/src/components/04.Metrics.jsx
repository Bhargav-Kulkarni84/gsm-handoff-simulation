import { getMetrics } from "../helpers/03.getMetrics";

export default function Metrics ({coordinates}){
    
    //Compute distance, rssi and pathloss from each base station (3 bases stations)
    const metrics = getMetrics(coordinates);

    return(

        <div className="grid grid-cols-6 ">

            <div>Base Station</div>
            <div className="col-span-2">Coordinates</div>
            <div>Distance</div>
            <div>Path Loss</div>
            <div>RSSI</div>


            <div></div>
            <div>Lattitude</div>
            <div>Longitude</div>
            <div></div>
            <div></div>
            <div></div>

            {/* Base Station-1   */}
            <div>Base Station-1</div>
            <div>{metrics[0].bsCoordinates.lat}</div>
            <div>{metrics[0].bsCoordinates.lng}</div>
            <div>{((metrics[0].distance)*1000).toFixed(2)} m</div>
            <div>{(metrics[0].pathLoss).toFixed(2)} dB</div>
            <div>{(metrics[0].rssi).toFixed(2)} dBm</div>

           {/* Base Station-2 */}
            <div>Base Station-2</div>
            <div>{metrics[1].bsCoordinates.lat}</div>
            <div>{metrics[1].bsCoordinates.lng}</div>
            <div>{((metrics[1].distance)*1000).toFixed(2)} m</div>
            <div>{(metrics[1].pathLoss).toFixed(2)} dB</div>
            <div>{(metrics[1].rssi).toFixed(2)} dBm</div>

            {/* Base Station-3 */}
            <div>Base Station-3</div>
            <div>{metrics[2].bsCoordinates.lat}</div>
            <div>{metrics[2].bsCoordinates.lng}</div>
            <div>{((metrics[2].distance)*1000).toFixed(2)} m</div>
            <div>{(metrics[2].pathLoss).toFixed(2)} dB</div>
            <div>{(metrics[2].rssi).toFixed(2)} dBm</div>


        </div>

    )

}