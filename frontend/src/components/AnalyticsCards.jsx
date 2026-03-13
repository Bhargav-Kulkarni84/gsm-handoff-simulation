export default function AnalyticsCards({ analytics }) {
  if (!analytics) return null;

  return (
    <div className="bg-white p-6 shadow-md rounded-2xl hover:shadow-xl transition-all duration-300 text-center border border-gray-100">
      <Card title="Total Handoffs" value={`${analytics.totalHandoffs} count`} />
      <Card title="Handoff Frequency" value={`${analytics.handoffFrequency_per_minute} handoffs/min`} />
      <Card title="Total Samples" value={`${analytics.totalSamples} samples`} />
      <Card title="Avg RSSI (BS-1)" value={`${analytics.averageRSSI?.["BS-1"]} dBm`} />
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-white p-6 shadow-xl rounded-2xl hover:shadow-2xl transition text-center">
      <h3 className="text-gray-500 text-sm">{title}</h3>
      <p className="text-2xl font-bold text-blue-600 mt-3">{value}</p>
    </div>
  );
}