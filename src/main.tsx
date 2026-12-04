import React from 'react'
import ReactDOM from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import App from './App'
import './index.css'

const lenis = new Lenis({ lerp: 0.08, smoothWheel: true })
function raf(t: number) {
  lenis.raf(t)
  requestAnimationFrame(raf)
}
requestAnimationFrame(raf)
window.__lenis = lenis

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* TODO: switch reducedMotion back to "user" before launch. */}
    <MotionConfig reducedMotion="never">
      <App />
    </MotionConfig>
  </React.StrictMode>,
)
