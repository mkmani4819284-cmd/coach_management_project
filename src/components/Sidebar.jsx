import { NavLink } from "react-router-dom";
import { LayoutDashboard, CalendarDays, ClipboardList, ShieldCheck } from "lucide-react";

export default function Sidebar({ user }) {
  return <aside className="sidebar">
    <div className="brand"><div className="brand-icon">CM</div><div><strong>CoachMate</strong><small>Management portal</small></div></div>
    <div className="nav-label">WORKSPACE</div>
    <nav>
      <NavLink to="/"><LayoutDashboard size={18}/> Dashboard</NavLink>
      <NavLink to="/availability"><CalendarDays size={18}/> Availability</NavLink>
      <NavLink to="/leaves"><ClipboardList size={18}/> My leave requests</NavLink>
      {user.role !== "COACH" && <NavLink to="/admin"><ShieldCheck size={18}/> Admin approvals</NavLink>}
    </nav>
    <div className="sidebar-bottom"><span className="avatar">{user.name.split(" ").map(x=>x[0]).join("").slice(0,2)}</span><div><strong>{user.name}</strong><small>{user.role.replace("_"," ")}</small></div></div>
  </aside>;
}