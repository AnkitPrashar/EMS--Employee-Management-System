function EmployeeList({ users, tasks }) {
  const employees = users.filter((u) => u.role === "employee");

  return (
    <div className="bg-[#111827] border border-slate-700/50 rounded-2xl overflow-hidden">
      <div className="p-5 border-b border-slate-700/50 flex items-center justify-between">
        <h3 className="font-semibold text-white">Team</h3>
        <span className="text-xs text-slate-500">{employees.length} members</span>
      </div>

      <div className="divide-y divide-slate-700/25">
        {employees.map((emp) => {
          const empTasks = tasks.filter((t) => t.assignedTo === emp.id);
          const completed = empTasks.filter((t) => t.status === "completed").length;
          const active = empTasks.filter((t) => t.status === "active").length;
          const pct = empTasks.length
            ? Math.round((completed / empTasks.length) * 100)
            : 0;

          return (
            <div
              key={emp.id}
              className="px-5 py-4 hover:bg-slate-800/20 transition-colors"
            >
              <div className="flex items-center gap-3 mb-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600/30 to-indigo-600/30 border border-violet-500/25 flex items-center justify-center text-xs font-bold text-violet-300 flex-shrink-0">
                  {emp.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-white text-sm truncate">
                      {emp.name}
                    </span>
                    <span className="text-xs text-slate-500 flex-shrink-0">
                      {pct}%
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {emp.department} · {active} active · {completed} done
                  </div>
                </div>
              </div>
              <div className="w-full bg-slate-700/40 rounded-full h-1.5">
                <div
                  className="bg-emerald-500 h-1.5 rounded-full transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default EmployeeList;
