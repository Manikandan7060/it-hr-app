import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import Login from './pages/Login'
import EmployeeDashboard from './pages/EmployeeDashboard'
import ApplyLeave from './pages/ApplyLeave'
import ApplyWFH from './pages/ApplyWFH'
import Tickets from './pages/Tickets'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<App/>}>
          <Route index element={<Login/>} />
          <Route path='dashboard' element={<EmployeeDashboard/>} />
          <Route path='apply-leave' element={<ApplyLeave/>} />
          <Route path='apply-wfh' element={<ApplyWFH/>} />
          <Route path='tickets' element={<Tickets/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)
