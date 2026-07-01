function TaskStats({ counts }) {
  const STATS = [
    { label: "New",       value: counts.new,       color: "border-blue-500/20    text-blue-400" },
    { label: "Active",    value: counts.active,    color: "border-amber-500/20   text-amber-400" },
    { label: "Completed", value: counts.completed, color: "border-emerald-500/20 text-emerald-400" },
    { label: "Rejected",  value: counts.rejected,  color: "border-rose-500/20    text-rose-400" },
    { label: "Failed",    value: counts.failed,    color: "border-red-700/30     text-red-400" },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      {STATS.map((s) => {
        const [borderColor, textColor] = s.color.split(" ");
        return (
          <div
            key={s.label}
            className={`bg-[#111827] border rounded-xl p-4 ${borderColor}`}
          >
            <div className={`text-2xl font-bold ${textColor}`}>{s.value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
          </div>
        );
      })}
    </div>
  );
}

export default TaskStats;
