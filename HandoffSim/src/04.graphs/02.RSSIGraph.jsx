import { LineChart, Line, XAxis, YAxis, Tooltip, Legend } from "recharts";
import { useState } from "react";

export default function RSSIGraph({rssiHistory}){

    return(

         <LineChart width={800} height={400} data = {rssiHistory}>

            <XAxis dataKey={"time"}/>
            <YAxis/>
            <Tooltip/>
            <Legend/>

            <Line dataKey="BS1" dot={false} activeDot={{r:5}} stroke="red" />
            <Line dataKey="BS2" dot={false} activeDot={{r:5}} stroke="green" />
            <Line dataKey="BS3" dot={false} activeDot={{r:5}} stroke="blue" />

        </LineChart>

    )

}
