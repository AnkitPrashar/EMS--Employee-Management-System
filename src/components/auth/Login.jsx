import { useState } from "react";
import { useAuth } from "../Context/AuthContext";
import { Icons } from "../common/Icons";

const DEMOS = [
  { label: "Admin",  role: "Admin",    email: "admin@company.com", pass: "admin123", col: "text-violet-400" },
  { label: "Alex",   role: "Dev",      email: "alex@company.com",  pass: "emp123",   col: "text-emerald-400" },
  { label: "Maya",   role: "Design",   email: "maya@company.com",  pass: "emp123",   col: "text-sky-400" },
  { label: "James",  role: "Marketing",email: "james@company.com", pass: "emp123",   col: "text-amber-400" },
  { label: "Priya",  role: "QA",       email: "priya@company.com", pass: "emp123",   col: "text-rose-400" },
];

function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setTimeout(() => {
      const result = login(email, password);
      if (!result) setError("Invalid email or password.");
      setLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#0a0f1e] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-150 h-150 bg-violet-600/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-600/6 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-violet-600/20 border border-violet-500/30 rounded-2xl mb-4">
            <span className="text-violet-400"><Icons.Zap /></span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">WorkFlow</h1>
          <p className="text-slate-400 text-sm mt-1">Employee Management System</p>
        </div>

        {/* Card */}
        <div className="bg-[#111827] border border-slate-700/50 rounded-2xl p-8 shadow-2xl">
          <h2 className="text-lg font-semibold text-white mb-6">Sign in to your account</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-1.5 block">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                  <Icons.User />
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Enter Here"
                  required
                  className="w-full bg-[#1a2235] border border-slate-700 text-white placeholder-slate-600 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-violet-500 transition-colors"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-1.5 block">
                Password
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                  <Icons.Lock />
                </span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password Enter Here"
                  required
                  className="w-full bg-[#1a2235] border border-slate-700 text-white placeholder-slate-600 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-violet-500 transition-colors"
                />
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="bg-rose-500/10 border border-rose-500/30 rounded-xl px-4 py-3 text-rose-400 text-sm flex items-center gap-2">
                <Icons.AlertTriangle />
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-colors text-sm mt-1"
            >
              {loading ? "Signing in…" : "Sign In"}
            </button>
          </form>

          {/* Demo logins */}
          {/* { <div className="mt-6 pt-5 border-t border-slate-700/50">
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-3">Quick demo login</p>
            <div className="grid grid-cols-5 gap-1.5">
              {DEMOS.map((d) => (
                <button
                  key={d.label}
                  onClick={() => { setEmail(d.email); setPassword(d.pass); }}
                  className="bg-[#1a2235] border border-slate-700/60 hover:border-slate-500 rounded-lg px-2 py-2.5 text-xs transition-colors text-center"
                >
                  <span className={`font-bold block ${d.col}`}>{d.label}</span>
                  <span className="text-slate-600 text-xs block mt-0.5">{d.role}</span>
                </button>
              ))}
            </div>
          </div> } */}
        </div>
      </div>
    </div>
  );
}

export default Login;
