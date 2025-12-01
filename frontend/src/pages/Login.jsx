import React, { useState } from 'react'
import API from '../api'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const nav = useNavigate();

  const submit = async (e) =>{
    e.preventDefault();
    try{
      const res = await API.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      nav('/dashboard');
    }catch(e){ alert('Login failed'); }
  }

  return (
    <form onSubmit={submit} style={{maxWidth:400}}>
      <div>
        <label>Email</label>
        <input value={email} onChange={e=>setEmail(e.target.value)} />
      </div>
      <div>
        <label>Password</label>
        <input type='password' value={password} onChange={e=>setPassword(e.target.value)} />
      </div>
      <button type='submit'>Login</button>
    </form>
  )
}
