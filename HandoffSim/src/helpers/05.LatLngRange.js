import { baseStationsCoordinates } from "../01.basestations/01.baseStationCoordinates.js";

function LatLngRange(){
    
    const maxLat = Math.max(baseStationsCoordinates[0].lat,baseStationsCoordinates[1].lat,baseStationsCoordinates[2].lat);
    const minLat = Math.min(baseStationsCoordinates[0].lat,baseStationsCoordinates[1].lat,baseStationsCoordinates[2].lat);

    const maxLng = Math.max(baseStationsCoordinates[0].lng,baseStationsCoordinates[1].lng,baseStationsCoordinates[2].lng);
    const minLng = Math.min(baseStationsCoordinates[0].lng,baseStationsCoordinates[1].lng,baseStationsCoordinates[2].lng);

    const range = {
            minLat:minLat,
            maxLat:maxLat,
            minLng:minLng,
            maxLng:maxLng
        }


    return range

}

export {LatLngRange};