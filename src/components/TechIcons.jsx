/**
 * TechIcons – iconos de tecnologías usando Simple Icons CDN.
 * Cada icono tiene su color de marca adaptado a la paleta oscura.
 */

/* Mapa: slug de SimpleIcons → color hex (adaptado al dark mode) */
const ICON_MAP = {
  html5:      { slug: 'html5',       color: 'E34F26', label: 'HTML5' },
  css3:       { slug: 'css3',        color: '38bdf8', label: 'CSS3' },
  javascript: { slug: 'javascript',  color: 'F7DF1E', label: 'JavaScript' },
  react:      { slug: 'react',       color: '61DAFB', label: 'React' },
  php:        { slug: 'php',         color: 'a78bfa', label: 'PHP' },
  laravel:    { slug: 'laravel',     color: 'FF2D20', label: 'Laravel' },
  python:     { slug: 'python',      color: '34d399', label: 'Python' },
  java:       { slug: 'java',        color: 'f97316', label: 'Java' },
  mysql:      { slug: 'mysql',       color: '38bdf8', label: 'MySQL' },
  postgresql: { slug: 'postgresql',  color: '4169E1', label: 'PostgreSQL' },
  supabase:   { slug: 'supabase',    color: '3ECF8E', label: 'Supabase' },
  zapier:     { slug: 'zapier',      color: 'FF4A00', label: 'Zapier' },
}

/**
 * TechIcon – muestra el logo de una tecnología desde Simple Icons CDN.
 * @param {string} tech - clave del ICON_MAP
 * @param {string} size - clase CSS de tamaño (default: w-6 h-6)
 */
export function TechIcon({ tech, size = 'w-6 h-6' }) {
  if (tech === 'java') {
    return (
      <img
        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg"
        alt="Java"
        title="Java"
        className={`${size} object-contain`}
        loading="lazy"
      />
    )
  }

  const entry = ICON_MAP[tech]
  if (!entry) return null
  return (
    <img
      src={`https://cdn.simpleicons.org/${entry.slug}/${entry.color}`}
      alt={entry.label}
      title={entry.label}
      className={`${size} object-contain`}
      loading="lazy"
    />
  )
}

export default ICON_MAP
