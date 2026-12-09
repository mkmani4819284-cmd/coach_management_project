import { useEffect, useState } from "react";
import { Check, X, ShieldAlert } from "lucide-react";
import { api } from "../services/api";
import StatusBadge from "../components/StatusBadge";
export default function AdminDashboard({user}) {
  const [leaves,setLeaves]=useState([]),[availability,setAvailability]=useState([]),[error,setError]=useState(""),[message,setMessage]=useState("");
  const refresh=()=>{api.getLeaves(user).then(setLeaves);api.getAvailability(user).then(setAvailability);};
  useEffect(()=>{refresh();},[user]);
  const decide=async(id,status)=>{setError("");setMessage("");try{await api.updateLeaveStatus(user,id,status);setMessage(`Request ${status.toLowerCase()}.`);refresh();}catch(e){setError(e.message);}};
  if(user.role==="COACH")return <div className="page"><div className="alert error">Access denied. Admin permissions are required to view this page.</div></div>;
  return <div className="page"><div className="page-heading"><div><p className="eyebrow">ORGANIZATION</p><h1>Admin management</h1><p className="muted">Review leave requests and view coach schedules within your permitted scope.</p></div></div>
    {error&&<div className="alert error"><ShieldAlert size={17}/>{error}</div>}{message&&<div className="alert success">{message}</div>}
    <section className="panel"><div className="panel-head"><div><h2>Leave approvals</h2><p className="muted">Only authorized admins can approve or reject requests.</p></div></div>
      <div className="table-wrap"><table><thead><tr><th>Coach ID</th><th>Leave dates</th><th>Reason</th><th>Status</th><th>Actions</th></tr></thead><tbody>{leaves.map(l=><tr key={l.id}><td>{l.coachId}</td><td>{l.from} – {l.to}</td><td>{l.reason}</td><td><StatusBadge status={l.status}/></td><td>{l.status==="PENDING"?<div className="actions"><button className="icon-btn approve" title="Approve" onClick={()=>decide(l.id,"APPROVED")}><Check size={16}/></button><button className="icon-btn reject" title="Reject" onClick={()=>decide(l.id,"REJECTED")}><X size={16}/></button></div>:<span className="muted">Completed</span>}</td></tr>)}</tbody></table></div>
      {!leaves.length&&<p className="empty">No requests in your permitted scope.</p>}
    </section>
    <section className="panel"><div className="panel-head"><div><h2>Coach availability overview</h2><p className="muted">Intervals visible within your permitted scope.</p></div></div>
      <div className="table-wrap"><table><thead><tr><th>Coach ID</th><th>Day</th><th>Start</th><th>End</th></tr></thead><tbody>{availability.map(a=><tr key={a.id}><td>{a.coachId}</td><td>{a.day}</td><td>{a.start}</td><td>{a.end}</td></tr>)}</tbody></table></div>
    </section>
  </div>;
}