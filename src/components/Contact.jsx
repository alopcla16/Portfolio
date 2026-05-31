import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, MapPin, ArrowRight, Heart } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

function useScrollReveal() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return { ref, inView }
}

/* ── Enlace social ── */
function SocialLink({ href, icon: Icon, label, description }) {
  return (
    <a
      href={href}
      target={href.startsWith('mailto') ? '_self' : '_blank'}
      rel="noopener noreferrer"
      className="bento-card flex items-center gap-4 p-5 hover:-translate-y-1 transition-all duration-200 group"
    >
      <div className="w-11 h-11 rounded-xl bg-violet-500/15 border border-violet-500/30
                      flex items-center justify-center flex-shrink-0
                      group-hover:bg-indigo-500/25 transition-colors">
        <Icon className="w-5 h-5 text-sky-400" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-slate-100 font-semibold text-sm">{label}</p>
        <p className="text-slate-500 text-xs truncate">{description}</p>
      </div>
      <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-sky-400 group-hover:translate-x-1 transition-all" />
    </a>
  )
}

const SOCIAL_LINKS = [
  {
    href: 'mailto:lopezclaroalejandro@gmail.com',
    icon: Mail,
    label: 'Enviar Email',
    description: 'lopezclaroalejandro@gmail.com',
  },
  {
    href: 'https://linkedin.com/in/alejandro-lopez-claro',
    icon: LinkedinIcon,
    label: 'LinkedIn',
    description: 'linkedin.com/in/alejandro-lopez-claro',
  },
  {
    href: 'https://github.com/alopcla16',
    icon: GithubIcon,
    label: 'GitHub',
    description: 'github.com/alopcla16',
  },
]

/**
 * Contact – sección de contacto y pie de página.
 */
export default function Contact() {
  const { ref, inView } = useScrollReveal()

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* CTA card principal */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-2xl border border-violet-500/30 mb-12"
          style={{
            background:
              'linear-gradient(135deg, rgba(168,85,247,0.1) 0%, rgba(56,189,248,0.06) 50%, rgba(52,211,153,0.05) 100%)',
          }}
        >
          {/* Glow decorativo */}
          <div
            aria-hidden="true"
            className="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-15"
            style={{ background: 'radial-gradient(circle, #a855f7, transparent)' }}
          />

          <div className="relative z-10 p-10 md:p-16 text-center">
            <p className="text-sky-400 text-sm font-semibold uppercase tracking-widest mb-4">
              ¿Trabajamos juntos?
            </p>
            <h2 className="text-4xl md:text-5xl font-black text-slate-100 mb-4">
              Hablemos
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto text-lg leading-relaxed mb-8">
              Estoy buscando mi primera oportunidad como programador junior. Si crees que puedo encajar en tu equipo y tienes paciencia para ayudarme a seguir creciendo, ¡escríbeme! Prometo ponerle muchas ganas.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="mailto:lopezclaroalejandro@gmail.com"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl
                           bg-violet-500 hover:bg-violet-400 text-white font-semibold
                           transition-all duration-200 shadow-lg shadow-violet-500/30
                           hover:shadow-violet-500/50 hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4" />
                Enviar Email
              </a>
              <a
                href="https://linkedin.com/in/alejandro-lopez-claro"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl
                           bg-sky-500/20 border border-sky-500/40 hover:bg-sky-500/30
                           text-sky-300 hover:text-sky-200 font-semibold
                           transition-all duration-200 hover:-translate-y-0.5"
              >
                <LinkedinIcon className="w-4 h-4" />
                LinkedIn
              </a>
            </div>
          </div>
        </motion.div>

        {/* Links sociales */}
        <div className="grid sm:grid-cols-3 gap-4 mb-16">
          {SOCIAL_LINKS.map((link, i) => (
            <motion.div
              key={link.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <SocialLink {...link} />
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <footer className="border-t border-slate-800/60 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-500 text-sm">
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5" />
            <span>Sevilla, España</span>
          </div>

          <p className="flex items-center gap-1.5">
            Hecho con{' '}
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />{' '}
            por{' '}
            <span className="text-slate-300 font-medium">Alejandro López Claro</span>
          </p>

          <p>© {new Date().getFullYear()} · Todos los derechos reservados</p>
        </footer>
      </div>
    </section>
  )
}
