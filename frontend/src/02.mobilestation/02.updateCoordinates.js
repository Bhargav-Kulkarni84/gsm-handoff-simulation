//This function takes two arguments the lattitude and longitude 
//and updates the current coordinates based 

//It takes three arguments
// 1. Previous startCoordinates
// 2. Lattidude Change.
// 3. Longitude Change.

function updateCordinates(prevCordinate,latChange,lngChange){

    const updatedCoordinate = {

        lat: (prevCordinate.lat + latChange),
        lng: (prevCordinate.lng + lngChange)

    }

    return updatedCoordinate

}

export {updateCordinates};