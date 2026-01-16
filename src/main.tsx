import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import TSPlayground from './App.tsx'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
      <TSPlayground />
    </div>
  </StrictMode>,
)
