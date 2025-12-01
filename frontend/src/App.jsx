import React from 'react'
import { Outlet } from 'react-router-dom'

export default function App(){
  return (
    <div style={{padding:20,fontFamily:'Arial'}}>
      <h1>IT - HR App (Demo)</h1>
      <Outlet/>
    </div>
  )
}
