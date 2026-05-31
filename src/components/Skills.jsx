import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Zap } from 'lucide-react'
import { TechIcon } from './TechIcons'

function useScrollReveal(margin = '-80px') {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin })
  return { ref, inView }
}

/* ── Skill pill con icono de tecnología ── */
function SkillPill({ name, level, techKey, barColor, delay = 0 }) {
  const { ref, inView } = useScrollReveal()
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.4, delay, ease: 'easeOut' }}
      className="bento-card p-4 flex flex-col gap-2 hover:-translate-y-1 transition-transform cursor-default"
    >
      <div className="flex items-center justify-between">
        {/* Nombre + icono */}
        <div className="flex items-center gap-2">
          {techKey && <TechIcon tech={techKey} size="w-5 h-5" />}
          <span className="text-slate-200 text-sm font-medium">{name}</span>
        </div>
        <span className="text-xs font-semibold" style={{ color: barColor }}>
          {level}%
        </span>
      </div>
      <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, delay: delay + 0.2, ease: 'easeOut' }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${barColor}bb, ${barColor})` }}
        />
      </div>
    </motion.div>
  )
}

/* ── Tarjeta de herramienta de automatización ── */
function AutoCard({ name, techKey, description, glowColor, delay = 0 }) {
  const { ref, inView } = useScrollReveal()
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="bento-card relative p-5 overflow-hidden hover:-translate-y-1 transition-transform"
    >
      {/* Glow decorativo */}
      <div
        aria-hidden="true"
        className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-15"
        style={{ background: `radial-gradient(circle, ${glowColor}, transparent)` }}
      />
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center border"
          style={{
            background: `${glowColor}20`,
            borderColor: `${glowColor}40`,
          }}
        >
          {techKey ? (
            <TechIcon tech={techKey} size="w-5 h-5" />
          ) : (
            <Zap className="w-4 h-4" style={{ color: glowColor }} />
          )}
        </div>
        <span className="text-slate-100 font-semibold">{name}</span>
      </div>
      <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
    </motion.div>
  )
}

/* ── Datos con colores por tecnología ──
   violet (#a855f7) → morado     sky (#38bdf8) → azul cielo    emerald (#34d399) → verde claro
*/
const DEV_SKILLS = [
  { name: 'HTML / CSS',         techKey: 'html5',      level: 90, barColor: '#f97316' },
  { name: 'JavaScript / React', techKey: 'react',      level: 72, barColor: '#38bdf8' }, // sky
  { name: 'PHP / Laravel',      techKey: 'php',        level: 68, barColor: '#a855f7' }, // violet
  { name: 'Python',             techKey: 'python',     level: 30, barColor: '#34d399' }, // emerald
  { name: 'Java / Hibernate',               techKey: 'java',       level: 60, barColor: '#fb923c' },
  { name: 'PostgreSQL / Supabase',techKey: 'supabase', level: 70, barColor: '#34d399' }, // emerald
]

const AUTO_SKILLS = [
  {
    name: 'Zapier',
    techKey: 'zapier',
    description:
      'Lo uso para conectar aplicaciones que no se hablan entre sí y automatizar esas tareas repetitivas y aburridas que nadie quiere hacer a mano.',
    glowColor: '#FF4A00',
  },

  {
    name: 'Go High Level',
    techKey: null,
    description:
      'Conozco esta plataforma para gestionar CRM, embudos de venta y automatizar mensajes. Me parece súper interesante.',
    glowColor: '#a855f7',
  },
  {
    name: 'Funnel Chat',
    techKey: null,
    description:
      'Otra herramienta que he estado probando para crear chatbots y automatizar conversaciones de WhatsApp.',
    glowColor: '#34d399',
  },
]

/**
 * Skills – sección de habilidades técnicas y automatizaciones.
 */
export default function Skills() {
  const { ref: titleRef, inView: titleInView } = useScrollReveal()

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Encabezado */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 20 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-violet-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Lo que hago
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-slate-100 mb-4">
            Skills &amp; Herramientas
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Lo que he aprendido en el grado superior y en mis proyectos personales. Además del desarrollo web, he aprendido sobre{' '}
            <span className="text-sky-400 font-medium">automatización</span>.
          </p>
        </motion.div>

        {/* Grid principal Bento */}
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Skills de desarrollo */}
          <div className="lg:col-span-3">
            <h3 className="text-slate-300 font-semibold text-sm uppercase tracking-wider mb-5 flex items-center gap-2">
              <span className="w-5 h-px bg-sky-400" />
              Desarrollo
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {DEV_SKILLS.map((skill, i) => (
                <SkillPill key={skill.name} {...skill} delay={i * 0.08} />
              ))}
            </div>
          </div>

          {/* Automatizaciones */}
          <div className="lg:col-span-2">
            <h3 className="text-slate-300 font-semibold text-sm uppercase tracking-wider mb-5 flex items-center gap-2">
              <span className="w-5 h-px bg-violet-400" />
              Automatizaciones
            </h3>
            <div className="flex flex-col gap-3">
              {AUTO_SKILLS.map((tool, i) => (
                <AutoCard key={tool.name} {...tool} delay={i * 0.1} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
