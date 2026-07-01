import { useState } from "react";
// import { useAuth } from "./context/AuthContext";
import {useAuth} from '../Context/AuthContext'
import EmployeeHeader from "./EmployeeHeader";
import TaskStats      from "./TaskStats";
import TaskCard       from "./TaskCard";

const FILTER_TABS = [
  { key: "all",       label: "All" },
  { key: "new",       label: "New" },
  { key: "active",    label: "Active" },
  { key: "completed", label: "Completed" },
  { key: "rejected",  label: "Rejected" },
  { key: "failed",    label: "Failed" },
];

function EmployeeDashboard({ tasks, setTasks }) {
  const { user } = useAuth();
  const [filter, setFilter] = useState("all");

  const myTasks = tasks.filter((t) => t.assignedTo === user?.id);
  const shown   = filter === "all" ? myTasks : myTasks.filter((t) => t.status === filter);

  const counts = {
    new:       myTasks.filter((t) => t.status === "new").length,
    active:    myTasks.filter((t) => t.status === "active").length,
    completed: myTasks.filter((t) => t.status === "completed").length,
    rejected:  myTasks.filter((t) => t.status === "rejected").length,
    failed:    myTasks.filter((t) => t.status === "failed").length,
  };

  const onAction = (taskId, newStatus) => {
    setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t)));
  };

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  const countForFilter = (key) =>
    key === "all" ? myTasks.length : counts[key] ?? 0;

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white">
      <EmployeeHeader />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Greeting */}
        <div>
          <h1 className="text-2xl font-bold text-white">
            {greeting}, {user?.name?.split(" ")[0]} 👋
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            You have{" "}
            <span className="text-amber-400 font-medium">{counts.active} active</span> and{" "}
            <span className="text-blue-400 font-medium">{counts.new} new</span> tasks.
          </p>
        </div>

        {/* Stats */}
        <TaskStats counts={counts} />

        {/* Filter tabs */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {FILTER_TABS.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors flex-shrink-0 ${
                filter === f.key
                  ? "bg-violet-600 text-white"
                  : "bg-[#111827] border border-slate-700/50 text-slate-400 hover:text-white"
              }`}
            >
              {f.label}
              <span
                className={`text-xs px-1.5 py-0.5 rounded-md font-semibold ${
                  filter === f.key ? "bg-white/20" : "bg-slate-700/50"
                }`}
              >
                {countForFilter(f.key)}
              </span>
            </button>
          ))}
        </div>

        {/* Task Grid */}
        {shown.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-3">🎉</div>
            <div className="text-lg font-semibold text-slate-300">All clear!</div>
            <div className="text-sm text-slate-500 mt-1">
              No tasks in this category.
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {shown.map((t) => (
              <TaskCard key={t.id} task={t} onAction={onAction} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default EmployeeDashboard;
