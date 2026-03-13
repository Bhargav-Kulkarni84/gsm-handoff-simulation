import { useEffect, useRef, useState  } from "react";

export default function Location(){

    const [location,setLocation] = useState(null);
    const watchIdRef = useRef(null);

    function startTracking(){
        watchIdRef.current = navigator.geolocation.watchPosition(success,error);
    }

    function success(position){
        // console.log("Lattitude = "+position.coords.latitude.toFixed(2));
        // console.log("Longitude = "+position.coords.longitude.toFixed(2));
        let locationObj = {
                            latitude: position.coords.latitude,
                            longitude: position.coords.longitude
                        }
        setLocation(locationObj)
    }

    function error(e){
        console.log(e);
    }

    useEffect(()=>{

        if(!location) return;

        const interval = setInterval(()=>{
             console.log("Sending to backend:", location);
        },2000);

        return ()=> clearInterval(interval);

    },[location])

    useEffect(()=>{
        return ()=>{
            if(watchIdRef.current) navigator.geolocation.clearWatch(watchIdRef.current);
        }
    },[]);

    return(

        <div className="flex flex-col justify-center items-center h-screen">
            <button onClick={()=>startTracking()} className="bg-blue-200 p-4 rounded-lg">Send Location</button>
        </div>

    )


}