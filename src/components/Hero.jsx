import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

/* ── Animación de contenedor: los hijos aparecen en cascada ── */
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}


/**
 * Hero – primera sección del portfolio.
 * Muestra saludo, nombre, stack y CTA.
 */
export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16"
    >
      {/* Decoración: bola de luz central */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div
          className="w-[600px] h-[600px] rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, rgba(168,85,247,0.7) 0%, rgba(56,189,248,0.3) 50%, transparent 70%)',
          }}
        />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-4xl w-full text-center"
      >
        {/* Chip de disponibilidad */}
        <motion.div variants={item} className="flex justify-center mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
                           bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Disponible para proyectos
          </span>
        </motion.div>

        {/* Saludo */}
        <motion.p variants={item} className="text-slate-400 text-lg mb-2 font-medium">
          Hola, soy
        </motion.p>

        {/* Nombre */}
        <motion.h1
          variants={item}
          className="text-5xl md:text-7xl font-black tracking-tight mb-4 leading-none"
        >
          <span className="text-slate-100">Alejandro </span>
          <span className="gradient-text">López Claro</span>
        </motion.h1>

        {/* Título profesional */}
        <motion.p
          variants={item}
          className="text-xl md:text-2xl text-slate-400 font-medium mb-6"
        >
          Desarrollador Full-Stack &amp;{' '}
          <span className="text-sky-400">Especialista en Automatizaciones</span>
        </motion.p>

        {/* Propuesta de valor */}
        <motion.p
          variants={item}
          className="max-w-2xl mx-auto text-slate-400 text-base md:text-lg leading-relaxed mb-8"
        >
          ¡Hola! Acabo de terminar el Grado Superior de Desarrollo de Aplicaciones Web (DAW) y busco mi primera oportunidad como programador. Vengo de sectores muy diferentes como la Armada, la hostelería y la logística, donde aprendí a trabajar duro y adaptarme a todo. Me encanta picar código y también trastear con automatizaciones.
        </motion.p>

        {/* CTAs */}
        <motion.div variants={item} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl
                       bg-violet-500 hover:bg-violet-400 text-white font-semibold
                       transition-all duration-200 shadow-lg shadow-violet-500/30
                       hover:shadow-violet-500/50 hover:-translate-y-0.5 glow-violet"
          >
            Ver mis proyectos
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl
                       border border-slate-700 hover:border-sky-500/50
                       text-slate-300 hover:text-slate-100 font-semibold
                       transition-all duration-200 hover:-translate-y-0.5"
          >
            Contactar
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div variants={item} className="flex items-center justify-center gap-4 mt-8">
          <a
            href="https://github.com/alopcla16"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-100 hover:bg-slate-800/60
                       transition-all duration-200"
            aria-label="GitHub"
          >
            <GithubIcon className="w-5 h-5" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-100 hover:bg-slate-800/60
                       transition-all duration-200"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="w-5 h-5" />
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-600"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  )
}
