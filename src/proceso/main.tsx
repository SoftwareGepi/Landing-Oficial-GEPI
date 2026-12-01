import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import ProcesoPage from './ProcesoPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ProcesoPage />
  </StrictMode>,
)
