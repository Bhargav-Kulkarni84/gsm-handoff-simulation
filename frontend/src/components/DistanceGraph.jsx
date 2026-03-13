<ResponsiveContainer width="100%" height={350}>
  <LineChart
    data={formatted}
    margin={{ top: 20, right: 40, left: 60, bottom: 60 }}
  >
    <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} />

    <XAxis
      dataKey="t"
      tickCount={8}
      tick={{ fontSize: 12 }}
      label={{
        value: "Time (Samples)",
        position: "insideBottom",
        offset: -40,
        style: { fontWeight: 600 }
      }}
    />

    <YAxis
      domain={[1, 3]}
      ticks={[1, 2, 3]}
      tickFormatter={(v) => `BS-${v}`}
      label={{
        value: "Serving Base Station",
        angle: -90,
        position: "insideLeft",
        offset: -40,
        style: { fontWeight: 600 }
      }}
    />

    <Tooltip formatter={(v) => `BS-${v}`} />

    <Line
      type="stepAfter"
      dataKey="serving"
      stroke="#111827"
      strokeWidth={2}
      dot={false}
    />
  </LineChart>
</ResponsiveContainer>