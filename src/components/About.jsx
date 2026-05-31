import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Anchor, UtensilsCrossed, Package, Code2, Zap, Target } from 'lucide-react'

/* ── Hook de scroll reveal ── */
function useScrollReveal() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return { ref, inView }
}

/* ── Tarjeta de etapa de vida ── */
function StageCard({ icon: Icon, period, title, description, color }) {
  const { ref, inView } = useScrollReveal()
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="bento-card relative p-6 flex gap-4"
    >
      <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">{period}</p>
        <h3 className="text-slate-100 font-semibold mb-1">{title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
      </div>
    </motion.div>
  )
}

const STAGES = [
  {
    icon: Anchor,
    period: 'Mi experiencia anterior',
    title: 'Armada Española',
    description:
      'Dos años de servicio en la Armada, donde aprendí el valor de la disciplina, el compañerismo y saber reaccionar cuando las cosas se ponen difíciles.',
    color: 'bg-blue-500/15 text-blue-400',
  },
  {
    icon: UtensilsCrossed,
    period: 'Mi experiencia anterior',
    title: 'Hostelería',
    description:
      'He trabajado bastante en hostelería, lidiando con el estrés del día a día, atendiendo al público y aprendiendo a organizar mil cosas a la vez sin perder los nervios.',
    color: 'bg-amber-500/15 text-amber-400',
  },
  {
    icon: Package,
    period: 'Mi experiencia anterior',
    title: 'Logística y almacén',
    description:
      'También pasé por el sector logístico. Me ayudó a entender cómo organizar procesos y hacer que las cosas funcionen de forma más eficiente.',
    color: 'bg-emerald-500/15 text-emerald-400',
  },
  {
    icon: Code2,
    period: 'Presente',
    title: 'Titulado en Desarrollo de Aplicaciones Web',
    description:
      'Acabo de terminar mi formación oficial en Desarrollo de Aplicaciones Web. Estoy con muchas ganas de empezar a trabajar, seguir aprendiendo y aportar lo mejor de mí en un equipo.',
    color: 'bg-violet-500/15 text-violet-400',
  },
]

/**
 * About – sección de storytelling sobre la trayectoria de Alejandro.
 */
export default function About() {
  const { ref: titleRef, inView: titleInView } = useScrollReveal()

  return (
    <section id="about" className="py-24 px-6">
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
            Un poco sobre mí
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-slate-100 mb-4">
            De dónde vengo
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Mi camino hasta llegar a la programación ha dado unas cuantas vueltas, pero todas esas experiencias me han servido para formarme como profesional.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Timeline de etapas */}
          <div className="flex flex-col gap-4">
            {STAGES.map((stage) => (
              <StageCard key={stage.title} {...stage} />
            ))}
          </div>

          {/* Texto de storytelling */}
          <div className="space-y-6">
            {[
              {
                icon: Target,
                title: 'Ganas de aprender y trabajar',
                body: 'Sé que mi currículum da muchos saltos, pero eso me ha enseñado a adaptarme rápido a cualquier situación. Aunque sea junior programando, tengo mucha experiencia trabajando en equipo y resolviendo problemas del día a día.',
                accent: '#38bdf8',   // sky
              },
              {
                icon: Zap,
                title: 'Compromiso y constancia',
                body: 'Mi paso por trabajos tan exigentes me ha enseñado que las cosas se consiguen con esfuerzo. Ahora aplico esa misma cabezonería cuando un código no compila o cuando tengo que aprender una tecnología nueva desde cero.',
                accent: '#34d399',   // emerald
              },
            ].map(({ icon: Icon, title, body, accent }) => {
              const { ref, inView } = useScrollReveal()
              return (
                <motion.div
                  key={title}
                  ref={ref}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6 }}
                  className="bento-card p-6"
                  style={{ borderLeftColor: accent, borderLeftWidth: '3px' }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <Icon className="w-5 h-5" style={{ color: accent }} />
                    <h3 className="text-slate-100 font-semibold">{title}</h3>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">{body}</p>
                </motion.div>
              )
            })}

            {/* Quote */}
            <motion.blockquote
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="border-l-2 border-violet-500 pl-4 italic text-slate-400"
            >
              "Puede que sea junior tirando líneas de código, pero soy senior a la hora de trabajar duro y comprometerme con lo que hago."
            </motion.blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}
