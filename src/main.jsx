import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import styles from 'index.module.css'
import App from './App.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode> {/* Renders app initially two, run the hook twice */}
    <App /> {/* Main react Application */}
  </StrictMode>,
)
