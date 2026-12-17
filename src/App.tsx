import { useEffect } from 'react'
import Navbar from './components/Navbar'
import SeccionInicio from './components/inicio/SeccionInicio'
import SeccionServicios from './components/SeccionServicios'
import SeccionComoTrabajamos from './components/SeccionComoTrabajamos'
import SeccionProyectos from './components/SeccionProyectos'
import SeccionPrecios from './components/SeccionPrecios'
import SeccionEquipo from './components/SeccionEquipo'
import SeccionContacto from './components/SeccionContacto'
import PiePagina from './components/PiePagina'
import { useRevelar } from './proceso/hooks'
import { useVistaMovil } from './useVistaMovil'

export default function App() {
  const movil = useVistaMovil()
  useRevelar()
  // El navegador busca el #ancla antes de que React dibuje: saltar cuando las secciones ya existen.
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1))
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <>
      <Navbar movil={movil} />
      <main data-vista-movil={movil || undefined}>
        <SeccionInicio />
        <SeccionServicios />
        {!movil && <SeccionComoTrabajamos />}
        <SeccionProyectos />
        <SeccionPrecios />
        <SeccionEquipo />
        <SeccionContacto />
      </main>
      <PiePagina movil={movil} />
    </>
  )
}
