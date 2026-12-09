import { useEffect, useState } from "react";
import { Plus, Trash2, CalendarClock } from "lucide-react";
import { api } from "../services/api";

const days=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
const emptyWeekly={day:"Monday",start:"09:00",end:"17:00"};
const emptyException={from:"",to:"",type:"UNAVAILABLE",reason:""};
export default function Availability({user}) {
  const [items,setItems]=useState([]),[exceptions,setExceptions]=useState([]);
  const [form,setForm]=useState(emptyWeekly),[exForm,setExForm]=useState(emptyException);
  const [editing,setEditing]=useState(null),[error,setError]=useState(""),[message,setMessage]=useState("");
  const refresh=async()=>{setItems(await api.getAvailability(user));setExceptions(await api.getExceptions(user));};
  useEffect(()=>{refresh();},[user]);
  const save=async e=>{e.preventDefault();setError("");setMessage("");try{
    await api.saveAvailability(user,{...form,id:editing,coachId:user.id,organizationId:user.organizationId});
    setForm(emptyWeekly);setEditing(null);setMessage("Weekly availability saved.");await refresh();
  }catch(err){setError(err.message);}};
  const edit=x=>{setEditing(x.id);setForm({day:x.day,start:x.start,end:x.end});};
  const remove=async id=>{if(!confirm("Delete this availability interval?"))return;try{await api.deleteAvailability(user,id);refresh();}catch(e){setError(e.message);}};
  const saveException=async e=>{e.preventDefault();setError("");try{await api.saveException(user,{...exForm,coachId:user.id,organizationId:user.organizationId});setExForm(emptyException);setMessage("Dated exception saved.");refresh();}catch(err){setError(err.message);}};
  return <div className="page"><div className="page-heading"><div><p className="eyebrow">SCHEDULE</p><h1>{user.role==="COACH"?"My availability":"Coach availability"}</h1><p className="muted">{user.role==="COACH"?"Set your recurring weekly hours and date-specific exceptions.":"View availability within your authorized organization scope."}</p></div></div>
    {error&&<div className="alert error">{error}</div>}{message&&<div className="alert success">{message}</div>}
    <div className="content-grid availability-grid">
      {user.role==="COACH" && <section className="panel"><div className="panel-head"><div><h2>{editing?"Edit weekly interval":"Add weekly availability"}</h2><p className="muted">Choose a day and time range.</p></div></div>
        <form onSubmit={save} className="form-stack"><label>Day<select value={form.day} onChange={e=>setForm({...form,day:e.target.value})}>{days.map(d=><option key={d}>{d}</option>)}</select></label><div className="two-fields"><label>Start time<input type="time" required value={form.start} onChange={e=>setForm({...form,start:e.target.value})}/></label><label>End time<input type="time" required value={form.end} onChange={e=>setForm({...form,end:e.target.value})}/></label></div><button className="btn primary" type="submit"><Plus size={16}/>{editing?"Update interval":"Add availability"}</button>{editing&&<button className="btn secondary" type="button" onClick={()=>{setEditing(null);setForm(emptyWeekly);}}>Cancel edit</button>}</form>
      </section>}
      <section className="panel"><div className="panel-head"><div><h2>Weekly schedule</h2><p className="muted">Your recurring availability</p></div></div>
        {days.map(day=><div className="schedule-row" key={day}><strong>{day}</strong><div className="intervals">{items.filter(x=>x.day===day).map(x=><span className="time-chip" key={x.id}>{x.start} – {x.end}{user.role==="COACH" && <><button title="Edit" onClick={()=>edit(x)}>Edit</button><button title="Delete" onClick={()=>remove(x.id)}><Trash2 size={13}/></button></>}</span>)}{!items.some(x=>x.day===day)&&<span className="muted">Not set</span>}</div></div>)}
      </section>
    </div>
    {user.role==="COACH" && <section className="panel exception-panel"><div className="panel-head"><div><h2><CalendarClock size={19}/> Dated exceptions</h2><p className="muted">Add a one-time change to your regular schedule.</p></div></div>
      <form onSubmit={saveException} className="exception-form"><label>From<input type="date" required value={exForm.from} onChange={e=>setExForm({...exForm,from:e.target.value})}/></label><label>To<input type="date" required min={exForm.from||undefined} value={exForm.to} onChange={e=>setExForm({...exForm,to:e.target.value})}/></label><label>Exception type<select value={exForm.type} onChange={e=>setExForm({...exForm,type:e.target.value})}><option value="UNAVAILABLE">Unavailable</option><option value="AVAILABLE">Extra availability</option></select></label><label>Reason<input placeholder="Optional reason" value={exForm.reason} onChange={e=>setExForm({...exForm,reason:e.target.value})}/></label><button className="btn primary" type="submit">Save exception</button></form>
      {exceptions.map(x=><div className="list-row" key={x.id}><div><strong>{x.from} to {x.to}</strong><small>{x.type} {x.reason&&`· ${x.reason}`}</small></div><span className="status pending">Exception</span></div>)}
      {!exceptions.length&&<p className="empty">No dated exceptions added.</p>}
    </section>}
    <p className="demo-note">All times are entered as local clock times in this demo. Connect the backend timezone contract before production.</p>
  </div>;
}