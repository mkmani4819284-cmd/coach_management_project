import { Bell } from "lucide-react";
export default function Header({ user, setUser, users }) {
  return <header className="topbar">
    <div><span className="muted">Workspace /</span> <strong>Coach Management</strong></div>
    <div className="top-actions"><span className="role-label">Demo role</span>
      <select aria-label="Switch demo role" value={user.id} onChange={e=>setUser(users.find(u=>u.id===e.target.value))}>
        {users.map(u=><option key={u.id} value={u.id}>{u.name} — {u.role.replace("_"," ")}</option>)}
      </select><Bell size={19}/><span className="avatar small">{user.name.split(" ").map(x=>x[0]).join("").slice(0,2)}</span>
    </div>
  </header>;
}