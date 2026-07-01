function TeamGrid({ users, tasks }) {
  const employees = users.filter((u) => u.role === "employee");

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {employees.map((emp) => {
        const empTasks = tasks.filter((t) => t.assignedTo === emp.id);
        const completed = empTasks.filter((t) => t.status === "completed").length;
        const active    = empTasks.filter((t) => t.status === "active").length;
        const failed    = empTasks.filter((t) => t.status === "failed").length;
        const pct = empTasks.length
          ? Math.round((completed / empTasks.length) * 100)
          : 0;

        return (
          <div
            key={emp.id}
            className="bg-[#111827] border border-slate-700/50 rounded-2xl p-5 hover:border-slate-600/60 transition-colors"
          >
            {/* Avatar + info */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600/30 to-indigo-600/30 border border-violet-500/25 flex items-center justify-center text-lg font-bold text-violet-300">
                {emp.avatar}
              </div>
              <div>
                <div className="font-semibold text-white">{emp.name}</div>
                <div className="text-xs text-slate-500">{emp.department}</div>
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-2 mb-4">
              {[
                ["Total",     empTasks.length, "text-white"],
                ["Completed", completed,        "text-emerald-400"],
                ["Active",    active,           "text-amber-400"],
                ["Failed",    failed,           "text-rose-400"],
              ].map(([label, value, color]) => (
                <div key={label} className="bg-slate-800/40 rounded-xl p-3">
                  <div className={`text-xl font-bold ${color}`}>{value}</div>
                  <div className="text-slate-500 text-xs mt-0.5">{label}</div>
                </div>
              ))}
            </div>

            {/* Progress bar */}
            <div>
              <div className="flex justify-between text-xs text-slate-500 mb-1.5">
                <span>Completion</span>
                <span>{pct}%</span>
              </div>
              <div className="w-full bg-slate-700/40 rounded-full h-1.5">
                <div
                  className="bg-emerald-500 h-1.5 rounded-full transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>

            <div className="mt-3 text-xs text-slate-600">Joined {emp.joinDate}</div>
          </div>
        );
      })}
    </div>
  );
}

export default TeamGrid;
