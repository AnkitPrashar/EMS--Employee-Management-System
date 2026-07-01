function StatCard({ label, value, color, sub }) {
  return (
    <div className={`bg-[#111827] border rounded-xl p-5 ${color}`}>
      <div className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">
        {label}
      </div>
      <div className="text-3xl font-bold text-white">{value}</div>
      {sub && <div className="text-xs text-slate-500 mt-1">{sub}</div>}
    </div>
  );
}

export default StatCard;
