import { useState } from "react";
import { Badge, PriorityBadge } from "../common/Badge";
import { Icons } from "../common/Icons";

function TaskList({ tasks, users, onDelete }) {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterEmp, setFilterEmp] = useState("all");

  const employees = users.filter((u) => u.role === "employee");

  const filtered = tasks.filter((t) => {
    const matchSearch =
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      (t.assignedToName || "").toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "all" || t.status === filterStatus;
    const matchEmp = filterEmp === "all" || t.assignedTo === filterEmp;
    return matchSearch && matchStatus && matchEmp;
  });

  return (
    <div className="bg-[#111827] border border-slate-700/50 rounded-2xl overflow-hidden">
      {/* Filters */}
      <div className="p-5 border-b border-slate-700/50 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
            <Icons.Search />
          </span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks or people…"
            className="w-full bg-[#1a2235] border border-slate-700 text-white placeholder-slate-600 rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-violet-500 transition-colors"
          />
        </div>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="bg-[#1a2235] border border-slate-700 text-slate-300 rounded-xl px-3 py-2.5 text-sm focus:outline-none"
        >
          <option value="all">All Status</option>
          {["new", "active", "completed", "rejected", "failed"].map((s) => (
            <option key={s} value={s} className="capitalize">{s}</option>
          ))}
        </select>

        <select
          value={filterEmp}
          onChange={(e) => setFilterEmp(e.target.value)}
          className="bg-[#1a2235] border border-slate-700 text-slate-300 rounded-xl px-3 py-2.5 text-sm focus:outline-none"
        >
          <option value="all">All People</option>
          {employees.map((e) => (
            <option key={e.id} value={e.id}>{e.name}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div  className="overflow-x-auto scroll-container">
        <table className="w-full text-sm min-w-160">
          <thead>
            <tr className="border-b border-slate-700/50">
              {["Task", "Assigned To", "Category", "Priority", "Due Date", "Status", ""].map((h) => (
                <th
                  key={h}
                  className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider px-5 py-3"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/25">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center text-slate-500 py-12 text-sm">
                  No tasks match your filters.
                </td>
              </tr>
            ) : (
              filtered.map((t) => (
                <tr key={t.id} className="hover:bg-slate-800/25 transition-colors group">
                  <td className="px-5 py-4">
                    <div className="font-medium text-white">{t.title}</div>
                    <div className="text-slate-500 text-xs mt-0.5 max-w-xs truncate">
                      {t.description}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-violet-600/25 border border-violet-500/25 flex items-center justify-center text-xs font-bold text-violet-300 shrink-0">
                        {(t.assignedToName || "?").split(" ").map((n) => n[0]).join("")}
                      </div>
                      <span className="text-slate-300 text-xs whitespace-nowrap">
                        {t.assignedToName}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-slate-400 text-xs">{t.category}</td>
                  <td className="px-5 py-4">
                    <PriorityBadge priority={t.priority} />
                  </td>
                  <td className="px-5 py-4 text-slate-400 text-xs whitespace-nowrap">
                    {t.dueDate}
                  </td>
                  <td className="px-5 py-4">
                    <Badge status={t.status} />
                  </td>
                  <td className="px-5 py-4">
                    <button
                      onClick={() => onDelete(t.id)}
                      className="opacity-0 group-hover:opacity-100 text-slate-600 hover:text-rose-400 transition-all p-1.5 rounded-lg hover:bg-rose-500/10"
                    >
                      <Icons.Trash />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="px-5 py-3 border-t border-slate-700/25 text-xs text-slate-500">
        {filtered.length} of {tasks.length} tasks
      </div>
    </div>
  );
}

export default TaskList;
