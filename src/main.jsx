import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// importing boostrap
import 'bootstrap/dist/css/bootstrap.min.css';
// importing boostrap icons
import 'bootstrap-icons/font/bootstrap-icons.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
    
  </StrictMode>,
)
