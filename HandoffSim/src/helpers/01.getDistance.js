//We will have the base station and device coordinates (Latitude and Longitude);
//This function returns distance of device from each base station using haversine formula.


//Convert the Lattitude or Longitude in Degrees.
function getRadians(degreeVal){
    const radVal = degreeVal * (Math.PI / 180);
    return radVal;
}

//Function to compute the heaversine distance based on input coordinates.
function getDistance(coordinates1,coordinates2){

    // Radius of earth in Meters
    // const R = 6371000;

    // // Radius of earth in Km
    const R = 6371;

    //Get the Latitude from the devicesCoordinates.
    let phi1 = getRadians(coordinates1.lat);
    let phi2 = getRadians(coordinates2.lat);
    const delPhi = phi1-phi2
    
    //Get the Longitude from the devices.
    let lambda1 = getRadians(coordinates1.lng);
    let lambda2 = getRadians(coordinates2.lng);
    const delLambda = lambda1 - lambda2;

    //Term by term split of Haversine formulae;
    let T1 = Math.pow(Math.sin(delPhi/2),2);
    let T2 = Math.cos(phi1) * Math.cos(phi2) * Math.pow(Math.sin(delLambda/2),2);
    let T3 = T1 + T2;

    //Haversine Formulae.
    const d = 2 * R * Math.asin(Math.sqrt(T3));
    return d;
}


export {getDistance};