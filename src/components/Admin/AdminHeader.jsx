import { useState } from "react";
import { useAuth } from "../Context/AuthContext";
import { Icons } from "../common/Icons";

function AdminHeader({ activeTab, setActiveTab, onCreateTask }) {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const TABS = [
    { id: "overview", label: "Overview",  icon: <Icons.BarChart /> },
    { id: "tasks",    label: "All Tasks", icon: <Icons.ClipboardList /> },
    { id: "team",     label: "Team",      icon: <Icons.Users /> },
  ];

  return (
    <header className="bg-[#0d1526] border-b border-slate-700/50 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-violet-600/20 border border-violet-500/30 rounded-lg flex items-center justify-center text-violet-400">
            <Icons.Zap />
          </div>
          <span className="font-bold text-white hidden sm:block">WorkFlow</span>
          <span className="hidden sm:flex items-center gap-1.5 bg-violet-600/15 border border-violet-500/20 text-violet-400 text-xs px-2.5 py-1 rounded-full ml-1 font-medium">
            Admin
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 bg-[#0a0f1e] border border-slate-700/40 rounded-xl p-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === t.id
                  ? "bg-violet-600 text-white"
                  : "text-slate-400 hover:text-white hover:bg-slate-700/40"
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <button
            onClick={onCreateTask}
            className="hidden sm:flex items-center gap-1.5 bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors"
          >
            <Icons.Plus />
            New Task
          </button>

          <div className="flex items-center gap-2 pl-2">
            <div className="w-8 h-8 rounded-full bg-violet-600/30 border border-violet-500/30 flex items-center justify-center text-xs font-bold text-violet-300">
              {user?.avatar}
            </div>
            <span className="text-sm text-slate-300 hidden sm:block">
              {user?.name?.split(" ")[0]}
            </span>
          </div>

          <button
            onClick={logout}
            title="Sign out"
            className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-slate-700/50 transition-colors"
          >
            <Icons.LogOut />
          </button>

          <button
            onClick={() => setMenuOpen((m) => !m)}
            className="md:hidden text-slate-400 hover:text-white p-1"
          >
            <Icons.Menu />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-slate-700/50 bg-[#0d1526] px-4 py-3 space-y-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => { setActiveTab(t.id); setMenuOpen(false); }}
              className={`w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                activeTab === t.id ? "bg-violet-600 text-white" : "text-slate-400"
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
          <button
            onClick={() => { onCreateTask(); setMenuOpen(false); }}
            className="w-full flex items-center gap-2 bg-violet-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl mt-1"
          >
            <Icons.Plus />
            New Task
          </button>
        </div>
      )}
    </header>
  );
}

export default AdminHeader;
