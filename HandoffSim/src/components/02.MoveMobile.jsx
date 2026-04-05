export default function MoveMobile({ move }) {
  return (
    <div className="grid grid-cols-3 gap-2 w-40 text-center">

      <div></div>
      <button 
        onClick={() => move("N")}
        className="bg-slate-700 hover:bg-blue-500 p-3 rounded-lg transition"
      >
        ↑
      </button>
      <div></div>

      <button 
        onClick={() => move("W")}
        className="bg-slate-700 hover:bg-blue-500 p-3 rounded-lg transition"
      >
        ←
      </button>

      <div></div>

      <button 
        onClick={() => move("E")}
        className="bg-slate-700 hover:bg-blue-500 p-3 rounded-lg transition"
      >
        →
      </button>

      <div></div>
      <button 
        onClick={() => move("S")}
        className="bg-slate-700 hover:bg-blue-500 p-3 rounded-lg transition"
      >
        ↓
      </button>
      <div></div>

    </div>
  );
}
