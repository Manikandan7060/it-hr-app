import React, { useState, useEffect } from 'react'
import API from '../api'

export default function Tickets(){
  const [list,setList] = useState([]);
  const [title,setTitle] = useState('');
  const [category,setCategory] = useState('Hardware');
  const [priority,setPriority] = useState('Medium');
  const [description,setDescription] = useState('');

  useEffect(()=>{ async function f(){ const res = await API.get('/tickets/my', { headers: API.authHeader() }); setList(res.data || []); } f(); },[])

  const submit = async (e)=>{
    e.preventDefault();
    await API.post('/tickets', { title, category, priority, description }, { headers: API.authHeader() });
    alert('Ticket raised');
  }

  return (
    <div>
      <h3>Raise Ticket</h3>
      <form onSubmit={submit} style={{maxWidth:500}}>
        <div><input placeholder='Title' value={title} onChange={e=>setTitle(e.target.value)} /></div>
        <div><input placeholder='Category' value={category} onChange={e=>setCategory(e.target.value)} /></div>
        <div><select value={priority} onChange={e=>setPriority(e.target.value)}><option>High</option><option>Medium</option><option>Low</option></select></div>
        <div><textarea placeholder='Description' value={description} onChange={e=>setDescription(e.target.value)} /></div>
        <button type='submit'>Submit</button>
      </form>

      <h4>Your Tickets</h4>
      {list.map(t=> (
        <div key={t.id} style={{border:'1px solid #ddd',padding:8,margin:6}}>
          <div>{t.title} - {t.status}</div>
          <div>{t.description}</div>
        </div>
      ))}
    </div>
  )
}
