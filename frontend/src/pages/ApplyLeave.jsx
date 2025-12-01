import React, { useState } from 'react'
import API from '../api'
import { useNavigate } from 'react-router-dom'

export default function ApplyLeave(){
  const [leaveType,setLeaveType] = useState('CL');
  const [startDate,setStartDate] = useState('');
  const [endDate,setEndDate] = useState('');
  const [reason,setReason] = useState('');
  const nav = useNavigate();

  const submit = async (e)=>{
    e.preventDefault();
    try{
      await API.post('/leaves/apply', { leaveType, startDate, endDate, reason }, { headers: API.authHeader() });
      alert('Applied'); nav('/dashboard');
    }catch(e){ alert('Failed'); }
  }

  return (
    <form onSubmit={submit} style={{maxWidth:400}}>
      <div>
        <label>Type</label>
        <select value={leaveType} onChange={e=>setLeaveType(e.target.value)}>
          <option value='CL'>CL</option>
          <option value='SL'>SL</option>
          <option value='PL'>PL</option>
          <option value='LOP'>LOP</option>
        </select>
      </div>
      <div>
        <label>Start</label>
        <input type='date' value={startDate} onChange={e=>setStartDate(e.target.value)} />
      </div>
      <div>
        <label>End</label>
        <input type='date' value={endDate} onChange={e=>setEndDate(e.target.value)} />
      </div>
      <div>
        <label>Reason</label>
        <textarea value={reason} onChange={e=>setReason(e.target.value)} />
      </div>
      <button type='submit'>Apply</button>
    </form>
  )
}
