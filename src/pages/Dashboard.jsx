import { useEffect, useState } from "react";
import { CalendarDays, ClipboardList, Clock3, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { api } from "../services/api";
import StatusBadge from "../components/StatusBadge";

export default function Dashboard({ user }) {
  const [availability,setAvailability]=useState([]);
  const [leaves,setLeaves]=useState([]);
  useEffect(()=>{api.getAvailability(user).then(setAvailability);api.getLeaves(user).then(setLeaves);},[user]);
  const pending=leaves.filter(x=>x.status==="PENDING").length;
  return <div className="page">
    <div className="page-heading"><div><p className="eyebrow">OVERVIEW</p><h1>Good day, {user.name.split(" ")[0]} 👋</h1><p className="muted">Here is what's happening in your workspace.</p></div></div>
    <div className="stats-grid">
      <div className="stat-card"><div className="stat-icon blue"><CalendarDays/></div><span>Availability intervals</span><strong>{availability.length}</strong><small>Weekly schedule entries</small></div>
      <div className="stat-card"><div className="stat-icon orange"><ClipboardList/></div><span>Pending leave requests</span><strong>{pending}</strong><small>Awaiting review</small></div>
      <div className="stat-card"><div className="stat-icon green"><Clock3/></div><span>Leave requests</span><strong>{leaves.length}</strong><small>Total visible requests</small></div>
    </div>
    <div className="content-grid">
      <section className="panel"><div className="panel-head"><div><h2>Recent leave requests</h2><p className="muted">Latest requests visible to your role</p></div><Link className="text-link" to="/leaves">View all <ArrowRight size={15}/></Link></div>
        {leaves.slice(0,4).map(l=><div className="list-row" key={l.id}><div><strong>{l.from}{l.to!==l.from?` → ${l.to}`:""}</strong><small>{l.reason}</small></div><StatusBadge status={l.status}/></div>)}
        {!leaves.length&&<p className="empty">No leave requests yet.</p>}
      </section>
      <section className="panel quick-panel"><h2>Quick actions</h2><Link to="/availability" className="quick-link"><CalendarDays/>Manage availability <ArrowRight/></Link><Link to="/leaves" className="quick-link"><ClipboardList/>Submit a leave request <ArrowRight/></Link></section>
    </div>
    <p className="demo-note">Demo environment: role switching and sample records are for frontend testing only.</p>
  </div>;
}