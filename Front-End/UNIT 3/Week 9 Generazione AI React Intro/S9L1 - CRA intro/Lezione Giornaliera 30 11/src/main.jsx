// main.jsx è il primo file che parte all'avvio dell'applicazione: monta il complent App.jsx nell'unico HTML esposto
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
