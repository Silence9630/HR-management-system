import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const linkBase = 'block px-3 py-2 rounded text-sm';
const active = 'bg-brand text-white';
const idle = 'text-slate-700 hover:bg-slate-200';

export default function Layout() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const isStaff = user && ['admin','hr'].includes(user.role);

  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-white border-r p-4 hidden md:block">
        <Link to="/" className="text-xl font-bold text-brand">SmartTech HRMS</Link>
        <nav className="mt-6 space-y-1">
          <NavLink to="/" end className={({isActive}) => `${linkBase} ${isActive?active:idle}`}>Dashboard</NavLink>
          {isStaff && <NavLink to="/employees"   className={({isActive}) => `${linkBase} ${isActive?active:idle}`}>Employees</NavLink>}
          {isStaff && <NavLink to="/departments" className={({isActive}) => `${linkBase} ${isActive?active:idle}`}>Departments</NavLink>}
          <NavLink to="/attendance" className={({isActive}) => `${linkBase} ${isActive?active:idle}`}>Attendance</NavLink>
          <NavLink to="/leaves"     className={({isActive}) => `${linkBase} ${isActive?active:idle}`}>Leaves</NavLink>
          <NavLink to="/payroll"    className={({isActive}) => `${linkBase} ${isActive?active:idle}`}>Payroll</NavLink>
          <NavLink to="/performance"className={({isActive}) => `${linkBase} ${isActive?active:idle}`}>Performance</NavLink>
          {isStaff && <NavLink to="/reports" className={({isActive}) => `${linkBase} ${isActive?active:idle}`}>Reports</NavLink>}
          {user?.role === 'admin' && <NavLink to="/users" className={({isActive}) => `${linkBase} ${isActive?active:idle}`}>Users</NavLink>}
        </nav>
      </aside>
      <main className="flex-1 flex flex-col">
        <header className="bg-white border-b px-6 py-3 flex justify-between items-center">
          <div className="md:hidden font-bold text-brand">SmartTech HRMS</div>
          <div className="flex items-center gap-3 ml-auto">
            <span className="text-sm text-slate-600">{user?.name} <span className="text-xs uppercase bg-slate-200 px-2 py-0.5 rounded ml-1">{user?.role}</span></span>
            <button onClick={() => { logout(); nav('/login'); }} className="text-sm text-red-600 hover:underline">Logout</button>
          </div>
        </header>
        <div className="p-6 flex-1"><Outlet /></div>
      </main>
    </div>
  );
}
