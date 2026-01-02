export default function CompanyFilter({ companies, active, setActive }) {
  return (
    <div className="flex gap-2 flex-wrap">
      {companies.map(c => (
        <button
          key={c}
          onClick={() => setActive(c)}
          className={`px-3 py-1 text-xs rounded ${
            active === c ? "bg-indigo-600" : "bg-white/5"
          }`}
        >
          {c}
        </button>
      ))}
    </div>
  );
}
