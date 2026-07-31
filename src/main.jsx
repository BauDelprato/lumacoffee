import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";
import Lenis from 'lenis'
import "./styles/variables.css";
import './index.css'
import App from './App.jsx'

const lenis = new Lenis({
  duration: 1.4,
  smoothWheel: true,
  wheelMultiplier: 0.8,
})

function raf(time) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}

requestAnimationFrame(raf)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)