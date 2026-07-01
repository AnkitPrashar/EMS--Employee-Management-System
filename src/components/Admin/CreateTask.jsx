import { useState } from "react";
import { Icons } from "../common/Icons";

const CATEGORIES = [
  "Development", "Design", "Marketing", "QA",
  "Content", "HR", "Finance", "Operations",
];

function CreateTask({ users, onAdd, onClose }) {
  const employees = users.filter((u) => u.role === "employee");

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    priority: "Medium",
    assignedTo: "",
    dueDate: "",
    estimatedHours: "",
    tags: "",
  });

  const handle = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const emp = employees.find((u) => u.id === form.assignedTo);
    onAdd({
      id: "task" + Date.now(),
      ...form,
      assignedToName: emp?.name || "",
      estimatedHours: Number(form.estimatedHours) || 0,
      status: "new",
      createdBy: "admin1",
      createdAt: new Date().toISOString().split("T")[0],
      tags: form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#111827] border border-slate-700/50 rounded-2xl w-full max-w-2xl my-4 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-700/50">
          <div>
            <h2 className="text-lg font-semibold text-white">Create New Task</h2>
            <p className="text-sm text-slate-400 mt-0.5">Assign work to your team</p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-slate-700/50 transition-colors"
          >
            <Icons.X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Title */}
          <div>
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-1.5 block">
              Task Title *
            </label>
            <input
              value={form.title}
              onChange={(e) => handle("title", e.target.value)}
              required
              placeholder="e.g. Redesign dashboard UI"
              className="w-full bg-[#1a2235] border border-slate-700 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-violet-500 transition-colors"
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-1.5 block">
              Description *
            </label>
            <textarea
              value={form.description}
              onChange={(e) => handle("description", e.target.value)}
              required
              rows={3}
              placeholder="Describe the task in detail..."
              className="w-full bg-[#1a2235] border border-slate-700 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-violet-500 transition-colors resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Assign To */}
            <div>
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-1.5 block">
                Assign To *
              </label>
              <select
                value={form.assignedTo}
                onChange={(e) => handle("assignedTo", e.target.value)}
                required
                className="w-full bg-[#1a2235] border border-slate-700 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-violet-500 transition-colors"
              >
                <option value="">Select employee…</option>
                {employees.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.name} — {e.department}
                  </option>
                ))}
              </select>
            </div>

            {/* Category */}
            <div>
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-1.5 block">
                Category *
              </label>
              <select
                value={form.category}
                onChange={(e) => handle("category", e.target.value)}
                required
                className="w-full bg-[#1a2235] border border-slate-700 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-violet-500 transition-colors"
              >
                <option value="">Select category…</option>
                {CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Due Date */}
            <div>
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-1.5 block">
                Due Date *
              </label>
              <input
                type="date"
                value={form.dueDate}
                onChange={(e) => handle("dueDate", e.target.value)}
                required
                className="w-full bg-[#1a2235] border border-slate-700 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-violet-500 transition-colors"
              />
            </div>

            {/* Estimated Hours */}
            <div>
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-1.5 block">
                Estimated Hours
              </label>
              <input
                type="number"
                value={form.estimatedHours}
                onChange={(e) => handle("estimatedHours", e.target.value)}
                placeholder="e.g. 8"
                min="1"
                className="w-full bg-[#1a2235] border border-slate-700 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-violet-500 transition-colors"
              />
            </div>
          </div>

          {/* Priority */}
          <div>
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2 block">
              Priority
            </label>
            <div className="flex gap-2">
              {["High", "Medium", "Low"].map((p) => (
                <button
                  type="button"
                  key={p}
                  onClick={() => handle("priority", p)}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                    form.priority === p
                      ? p === "High"
                        ? "bg-rose-500/20 border-rose-500/50 text-rose-300"
                        : p === "Medium"
                        ? "bg-amber-500/20 border-amber-500/50 text-amber-300"
                        : "bg-slate-600/30 border-slate-500/50 text-slate-300"
                      : "bg-[#1a2235] border-slate-700 text-slate-500 hover:border-slate-500"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div>
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-1.5 block">
              Tags{" "}
              <span className="normal-case font-normal text-slate-600">
                (comma-separated)
              </span>
            </label>
            <input
              value={form.tags}
              onChange={(e) => handle("tags", e.target.value)}
              placeholder="e.g. frontend, urgent, sprint-4"
              className="w-full bg-[#1a2235] border border-slate-700 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-violet-500 transition-colors"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-slate-700/40 hover:bg-slate-700/70 text-slate-300 font-medium py-3 rounded-xl transition-colors text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-violet-600 hover:bg-violet-500 text-white font-semibold py-3 rounded-xl transition-colors text-sm flex items-center justify-center gap-2"
            >
              <Icons.Plus />
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateTask;
