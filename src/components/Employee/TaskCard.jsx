import { Badge, PriorityBadge } from "../common/Badge";
import { Icons } from "../common/Icons";

const TASK_ACTIONS = {
  new: [
    {
      label: "Accept",
      action: "active",
      cls: "bg-emerald-600 hover:bg-emerald-500 text-white",
      icon: <Icons.Play />,
    },
    {
      label: "Reject",
      action: "rejected",
      cls: "bg-[#1a2235] border border-rose-500/30 text-rose-400 hover:bg-rose-500/10",
      icon: <Icons.X />,
    },
  ],
  active: [
    {
      label: "Mark Complete",
      action: "completed",
      cls: "bg-emerald-600 hover:bg-emerald-500 text-white",
      icon: <Icons.CheckCircle />,
    },
    {
      label: "Mark Failed",
      action: "failed",
      cls: "bg-[#1a2235] border border-red-700/30 text-red-400 hover:bg-red-900/20",
      icon: <Icons.AlertTriangle />,
    },
  ],
};

const DONE_LABELS = {
  completed: { text: "✓ Completed", cls: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" },
  rejected:  { text: "✕ Rejected",  cls: "bg-rose-500/10 text-rose-400 border border-rose-500/20" },
  failed:    { text: "⚠ Failed",    cls: "bg-red-900/20 text-red-400 border border-red-700/20" },
};

function TaskCard({ task, onAction }) {
  const buttons  = TASK_ACTIONS[task.status] || [];
  const doneInfo = DONE_LABELS[task.status];

  return (
    <div className="bg-[#111827] border border-slate-700/50 hover:border-slate-600/60 rounded-2xl p-5 flex flex-col gap-3.5 transition-all">
      {/* Badges */}
      <div className="flex items-center gap-2 flex-wrap">
        <Badge status={task.status} />
        <PriorityBadge priority={task.priority} />
      </div>

      {/* Title */}
      <h3 className="font-semibold text-white leading-snug">{task.title}</h3>

      {/* Description */}
      <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">
        {task.description}
      </p>

      {/* Meta */}
      <div className="flex flex-wrap gap-3 text-xs text-slate-500">
        <span className="flex items-center gap-1"><Icons.Tag />{task.category}</span>
        <span className="flex items-center gap-1"><Icons.Calendar />{task.dueDate}</span>
        {task.estimatedHours > 0 && (
          <span className="flex items-center gap-1"><Icons.Clock />{task.estimatedHours}h est.</span>
        )}
      </div>

      {/* Tags */}
      {task.tags?.length > 0 && (
        <div className="flex gap-1.5 flex-wrap">
          {task.tags.map((tag) => (
            <span key={tag} className="bg-slate-800/60 text-slate-400 text-xs px-2 py-0.5 rounded-md">
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="mt-auto pt-1">
        {buttons.length > 0 ? (
          <div className="flex gap-2">
            {buttons.map((b) => (
              <button
                key={b.action}
                onClick={() => onAction(task.id, b.action)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${b.cls}`}
              >
                {b.icon}
                {b.label}
              </button>
            ))}
          </div>
        ) : doneInfo ? (
          <div className={`text-xs py-2.5 text-center rounded-xl font-medium ${doneInfo.cls}`}>
            {doneInfo.text}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default TaskCard;
