import { useState } from "react";
// import { useAuth } from "../../context/AuthContext";
import {useAuth} from '../Context/AuthContext'
import AdminHeader   from "./AdminHeader";
// import StatsCards    from "./StatsCards";
import StatsCard from './StatsCard'
import TaskList      from "./TaskList";
import EmployeeList  from "./EmployeeList";
import TeamGrid      from "./TeamGrid";
import CreateTask    from "./CreateTask";

function AdminDashboard({ users, tasks, setTasks }) {
  const { user } = useAuth();
  const [activeTab, setActiveTab]   = useState("overview");
  const [showCreate, setShowCreate] = useState(false);

  const addTask    = (task) => setTasks((prev) => [task, ...prev]);
  const deleteTask = (id)   => setTasks((prev) => prev.filter((t) => t.id !== id));

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white">
      <AdminHeader
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onCreateTask={() => setShowCreate(true)}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Greeting */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">
            Good morning, {user?.name?.split(" ")[0]} 👋
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Here's your team's activity at a glance.
          </p>
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <StatsCard tasks={tasks} />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <TaskList tasks={tasks.slice(0, 8)} users={users} onDelete={deleteTask} />
              </div>
              <EmployeeList users={users} tasks={tasks} />
            </div>
          </div>
        )}

        {/* All Tasks Tab */}
        {activeTab === "tasks" && (
          <TaskList tasks={tasks} users={users} onDelete={deleteTask} />
        )}

        {/* Team Tab */}
        {activeTab === "team" && (
          <TeamGrid users={users} tasks={tasks} />
        )}
      </main>

      {/* Create Task Modal */}
      {showCreate && (
        <CreateTask
          users={users}
          onAdd={addTask}
          onClose={() => setShowCreate(false)}
        />
      )}
    </div>
  );
}

export default AdminDashboard;
