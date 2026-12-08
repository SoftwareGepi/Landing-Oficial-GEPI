import SeccionComoTrabajamos from './components/SeccionComoTrabajamos'
import SeccionProyectos from './components/SeccionProyectos'
import SeccionEquipo from './components/SeccionEquipo'
import ExploradorEstilo from './components/ExploradorEstilo'

export default function App() {
  return (
    <>
      <main>
        <SeccionComoTrabajamos />
        <SeccionProyectos />
        <SeccionEquipo />
      </main>
      {/* Herramienta de presentación: quitar al fijar paleta y tipografía */}
      <ExploradorEstilo />
    </>
  )
}
