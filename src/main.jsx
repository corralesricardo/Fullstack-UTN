import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'


createRoot(document.getElementById('root')).render(
//stricttmode --modo desarrollador, este modo testea(monta,actualiza y desmonta,por eso se vera 2 veces una output )
//<StrictMode> 
//    <App />
//  </StrictMode>,

<App />

)
