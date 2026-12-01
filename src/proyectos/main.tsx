import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import ProyectosPage from './ProyectosPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ProyectosPage />
  </StrictMode>,
)
