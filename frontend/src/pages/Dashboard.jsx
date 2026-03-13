// import { useState, useEffect } from "react";
// import { fetchHistory, fetchAnalytics } from "../services/api";
// import Header from "../components/Header";
// import AnalyticsCards from "../components/AnalyticsCards";
// import RSSIGraph from "../components/RSSIGraph";
// import ConnectionGraph from "../components/ConnectionGraph";
// import DistanceGraph from "../components/DistanceGraph";

// export default function Dashboard() {

//   const [deviceId, setDeviceId] = useState("device-1");
//   const [history, setHistory] = useState([]);
//   const [analytics, setAnalytics] = useState(null);

//   const loadData = async () => {
//     const h = await fetchHistory(deviceId);
//     const a = await fetchAnalytics(deviceId);
//     setHistory(h);
//     setAnalytics(a);
//   };

//   useEffect(() => {
//     loadData();
//     const interval = setInterval(loadData, 2000);
//     return () => clearInterval(interval);
//   }, [deviceId]);

//   return (
//     <div className="p-8 max-w-7xl mx-auto space-y-10">
//       <Header />

//       <div className="p-6">

//         <div className="mb-6">
//           <select
//             value={deviceId}
//             onChange={(e) => setDeviceId(e.target.value)}
//             className="border p-2 rounded"
//           >
//             <option value="device-1">Device 1</option>
//             <option value="device-2">Device 2</option>
//             <option value="device-3">Device 3</option>
//           </select>
//         </div>

//         <AnalyticsCards analytics={analytics} />

//         <RSSIGraph data={history} />
//         <ConnectionGraph data={history} />
//         <DistanceGraph data={history} />

//       </div>
//     </div>
//   );
// }
import { ScatterChart, Scatter } from "recharts";
import { useState, useEffect } from "react";
import {
  LineChart, Line, XAxis, YAxis,
  Tooltip, CartesianGrid, Legend,
  ResponsiveContainer, ReferenceLine
} from "recharts";
import { fetchHistory, fetchAnalytics } from "../services/api";

export default function Dashboard() {

  const [deviceId, setDeviceId] = useState("device-1");
  const [history, setHistory] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  
  const loadData = async () => {
    const h = await fetchHistory(deviceId);
    const a = await fetchAnalytics(deviceId);
    setHistory(h);
    setAnalytics(a);
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 2000);
    return () => clearInterval(interval);
  }, [deviceId]);

  // Format Data
  const formatted = history.slice(-120).map((d, i) => ({
    t: i,
    bs1: d["BS-1"],
    bs2: d["BS-2"],
    bs3: d["BS-3"],
    d1: d["D-BS-1"],
    d2: d["D-BS-2"],
    d3: d["D-BS-3"],
    serving:
      d.connectedTo === "BS-1" ? 1 :
      d.connectedTo === "BS-2" ? 2 : 3,
    connectedTo: d.connectedTo
  }));

  // Detect Handoffs
  const handoffPoints = [];
  for (let i = 1; i < formatted.length; i++) {
    if (formatted[i].connectedTo !== formatted[i - 1].connectedTo) {
      handoffPoints.push(formatted[i].t);
    }
  }
  const Pt = 45; // Transmit Power in dBm

// -------- DISTANCE vs RSSI --------
const distanceRssiBS1 = formatted
  .map(d => ({ distance: d.d1, rssi: d.bs1 }))
  .sort((a, b) => a.distance - b.distance);

const distanceRssiBS2 = formatted
  .map(d => ({ distance: d.d2, rssi: d.bs2 }))
  .sort((a, b) => a.distance - b.distance);

const distanceRssiBS3 = formatted
  .map(d => ({ distance: d.d3, rssi: d.bs3 }))
  .sort((a, b) => a.distance - b.distance);


// -------- PATH LOSS vs DISTANCE --------
const pathLossBS1 = formatted
  .map(d => ({ distance: d.d1, pl: Pt - d.bs1 }))
  .sort((a, b) => a.distance - b.distance);

const pathLossBS2 = formatted
  .map(d => ({ distance: d.d2, pl: Pt - d.bs2 }))
  .sort((a, b) => a.distance - b.distance);

const pathLossBS3 = formatted
  .map(d => ({ distance: d.d3, pl: Pt - d.bs3 }))
  .sort((a, b) => a.distance - b.distance);

  

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* HEADER */}
      <div className="bg-blue-600 text-white p-6 shadow-md text-center">
        <h1 className="text-3xl font-bold">
          GSM Mobility & Handoff Simulation Dashboard
        </h1>
        <p className="mt-2">Bhargav Kulkarni : 23BECE1392</p>
        <p>Pranav Rajana : 23BEC1359</p>
        <p>Abhay Pratap Singh : 23BEC1376</p>
        <p>Faculty : Dr. Ramesh R</p>
      </div>

      <div className="max-w-7xl mx-auto p-8 space-y-12">

        {/* DEVICE SELECT */}
        <div>
          <select
            value={deviceId}
            onChange={(e) => setDeviceId(e.target.value)}
            className="border p-2 rounded shadow-sm"
          >
            <option value="device-1">Device 1</option>
            <option value="device-2">Device 2</option>
            <option value="device-3">Device 3</option>
          </select>
        </div>

        {/* ANALYTICS CARDS */}
        {analytics && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card title="Total Handoffs" value={analytics.totalHandoffs} />
            <Card title="Handoff Frequency (per min)" value={analytics.handoffFrequency_per_minute} />
            <Card title="Total Samples" value={analytics.totalSamples} />
            <Card title="Avg RSSI (BS-1)"value={analytics?.averageRSSI?.["BS-1"] !== undefined? `${Number(analytics.averageRSSI["BS-1"]).toFixed(2)} dBm`: "—"}/>
          </div>
        )}

        {/* RSSI GRAPH */}
        <ChartCard title="RSSI vs Time">
          <ResponsiveContainer width="100%" height={420}>
            <LineChart data={formatted} margin={{ top: 20, right: 40, left: 60, bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} />
              <XAxis
                dataKey="t"
                tickCount={8}
                label={{ value: "Time (Samples)", position: "insideBottom", offset: -40 }}
              />
              <YAxis
                domain={[-120, -20]}
                tickCount={8}
                label={{ value: "RSSI (dBm)", angle: -90, position: "insideLeft", offset: -40 }}
              />
              <Tooltip formatter={(v) => `${v?.toFixed(2)} dBm`} />
              <Legend verticalAlign="top" height={40} />

              <Line type="monotone" dataKey="bs1" stroke="#2563eb" strokeWidth={2} dot={false} name="BS-1" />
              <Line type="monotone" dataKey="bs2" stroke="#16a34a" strokeWidth={2} dot={false} name="BS-2" />
              <Line type="monotone" dataKey="bs3" stroke="#dc2626" strokeWidth={2} dot={false} name="BS-3" />

              {handoffPoints.map((p, i) => (
                <ReferenceLine key={i} x={p} stroke="#f97316" strokeDasharray="4 4" />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* SERVING BS GRAPH */}
        <ChartCard title="Serving Base Station vs Time">
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={formatted} margin={{ top: 20, right: 40, left: 60, bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} />
              <XAxis
                dataKey="t"
                tickCount={8}
                label={{ value: "Time (Samples)", position: "insideBottom", offset: -40 }}
              />
              <YAxis
                domain={[1, 3]}
                ticks={[1, 2, 3]}
                tickFormatter={(v) => `BS-${v}`}
                label={{ value: "Serving Base Station", angle: -90, position: "insideLeft", offset: -40 }}
              />
              <Tooltip formatter={(v) => `BS-${v}`} />
              <Line type="stepAfter" dataKey="serving" stroke="#111827" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* DISTANCE GRAPH */}
        <ChartCard title="Distance vs Time">
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={formatted} margin={{ top: 20, right: 40, left: 60, bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} />
              <XAxis
                dataKey="t"
                tickCount={8}
                label={{ value: "Time (Samples)", position: "insideBottom", offset: -40 }}
              />
              <YAxis
                label={{ value: "Distance (km)", angle: -90, position: "insideLeft", offset: -40 }}
              />
              <Tooltip formatter={(v) => `${v?.toFixed(3)} km`} />
              <Legend verticalAlign="top" height={40} />

              <Line type="monotone" dataKey="d1" stroke="#2563eb" strokeWidth={2} dot={false} name="BS-1" />
              <Line type="monotone" dataKey="d2" stroke="#16a34a" strokeWidth={2} dot={false} name="BS-2" />
              <Line type="monotone" dataKey="d3" stroke="#dc2626" strokeWidth={2} dot={false} name="BS-3" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/*RSSI vs DISTANCE GRAPH */}
        <ChartCard title="Inference — Distance vs RSSI">

  <ResponsiveContainer width="100%" height={400}>
    <ScatterChart margin={{ top: 20, right: 40, left: 60, bottom: 60 }}>

      <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} />

      <XAxis
        type="number"
        dataKey="distance"
        name="Distance"
        unit=" km"
        label={{ value: "Distance (km)", position: "insideBottom", offset: -40 }}
      />

      <YAxis
        type="number"
        dataKey="rssi"
        name="RSSI"
        unit=" dBm"
        domain={[-120, -20]}
        label={{ value: "RSSI (dBm)", angle: -90, position: "insideLeft", offset: -40 }}
      />

      <Tooltip cursor={{ strokeDasharray: "3 3" }} />

      <Legend verticalAlign="top" height={40} />

      <Scatter
        name="BS-1"
        data={formatted.map(d => ({ distance: d.d1, rssi: d.bs1 }))}
        fill="#2563eb"
      />

      <Scatter
        name="BS-2"
        data={formatted.map(d => ({ distance: d.d2, rssi: d.bs2 }))}
        fill="#16a34a"
      />

      <Scatter
        name="BS-3"
        data={formatted.map(d => ({ distance: d.d3, rssi: d.bs3 }))}
        fill="#dc2626"
      />

    </ScatterChart>
  </ResponsiveContainer>

        </ChartCard>

          {/*RSSI vs DISTANCE Line GRAPH */}
        <ChartCard title="Inference — Distance vs RSSI">

  <div className="space-y-10">

    {/* BS-1 */}
    <ResponsiveContainer width="100%" height={350}>
      <LineChart data={distanceRssiBS1} margin={{ top: 20, right: 40, left: 60, bottom: 60 }}>
        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} />
        <XAxis
          dataKey="distance"
          label={{ value: "Distance (km)", position: "insideBottom", offset: -40 }}
        />
        <YAxis
          domain={[-120, -20]}
          label={{ value: "RSSI (dBm)", angle: -90, position: "insideLeft", offset: -40 }}
        />
        <Tooltip formatter={(v) => `${v.toFixed(2)} dBm`} />
        <Legend />
        <Line type="monotone" dataKey="rssi" stroke="#2563eb" strokeWidth={3} dot={false} name="BS-1" />
      </LineChart>
    </ResponsiveContainer>

    {/* BS-2 */}
    <ResponsiveContainer width="100%" height={350}>
      <LineChart data={distanceRssiBS2} margin={{ top: 20, right: 40, left: 60, bottom: 60 }}>
        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} />
        <XAxis dataKey="distance" label={{ value: "Distance (km)", position: "insideBottom", offset: -40 }} />
        <YAxis domain={[-120, -20]} label={{ value: "RSSI (dBm)", angle: -90, position: "insideLeft", offset: -40 }} />
        <Tooltip formatter={(v) => `${v.toFixed(2)} dBm`} />
        <Legend />
        <Line type="monotone" dataKey="rssi" stroke="#16a34a" strokeWidth={3} dot={false} name="BS-2" />
      </LineChart>
    </ResponsiveContainer>

    {/* BS-3 */}
    <ResponsiveContainer width="100%" height={350}>
      <LineChart data={distanceRssiBS3} margin={{ top: 20, right: 40, left: 60, bottom: 60 }}>
        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} />
        <XAxis dataKey="distance" label={{ value: "Distance (km)", position: "insideBottom", offset: -40 }} />
        <YAxis domain={[-120, -20]} label={{ value: "RSSI (dBm)", angle: -90, position: "insideLeft", offset: -40 }} />
        <Tooltip formatter={(v) => `${v.toFixed(2)} dBm`} />
        <Legend />
        <Line type="monotone" dataKey="rssi" stroke="#dc2626" strokeWidth={3} dot={false} name="BS-3" />
      </LineChart>
    </ResponsiveContainer>

  </div>

      </ChartCard>


        {/*Path Loss vs DISTANCE Line GRAPH */}
        <ChartCard title="Inference — Path Loss vs Distance">

  <div className="space-y-10">

    {/* BS-1 */}
    <ResponsiveContainer width="100%" height={350}>
      <LineChart data={pathLossBS1} margin={{ top: 20, right: 40, left: 60, bottom: 60 }}>
        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} />
        <XAxis dataKey="distance" label={{ value: "Distance (km)", position: "insideBottom", offset: -40 }} />
        <YAxis label={{ value: "Path Loss (dB)", angle: -90, position: "insideLeft", offset: -40 }} />
        <Tooltip formatter={(v) => `${v.toFixed(2)} dB`} />
        <Legend />
        <Line type="monotone" dataKey="pl" stroke="#2563eb" strokeWidth={3} dot={false} name="BS-1" />
      </LineChart>
    </ResponsiveContainer>

    {/* BS-2 */}
    <ResponsiveContainer width="100%" height={350}>
      <LineChart data={pathLossBS2} margin={{ top: 20, right: 40, left: 60, bottom: 60 }}>
        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} />
        <XAxis dataKey="distance" label={{ value: "Distance (km)", position: "insideBottom", offset: -40 }} />
        <YAxis label={{ value: "Path Loss (dB)", angle: -90, position: "insideLeft", offset: -40 }} />
        <Tooltip formatter={(v) => `${v.toFixed(2)} dB`} />
        <Legend />
        <Line type="monotone" dataKey="pl" stroke="#16a34a" strokeWidth={3} dot={false} name="BS-2" />
      </LineChart>
    </ResponsiveContainer>

    {/* BS-3 */}
    <ResponsiveContainer width="100%" height={350}>
      <LineChart data={pathLossBS3} margin={{ top: 20, right: 40, left: 60, bottom: 60 }}>
        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} />
        <XAxis dataKey="distance" label={{ value: "Distance (km)", position: "insideBottom", offset: -40 }} />
        <YAxis label={{ value: "Path Loss (dB)", angle: -90, position: "insideLeft", offset: -40 }} />
        <Tooltip formatter={(v) => `${v.toFixed(2)} dB`} />
        <Legend />
        <Line type="monotone" dataKey="pl" stroke="#dc2626" strokeWidth={3} dot={false} name="BS-3" />
      </LineChart>
    </ResponsiveContainer>

  </div>

        </ChartCard>

          {/*Path Loss vs DISTANCE GRAPH */}
        <ChartCard title="Inference — Path Loss vs Distance">

  <ResponsiveContainer width="100%" height={400}>
    <ScatterChart margin={{ top: 20, right: 40, left: 60, bottom: 60 }}>

      <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} />

      <XAxis
        type="number"
        dataKey="distance"
        name="Distance"
        unit=" km"
        label={{ value: "Distance (km)", position: "insideBottom", offset: -40 }}
      />

      <YAxis
        type="number"
        dataKey="pl"
        name="Path Loss"
        unit=" dB"
        label={{ value: "Path Loss (dB)", angle: -90, position: "insideLeft", offset: -40 }}
      />

      <Tooltip cursor={{ strokeDasharray: "3 3" }} />
      <Legend verticalAlign="top" height={40} />

      <Scatter
        name="BS-1"
        data={formatted.map(d => ({
          distance: d.d1,
          pl: Pt - d.bs1
        }))}
        fill="#2563eb"
      />

      <Scatter
        name="BS-2"
        data={formatted.map(d => ({
          distance: d.d2,
          pl: Pt - d.bs2
        }))}
        fill="#16a34a"
      />

      <Scatter
        name="BS-3"
        data={formatted.map(d => ({
          distance: d.d3,
          pl: Pt - d.bs3
        }))}
        fill="#dc2626"
      />

    </ScatterChart>
  </ResponsiveContainer>

        </ChartCard>

         
      </div>
    </div>
  );
}

/* Reusable Card */
function Card({ title, value }) {
  return (
    <div className="bg-white p-6 shadow-md rounded-2xl text-center border border-gray-100 hover:shadow-lg transition">
      <h3 className="text-gray-500 text-sm">{title}</h3>
      <p className="text-2xl font-bold text-blue-600 mt-3">{value}</p>
    </div>
  );
}

/* Reusable Chart Wrapper */
function ChartCard({ title, children }) {
  return (
    <div className="bg-white p-6 shadow-xl rounded-2xl">
      <h2 className="text-xl font-semibold mb-6">{title}</h2>
      {children}
    </div>
  );
}