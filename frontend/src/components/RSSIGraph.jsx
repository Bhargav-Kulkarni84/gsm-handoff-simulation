<ResponsiveContainer width="100%" height={420}>
  <LineChart
    data={formatted}
    margin={{ top: 20, right: 40, left: 60, bottom: 60 }}
  >
    <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} />

    <XAxis
      dataKey="t"
      tick={{ fontSize: 12 }}
      tickCount={8}
      padding={{ left: 20, right: 20 }}
      label={{
        value: "Time (Samples)",
        position: "insideBottom",
        offset: -40,
        style: { fontWeight: 600 }
      }}
    />

    <YAxis
      domain={[-120, -20]}
      tickCount={8}
      tick={{ fontSize: 12 }}
      label={{
        value: "RSSI (dBm)",
        angle: -90,
        position: "insideLeft",
        offset: -40,
        style: { fontWeight: 600 }
      }}
    />

    <Tooltip
      contentStyle={{ borderRadius: "10px" }}
      formatter={(v) => `${v.toFixed(2)} dBm`}
    />

    <Legend verticalAlign="top" height={40} />

    <Line type="monotone" dataKey="bs1" stroke="#2563eb" strokeWidth={2} dot={false} name="BS-1" />
    <Line type="monotone" dataKey="bs2" stroke="#16a34a" strokeWidth={2} dot={false} name="BS-2" />
    <Line type="monotone" dataKey="bs3" stroke="#dc2626" strokeWidth={2} dot={false} name="BS-3" />

    {handoffPoints.map((p, i) => (
      <ReferenceLine
        key={i}
        x={p.index}
        stroke="#f97316"
        strokeDasharray="4 4"
      />
    ))}
  </LineChart>
</ResponsiveContainer>