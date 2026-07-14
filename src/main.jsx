import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import WhatsAppFloat from './components/Whatsappfloat.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
     <WhatsAppFloat />
  </StrictMode>,
)
