import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ExternalLink, Code2, Database, Shield, Smartphone } from 'lucide-react'
import { GithubIcon } from './SocialIcons'

function useScrollReveal() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return { ref, inView }
}

/* ── Badge de tecnología ── */
function TechBadge({ label }) {
  return (
    <span className="px-2.5 py-1 text-xs font-medium rounded-md bg-slate-800 border border-slate-700/60 text-slate-400">
      {label}
    </span>
  )
}

/* ── Tarjeta de reto técnico ── */
function ChallengeItem({ icon: Icon, title, description }) {
  return (
    <div className="flex gap-3 p-3 rounded-xl bg-slate-800/40 border border-slate-700/30">
      <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-violet-500/15 flex items-center justify-center">
        <Icon className="w-4 h-4 text-sky-400" />
      </div>
      <div>
        <p className="text-slate-200 text-sm font-medium">{title}</p>
        <p className="text-slate-500 text-xs leading-relaxed mt-0.5">{description}</p>
      </div>
    </div>
  )
}

const CHALLENGES = [
  {
    icon: Database,
    title: 'Diseño de la base de datos',
    description:
      'Tuve que pensar muy bien cómo relacionar las tablas de animales, empleados y recintos para que todo tuviera sentido y no hubiera errores.',
  },
  {
    icon: Shield,
    title: 'Roles y permisos',
    description:
      'Monté un sistema de login donde no todos los usuarios pueden ver o hacer lo mismo (admin, cuidadores, veterinarios...).',
  },
  {
    icon: Smartphone,
    title: 'Hacer que todo funcionara',
    description:
      'Creé formularios para añadir, borrar y editar información, comprobando que los datos que se meten son correctos.',
  },
  {
    icon: Code2,
    title: 'Juntar el Front con el Back',
    description:
      'El mayor reto fue hacer que la parte visual y la base de datos se comunicaran bien y que el código no fuera un desastre.',
  },
]

/**
 * Projects – muestra el proyecto Zoo-Logic / BLEF-Tech.
 */
export default function Projects() {
  const { ref: titleRef, inView: titleInView } = useScrollReveal()
  const { ref: cardRef, inView: cardInView } = useScrollReveal()

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Encabezado */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 20 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sky-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Lo que he construido
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-slate-100 mb-4">
            Proyectos
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Aquí iré subiendo las cosillas que voy haciendo. Por ahora destaco el proyecto final de grado que hice con mucho esfuerzo.
          </p>
        </motion.div>

        {/* Proyecto principal: Zoo-Logic */}
        <motion.div
          ref={cardRef}
          initial={{ opacity: 0, y: 30 }}
          animate={cardInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="bento-card overflow-hidden"
        >
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Info del proyecto */}
            <div className="p-8 md:p-10">
              {/* Status badge */}
              <div className="flex items-center gap-2 mb-6">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                  Terminado
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-800 border border-slate-700 text-slate-400">
                  Proyecto Final
                </span>
              </div>

              <h3 className="text-3xl font-black text-slate-100 mb-2">
                BLR<span className="text-sky-400">-Zoo</span>
              </h3>
              <p className="text-slate-500 text-sm mb-4">Proyecto Final DAW</p>

              <p className="text-slate-400 leading-relaxed mb-6">
                Este fue mi proyecto final del ciclo de DAW, desarrollado en equipo con 3 compañeros más. Es una aplicación web para gestionar un zoológico. Permite llevar el control de los animales, los recintos, los trabajadores y las visitas. Me sirvió para poner en práctica todo lo que aprendí de backend y frontend.
              </p>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2 mb-8">
                {['PHP', 'Laravel', 'PostgreSQL', 'Supabase', 'JavaScript', 'Bootstrap', 'Blade'].map((t) => (
                  <TechBadge key={t} label={t} />
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://github.com/alopcla16/BLR-Zoo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl
                             bg-slate-900 border border-slate-700 hover:border-violet-500/50
                             text-slate-300 hover:text-slate-100 text-sm font-medium
                             transition-all duration-200 hover:-translate-y-0.5"
                >
                  <GithubIcon className="w-4 h-4" />
                  Ver en GitHub
                </a>
              </div>
            </div>

            {/* Retos técnicos */}
            <div className="p-8 md:p-10 border-t lg:border-t-0 lg:border-l border-slate-800/60">
              <h4 className="text-slate-300 font-semibold text-sm uppercase tracking-wider mb-5 flex items-center gap-2">
                <span className="w-4 h-px bg-violet-500" />
                Lo que aprendí haciendo esto
              </h4>
              <div className="flex flex-col gap-3">
                {CHALLENGES.map((c) => (
                  <ChallengeItem key={c.title} {...c} />
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Placeholder para próximos proyectos */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 bento-card p-8 text-center border-dashed"
        >
          <p className="text-slate-600 text-sm mb-1">🚀 Próximamente</p>
          <p className="text-slate-400">
            Seguiré subiendo proyectos por aquí según los vaya terminando.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
