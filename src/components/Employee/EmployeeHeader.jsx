import { useAuth } from "../Context/AuthContext";
import { Icons } from "../common/Icons";

function EmployeeHeader() {
  const { user, logout } = useAuth();

  return (
    <header className="bg-[#0d1526] border-b border-slate-700/50 sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-emerald-600/20 border border-emerald-500/30 rounded-lg flex items-center justify-center text-emerald-400">
            <Icons.Zap />
          </div>
          <span className="font-bold text-white hidden sm:block">WorkFlow</span>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-sm font-medium text-white">{user?.name}</span>
            <span className="text-xs text-slate-500">{user?.department}</span>
          </div>
          <div className="w-9 h-9 rounded-full bg-emerald-600/25 border border-emerald-500/30 flex items-center justify-center text-sm font-bold text-emerald-300">
            {user?.avatar}
          </div>
          <button
            onClick={logout}
            title="Sign out"
            className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-slate-700/50 transition-colors"
          >
            <Icons.LogOut />
          </button>
        </div>
      </div>
    </header>
  );
}

export default EmployeeHeader;
