import { getMetrics } from "../helpers/03.getMetrics";

export default function Metrics({ coordinates }) {

  const metrics = getMetrics(coordinates);

  return (
    <div className="overflow-x-auto">

      <table className="w-full text-sm text-center border-collapse">

        <thead>
          <tr className="bg-slate-700">
            <th className="p-3">Base Station</th>
            <th>Latitude</th>
            <th>Longitude</th>
            <th>Distance (m)</th>
            <th>Path Loss (dB)</th>
            <th>RSSI (dBm)</th>
          </tr>
        </thead>

        <tbody>
          {metrics.map((m, i) => (
            <tr 
              key={i} 
              className="border-b border-slate-600 hover:bg-slate-700 transition"
            >
              <td className="p-2 font-semibold">BS-{i + 1}</td>
              <td>{m.bsCoordinates.lat}</td>
              <td>{m.bsCoordinates.lng}</td>
              <td>{(m.distance * 1000).toFixed(2)}</td>
              <td>{m.pathLoss.toFixed(2)}</td>
              <td className="text-green-400 font-semibold">
                {m.rssi.toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}
