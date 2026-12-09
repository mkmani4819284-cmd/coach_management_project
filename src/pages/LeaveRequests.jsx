import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { api } from "../services/api";
import StatusBadge from "../components/StatusBadge";
export default function LeaveRequests({user}) {
  const [leaves,setLeaves]=useState([]),[form,setForm]=useState({from:"",to:"",reason:""});
  const [error,setError]=useState(""),[message,setMessage]=useState("");
  const refresh=()=>api.getLeaves(user).then(setLeaves);
  useEffect(()=>{refresh();},[user]);
  const submit=async e=>{e.preventDefault();setError("");setMessage("");try{
    await api.createLeave(user,{...form,coachId:user.id});setForm({from:"",to:"",reason:""});setMessage("Leave request submitted. Status: Pending.");refresh();
  }catch(err){setError(err.message);}};
  return <div className="page"><div className="page-heading"><div><p className="eyebrow">TIME OFF</p><h1>{user.role==="COACH"?"My leave requests":"Coach leave requests"}</h1><p className="muted">{user.role==="COACH"?"Submit a leave request and track its backend status.":"View leave requests in your authorized scope."}</p></div></div>
    {error&&<div className="alert error">{error}</div>}{message&&<div className="alert success">{message}</div>}
    <div className="content-grid leave-grid">{user.role==="COACH" && <section className="panel"><h2><Plus size={18}/> Request leave</h2><p className="muted">Your request will be submitted as pending.</p><form onSubmit={submit} className="form-stack"><label>From date<input type="date" required value={form.from} onChange={e=>setForm({...form,from:e.target.value})}/></label><label>To date<input type="date" required min={form.from||undefined} value={form.to} onChange={e=>setForm({...form,to:e.target.value})}/></label><label>Reason<textarea required rows="3" placeholder="Tell us why you need leave" value={form.reason} onChange={e=>setForm({...form,reason:e.target.value})}/></label><button className="btn primary">Submit request</button></form></section>}
    <section className="panel"><div className="panel-head"><div><h2>Request history</h2><p className="muted">Status is displayed as returned by the API.</p></div></div>
      <div className="table-wrap"><table><thead><tr><th>Date</th><th>Reason</th><th>Status</th></tr></thead><tbody>{leaves.map(l=><tr key={l.id}><td>{l.from}{l.to!==l.from?` – ${l.to}`:""}</td><td>{l.reason}</td><td><StatusBadge status={l.status}/></td></tr>)}</tbody></table></div>
      {!leaves.length&&<p className="empty">No leave requests found.</p>}
    </section></div>
  </div>;
}