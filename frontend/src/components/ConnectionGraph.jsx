import {
  LineChart, Line, XAxis, YAxis,
  Tooltip, CartesianGrid,
  ResponsiveContainer
} from "recharts";

export default function ConnectionGraph({ data }) {

  const formatted = data.slice(-120).map((d, i) => ({
    t: i,
    serving:
      d.connectedTo === "BS-1" ? 1 :
      d.connectedTo === "BS-2" ? 2 : 3
  }));

  return (
    <div className="bg-white p-6 shadow-xl rounded-2xl mt-6">
      <h2 className="text-xl font-semibold mb-4">
        Serving Base Station vs Time
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={formatted}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="t" label={{ value: "Time (samples)", position: "bottom" }} />
          <YAxis
            domain={[1, 3]}
            ticks={[1, 2, 3]}
            label={{ value: "Serving BS ID", angle: -90, position: "insideLeft" }}
          />
          <Tooltip />
          <Line type="stepAfter" dataKey="serving" stroke="black" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}