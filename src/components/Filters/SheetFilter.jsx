export default function SheetFilter({ sheets, active, setActive }) {
  return (
    <div className="flex gap-2">
      {sheets.map(s => (
        <button
          key={s}
          onClick={() => setActive(s)}
          className={`px-3 py-1 text-xs rounded ${
            active === s ? "bg-indigo-600" : "bg-white/5"
          }`}
        >
          {s}
        </button>
      ))}
    </div>
  );
}
