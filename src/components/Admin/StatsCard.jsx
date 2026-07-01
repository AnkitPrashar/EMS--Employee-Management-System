import StatCard from "../common/StatsCard";

function StatsCards({ tasks }) {
  const stats = {
    total:     tasks.length,
    new:       tasks.filter((t) => t.status === "new").length,
    active:    tasks.filter((t) => t.status === "active").length,
    completed: tasks.filter((t) => t.status === "completed").length,
    failed:    tasks.filter((t) => t.status === "failed").length,
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      <StatCard label="Total"     value={stats.total}     color="border-slate-700/50" />
      <StatCard label="New"       value={stats.new}       color="border-blue-500/20" />
      <StatCard label="Active"    value={stats.active}    color="border-amber-500/20" />
      <StatCard label="Completed" value={stats.completed} color="border-emerald-500/20" />
      <StatCard label="Failed"    value={stats.failed}    color="border-red-700/30" />
    </div>
  );
}

export default StatsCards;
