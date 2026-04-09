//This function takes two arguments the lattitude and longitude 
//and updates the current coordinates based 

//It takes three arguments
// 1. Previous startCoordinates
// 2. Lattidude Change.
// 3. Longitude Change.

import {getDistance} from '../helpers/01.getDistance'

function updateCoordinates(prevCoordinate,latChange,lngChange){

    const newCoordinates = {
        lat: (prevCoordinate.lat + latChange),
        lng: (prevCoordinate.lng + lngChange),
    }

    const distance = getDistance(prevCoordinate,newCoordinates);

    const updatedCoordinate = {
        lat: (prevCoordinate.lat + latChange),
        lng: (prevCoordinate.lng + lngChange),
        distance: (prevCoordinate.distance) + distance
    }

    return updatedCoordinate

}

export {updateCoordinates};