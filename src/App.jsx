import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import Availability from "./pages/Availability";
import LeaveRequests from "./pages/LeaveRequests";
import AdminDashboard from "./pages/AdminDashboard";

const demoUsers=[
  {id:"coach-1",name:"Manikandan",role:"student",organizationId:"org-1",managedCoachIds:[]},
  {id:"org-admin-1",name:"Jordan Lee",role:"ORG_ADMIN",organizationId:"org-1",managedCoachIds:[]},
  {id:"coach-admin-1",name:"Taylor Smith",role:"COACH_ADMIN",organizationId:"org-1",managedCoachIds:["coach-1","coach-2"]}
];
export default function App(){
  const [user,setUser]=useState(demoUsers[0]);
  return <div className="app-shell"><Sidebar user={user}/><div className="main-area"><Header user={user} setUser={setUser} users={demoUsers}/><main>
    <Routes>
      <Route path="/" element={<Dashboard user={user}/>}/>
      <Route path="/availability" element={<Availability user={user}/>}/>
      <Route path="/leaves" element={<LeaveRequests user={user}/>}/>
      <Route path="/admin" element={user.role==="COACH"?<Navigate to="/"/>:<AdminDashboard user={user}/>}/>
      <Route path="*" element={<Navigate to="/"/>}/>
    </Routes>
  </main></div></div>;
}