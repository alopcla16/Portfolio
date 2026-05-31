import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'

/**
 * App – componente raíz del portfolio.
 * Renderiza el Layout general con todas las secciones.
 */
function App() {
  return (
    <div className="relative min-h-screen bg-[#020617] text-slate-200 overflow-x-hidden">
      {/* Fondo decorativo: gradiente radial superior */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(168,85,247,0.12) 0%, rgba(56,189,248,0.05) 60%, transparent 100%)',
        }}
      />

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </div>
  )
}

export default App
