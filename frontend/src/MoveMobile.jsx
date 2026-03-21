import { useState } from "react";
import {updateCordinates} from './02.mobilestation/02.updateCoordinates.js'
import {startCoordinates} from  "./02.mobilestation/01.startCoordinates.js"

import Directions from "./components/Directions.jsx";

export default function MoveMobile(){

    const [coordinates, setCooridinates] = useState(startCoordinates);

    function move (direction){

        let step = 0.0001;

        setCooridinates((prev)=>{
                
            switch(direction){

                case "N":
                return updateCordinates(prev,step,0);
                
                case "S":
                return updateCordinates(prev,-step,0);
                
                case "E":
                return updateCordinates(prev,0,step);
                
                case "W":
                return updateCordinates(prev,0,-step);
            }
        })
    }


    return(

        <div>
        
            <div className="flex flex-col">

                <div>Lattitude = {coordinates.lat}</div>
                <div>Longitude = {coordinates.lng}</div>

            </div>

            <Directions move={move}/>
        
        </div>

    )

}