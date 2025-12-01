import React, { useState } from 'react'
import API from '../api'
import { useNavigate } from 'react-router-dom'

export default function ApplyWFH(){
  const [date,setDate] = useState('');
  const [reason,setReason] = useState('');
  const nav = useNavigate();
  const submit = async (e)=>{
    e.preventDefault();
    try{ await API.post('/wfh/apply',{ date, reason }, { headers: API.authHeader() }); alert('Applied'); nav('/dashboard'); }
    catch(e){ alert('Failed'); }
  }
  return (
    <form onSubmit={submit} style={{maxWidth:400}}>
      <div>
        <label>Date</label>
        <input type='date' value={date} onChange={e=>setDate(e.target.value)} />
      </div>
      <div>
        <label>Reason</label>
        <textarea value={reason} onChange={e=>setReason(e.target.value)} />
      </div>
      <button type='submit'>Apply WFH</button>
    </form>
  )
}
