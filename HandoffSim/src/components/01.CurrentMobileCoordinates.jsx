export default function CurrentMobileCoordinates({coordinates}){

    return(

        <div className="flex flex-row gap-6">
        
            <div className="flex flex-col gap-6 p-4">

                <div>Lattitude = {coordinates.lat}°</div>
                <div>Longitude = {coordinates.lng}°</div>
                <div>Distance Moved = {((coordinates.distance)*1000).toFixed(2)}m</div>

            </div>
         
        </div>

    )

}