import React, { useEffect, useState } from 'react'
import API from '../api'
import { useNavigate } from 'react-router-dom'

export default function EmployeeDashboard(){
  const [profile,setProfile] = useState(null);
  const [leaves,setLeaves] = useState([]);
  const [wfhs,setWfhs] = useState([]);
  const nav = useNavigate();

  useEffect(()=>{
    const fetch = async ()=>{
      try{
        const me = await API.get('/auth/me', { headers: API.authHeader() });
        setProfile(me.data);
        const l = await API.get('/leaves/my', { headers: API.authHeader() });
        setLeaves(l.data);
        const w = await API.get('/wfh/my', { headers: API.authHeader() });
        setWfhs(w.data);
      }catch(e){ console.error(e); }
    }
    fetch();
  },[])

  return (
    <div>
      <h2>Welcome {profile?.name}</h2>
      <div style={{display:'flex',gap:20}}>
        <div style={{flex:1}}>
          <h3>Your Leaves</h3>
          {leaves.map(l=> (
            <div key={l.id} style={{border:'1px solid #ddd',padding:8,marginBottom:6}}>
              <div>{l.leaveType} {l.startDate} - {l.endDate}</div>
              <div>Status: {l.status}</div>
            </div>
          ))}
        </div>
        <div style={{flex:1}}>
          <h3>Your WFH</h3>
          {wfhs.map(w=> (
            <div key={w.id} style={{border:'1px solid #ddd',padding:8,marginBottom:6}}>
              <div>{w.date}</div>
              <div>Status: {w.status}</div>
            </div>
          ))}
        </div>
        <div style={{width:200}}>
          <button onClick={()=>nav('/apply-leave')}>Apply Leave</button>
          <br/><br/>
          <button onClick={()=>nav('/apply-wfh')}>Apply WFH</button>
          <br/><br/>
          <button onClick={()=>nav('/tickets')}>Raise Ticket</button>
        </div>
      </div>
    </div>
  )
}
