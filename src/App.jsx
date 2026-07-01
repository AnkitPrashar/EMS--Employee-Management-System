 import { useEffect } from "react";
 import {AuthContext} from './components/Context/AuthContext'
 import useLocalStorage from './components/Hooks/UseLocalStorage'
 
 
import { INITIAL_USERS, INITIAL_TASKS} from './components/Data/InitialData'
 import Login from './components/auth/Login'
 import AdminDashboard from './components/Admin/AdminDashboard'
 import EmployeeDashboard from './components/Employee/EmployeeDashboard'
  
function App() {
  const [users,   setUsers]   = useLocalStorage("ems_users",   INITIAL_USERS);
  const [tasks,   setTasks]   = useLocalStorage("ems_tasks",   INITIAL_TASKS);
  const [session, setSession] = useLocalStorage("ems_session", null);

  // Seed data if localStorage is empty
  useEffect(() => {
    if (!users?.length)  setUsers(INITIAL_USERS);
    if (!tasks?.length)  setTasks(INITIAL_TASKS);
  }, []);

  const login = (email, password) => {
    const found = (users || []).find(
      (u) => u.email === email && u.password === password
    );
    if (found) { setSession(found); return found; }
    return null;
  };

  const logout = () => setSession(null);

  return (
    <AuthContext.Provider value={{ user: session, login, logout }}>
      {!session ? (
        <Login />
      ) : session.role === "admin" ? (
        <AdminDashboard
          users={users  || []}
          tasks={tasks  || []}
          setTasks={setTasks}
        />
      ) : (
        <EmployeeDashboard
          tasks={tasks || []}
          setTasks={setTasks}
        />
      )}
    </AuthContext.Provider>
  );
}

export default App;
