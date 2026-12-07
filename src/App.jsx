
import { Routes, Route, Navigate } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Customers from './pages/Customers'
import { ToastContainer, toast } from 'react-toastify';
import Repairs from './pages/Repairs';
import Technicians from './pages/Technicians';
import Payments from './pages/Payments';

function App() {
  return (
    <>
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/customers" element={<Customers/>}/>
      <Route path="/repairs" element={<Repairs/>}/>
      <Route path="/technicians" element={<Technicians/>}/>
      <Route path="/payments" element={<Payments/>}/>
    </Routes>
    <ToastContainer position="top-right" autoClose={3000} theme="colored" />
    </>
    
  )
}

export default App
