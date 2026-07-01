export function Badge({ status }) {
  const map = {
    new:       "bg-blue-500/20 text-blue-300 border border-blue-500/30",
    active:    "bg-amber-500/20 text-amber-300 border border-amber-500/30",
    completed: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",
    rejected:  "bg-rose-500/20 text-rose-300 border border-rose-500/30",
    failed:    "bg-red-900/40 text-red-300 border border-red-700/40",
  };
  return (
    <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium capitalize ${map[status] || map.new}`}>
      {status}
    </span>
  );
}

export function PriorityBadge({ priority }) {
  const map = {
    High:   "bg-rose-500/20 text-rose-300 border border-rose-500/30",
    Medium: "bg-amber-500/20 text-amber-300 border border-amber-500/30",
    Low:    "bg-slate-500/20 text-slate-400 border border-slate-500/30",
  };
  return (
    <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${map[priority] || map.Low}`}>
      {priority}
    </span>
  );
}
