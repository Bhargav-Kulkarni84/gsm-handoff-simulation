import {LatLngRange} from '../helpers/05.LatLngRange.js'
import {normalize} from '../helpers/06.normalize.js' 

const range = LatLngRange();

function getGraphCoordinates(width, height,padding,coordinates){

    const x = padding + normalize(coordinates.lng, range.minLng, range.maxLng) * (width-(2*padding));
    const y = padding + (1 - normalize(coordinates.lat, range.minLat, range.maxLat)) * (height-(2*padding));

    return(
        {
            x:x,
            y:y,
        }
    )

}

export {getGraphCoordinates};