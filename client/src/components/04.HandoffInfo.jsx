export default function HandoffInfo({ servingBS, handoffCount }) {
  return (
    <div className="bg-slate-800 text-white p-4 rounded-xl shadow-md text-sm">
      <div className="font-semibold mb-2 text-center ">
        📡 Handoff Info
      </div>

      <div>Serving BS: <b>{servingBS}</b></div>
      <div>Handoff Count: <b>{handoffCount}</b></div>
    </div>
  );
}