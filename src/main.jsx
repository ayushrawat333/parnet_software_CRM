import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from "react-router-dom"  
import { SalesProvider } from '../src/context/SalesContext.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SalesProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
    </SalesProvider>    
  </StrictMode>,
)
