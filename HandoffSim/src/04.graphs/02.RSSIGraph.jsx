import { LineChart, Line, XAxis, YAxis, Tooltip, Legend } from "recharts";
import { useState } from "react";

export default function RSSIGraph({ rssiHistory, handoffTimes }) {

  const visibleData = rssiHistory.slice(-50);

  return (
    <LineChart width={800} height={400} data={visibleData}>

      <XAxis dataKey="time" />
      <YAxis />
      <Tooltip />
      <Legend />

      <Line 
        dataKey="BS1" 
        stroke="red"
        dot={(props) => {
          const { cx, cy, payload } = props;
          if (handoffTimes?.includes(payload.time)) {
            return <circle cx={cx} cy={cy} r={6} fill="black" />;
          }
          return null;
        }}
      />

      <Line dataKey="BS2" stroke="green" />
      <Line dataKey="BS3" stroke="blue" />

    </LineChart>
  );
}

// import { LineChart, Line, XAxis, YAxis, Tooltip, Legend } from "recharts";
// import { useState } from "react";

// export default function RSSIGraph({rssiHistory, handoffTimes}){

//     return(

//          <LineChart width={800} height={400} data = {rssiHistory}>

//             <XAxis dataKey={"time"}/>
//             <YAxis/>
//             <Tooltip/>
//             <Legend/>

//             <Line 
//                 dataKey="BS1"
//                 stroke="red"
//                 dot={(props) => {
//                     const { cx, cy, payload } = props;

//                     if (handoffTimes?.includes(payload.time)) {
//                     return <circle cx={cx} cy={cy} r={6} fill="black" />;
//                     }

//                     return null;
//                 }}
//             />

//             <Line 
//                 dataKey="BS2"
//                 stroke="red"
//                 dot={(props) => {
//                     const { cx, cy, payload } = props;

//                     if (handoffTimes?.includes(payload.time)) {
//                     return <circle cx={cx} cy={cy} r={6} fill="black" />;
//                     }

//                     return null;
//                 }}
//             />

//             <Line 
//                 dataKey="BS3"
//                 stroke="red"
//                 dot={(props) => {
//                     const { cx, cy, payload } = props;

//                     if (handoffTimes?.includes(payload.time)) {
//                     return <circle cx={cx} cy={cy} r={6} fill="black" />;
//                     }

//                     return null;
//                 }}
//             />

//             {/* <Line dataKey="BS1" dot={false} activeDot={{r:5}} stroke="red" />
//             <Line dataKey="BS2" dot={false} activeDot={{r:5}} stroke="green" />
//             <Line dataKey="BS3" dot={false} activeDot={{r:5}} stroke="blue" /> */}

//         </LineChart>

//     )

// }
