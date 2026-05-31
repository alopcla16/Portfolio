# 📚 Documentación del Portfolio — Guía para Programadores que Inician

> Esta guía explica cada tecnología y concepto usado en el portfolio de **Alejandro López Claro**, con ejemplos extraídos directamente del código real del proyecto.

---

## Índice

1. [La arquitectura del proyecto](#1-la-arquitectura-del-proyecto)
2. [HTML — El esqueleto de la página](#2-html--el-esqueleto-de-la-página)
3. [CSS y Tailwind — El estilo visual](#3-css-y-tailwind--el-estilo-visual)
4. [JavaScript — La lógica](#4-javascript--la-lógica)
5. [JSX — HTML dentro de JavaScript](#5-jsx--html-dentro-de-javascript)
6. [React — Componentes y props](#6-react--componentes-y-props)
7. [React Hooks — Estado y efectos](#7-react-hooks--estado-y-efectos)
8. [Framer Motion — Animaciones](#8-framer-motion--animaciones)
9. [Lucide React — Iconos](#9-lucide-react--iconos)
10. [Vite — El servidor de desarrollo](#10-vite--el-servidor-de-desarrollo)
11. [Flujo completo: de main.jsx a la pantalla](#11-flujo-completo-de-mainjsx-a-la-pantalla)

---

## 1. La arquitectura del proyecto

Antes de entrar en código, veamos cómo está **organizado el proyecto**:

          
PORT-FOLIO PROPIO/
├── index.html          ← Punto de entrada HTML (sólo hay uno)
├── package.json        ← Lista de dependencias (librerías instaladas)
├── vite.config.js      ← Configuración del servidor de desarrollo
└── src/
    ├── main.jsx        ← "Arranque" de React
    ├── App.jsx         ← Componente raíz (ensambla todo)
    ├── index.css       ← Estilos globales
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Skills.jsx
        ├── Projects.jsx
        ├── Contact.jsx
        ├── SocialIcons.jsx
        └── TechIcons.jsx
```

**Regla de oro:** cada archivo [.jsx](file:///c:/DAW/PORT-FOLIO%20PROPIO/src/App.jsx) es un *componente* — una pieza de interfaz reutilizable e independiente.

---

## 2. HTML — El esqueleto de la página

HTML es el lenguaje que le dice al navegador **qué contenido mostrar** y en qué orden.

En este proyecto sólo hay **un único archivo HTML**: [index.html](file:///c:/DAW/PORT-FOLIO%20PROPIO/index.html). Todo lo que ves en pantalla es generado por React a partir de ese punto.

```html
<!-- index.html -->
<!doctype html>
<html lang="es" class="dark">
  <head>
    <meta charset="UTF-8" />
    <!-- Descripción para buscadores (SEO) -->
    <meta name="description" content="Portfolio de Alejandro López Claro — Desarrollador Full-Stack..." />
    <title>Alejandro López Claro | Desarrollador Full-Stack</title>

    <!-- Importamos la fuente "Inter" desde Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
  </head>
  <body>
    <!-- React "inyectará" toda la aplicación aquí dentro -->
    <div id="root"></div>

    <!-- Este script arranca React -->
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

### Conceptos clave de HTML usados

| Etiqueta / Atributo | ¿Para qué sirve? |
|---|---|
| `<meta charset="UTF-8">` | Permite caracteres especiales (ñ, tildes, emojis) |
| `<meta name="description">` | Descripción que ven Google y otros buscadores |
| `<link rel="stylesheet">` | Conecta una hoja de estilos CSS externa |
| `<div id="root">` | El "contenedor vacío" donde React monta toda la app |
| `<script type="module">` | Carga el JavaScript moderno (con `import`/`export`) |

---

## 3. CSS y Tailwind — El estilo visual

### CSS clásico ([index.css](file:///c:/DAW/PORT-FOLIO%20PROPIO/src/index.css))

CSS define **cómo se ve** cada elemento: colores, márgenes, fuentes, animaciones.

```css
/* index.css — Estilos globales */

/* Importa Tailwind (genera miles de clases utilitarias automáticamente) */
@import "tailwindcss";

/* Definimos nuestros colores de marca personalizados */
@theme {
  --color-brand-violet: #a855f7;   /* Morado */
  --color-brand-sky: #38bdf8;      /* Azul cielo */
  --color-brand-emerald: #34d399;  /* Verde esmeralda */
}

/* Cada página hace scroll suave al cliclar un enlace de navegación */
html {
  scroll-behavior: smooth;
}

/* Clase reutilizable: texto con degradado violeta → azul → verde */
.gradient-text {
  background: linear-gradient(135deg, #a855f7 0%, #38bdf8 55%, #34d399 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Clase reutilizable: tarjeta "Bento" con glassmorphism */
.bento-card {
  background: rgba(15, 23, 42, 0.85);          /* Fondo semitransparente */
  border: 1px solid rgba(168, 85, 247, 0.15);   /* Borde violeta sutil */
  border-radius: 1.25rem;                        /* Esquinas redondeadas */
  backdrop-filter: blur(12px);                  /* Efecto de cristal esmerilado */
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

/* Al pasar el ratón por encima, el borde se ilumina */
.bento-card:hover {
  border-color: rgba(168, 85, 247, 0.45);
  box-shadow: 0 0 25px rgba(168, 85, 247, 0.1);
}
```

> [!NOTE]
> El **glassmorphism** (efecto cristal) se logra combinando `background` semitransparente + `backdrop-filter: blur()`. Es una tendencia de diseño muy moderna.

### Tailwind CSS — Clases de utilidad

En lugar de escribir CSS tú mismo para cada elemento, Tailwind te da **clases predefinidas** que aplican estilos directamente en el HTML/JSX.

```jsx
/* Ejemplo de Tailwind en Navbar.jsx */

// Sin Tailwind (CSS clásico necesitaría un archivo separado):
// .nav { position: fixed; top: 0; left: 0; right: 0; z-index: 50; }

// Con Tailwind (todo inline, sin archivo CSS extra):
<nav className="fixed top-0 inset-x-0 z-50 max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
```

| Clase Tailwind | Equivalente CSS |
|---|---|
| `fixed` | `position: fixed` |
| `top-0` | `top: 0` |
| `z-50` | `z-index: 50` |
| `flex` | `display: flex` |
| `items-center` | `align-items: center` |
| `px-6` | `padding-left: 1.5rem; padding-right: 1.5rem` |
| `hidden md:flex` | Oculto en móvil, `display:flex` en pantallas medianas+ |
| `text-violet-400` | Color violeta predefinido |

---

## 4. JavaScript — La lógica

JavaScript (JS) es el lenguaje de programación del navegador. Permite **interactividad**: responder a clics, guardar datos, llamar a APIs, etc.

### Variables y constantes

```js
// 'const' → variable que NO cambia (inmutable)
const NAV_LINKS = [
  { label: 'Inicio',     href: '#hero' },
  { label: 'Sobre mí',  href: '#about' },
  { label: 'Skills',    href: '#skills' },
  { label: 'Proyectos', href: '#projects' },
  { label: 'Contacto',  href: '#contact' },
]

// 'let' → variable que SÍ puede cambiar
let menuAbierto = false
menuAbierto = true  // ✅ permitido

// 'var' → antigua, evitar usarla
```

### Arrays y `.map()` — Iterar listas

`.map()` recorre un array y **transforma cada elemento** en algo nuevo. Es el método más usado en React para renderizar listas.

```jsx
// Navbar.jsx — Generamos los enlaces del menú automáticamente
// En lugar de escribir 5 <li> a mano, hacemos:

const NAV_LINKS = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Skills', href: '#skills' },
  // ...etc
]

// .map() devuelve un nuevo array con cada <li> ya creado
<ul>
  {NAV_LINKS.map(({ label, href }) => (
    <li key={href}>
      <a href={href}>{label}</a>
    </li>
  ))}
</ul>

// Resultado equivalente (pero lo genera automáticamente):
// <ul>
//   <li><a href="#hero">Inicio</a></li>
//   <li><a href="#skills">Skills</a></li>
// </ul>
```

> [!IMPORTANT]
> Cada elemento dentro de un `.map()` necesita una prop `key` única. React la usa para identificar qué elemento cambió. Aquí usamos `href` porque es único por enlace.

### Arrow Functions — Funciones modernas

```js
// Función tradicional
function suma(a, b) {
  return a + b
}

// Arrow function equivalente (más concisa)
const suma = (a, b) => a + b

// En el portfolio — detección de scroll en Navbar.jsx:
const onScroll = () => setScrolled(window.scrollY > 50)
//                 ^                 ^
//          sin parámetros      ejecuta esto
```

### Template literals — Strings dinámicos

```js
// En lugar de concatenar con +:
const clase = 'fondo-' + (scrolled ? 'oscuro' : 'transparente')

// Usamos template literals (backticks) con ${}:
const clase = `fondo-${scrolled ? 'oscuro' : 'transparente'}`

// Ejemplo real de Navbar.jsx:
className={`fixed top-0 z-50 transition-all ${
  scrolled
    ? 'bg-slate-950/80 backdrop-blur-lg border-b'
    : 'bg-transparent'
}`}
```

### Operador ternario — If/else en una línea

```jsx
// If/else tradicional:
let icono
if (menuOpen) {
  icono = <X />
} else {
  icono = <Menu />
}

// Ternario (equivalente, una sola línea):
// condición ? (si true) : (si false)
{menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}

// Ejemplo real de Navbar.jsx:
{menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
```

### Operador `&&` — Renderizado condicional

```jsx
// "Muestra esto SÓLO SI la condición es verdadera"
// condición && <ElementoASiEsTrue />

// Ejemplo real de Navbar.jsx — el menú móvil sólo aparece si está abierto:
{menuOpen && (
  <div className="md:hidden bg-slate-950/95 ...">
    {/* contenido del menú */}
  </div>
)}
```

### Spread operator `...` — Expandir objetos

```jsx
// En lugar de pasar cada prop manualmente:
<SkillPill name={skill.name} level={skill.level} techKey={skill.techKey} />

// Con spread operator, pasamos todo el objeto de golpe:
<SkillPill {...skill} />

// Ejemplo real de Skills.jsx:
{DEV_SKILLS.map((skill, i) => (
  <SkillPill key={skill.name} {...skill} delay={i * 0.08} />
))}
```

### Desestructuración — Extraer valores de objetos

```js
// Sin desestructuración:
const label = link.label
const href = link.href

// Con desestructuración (más limpio):
const { label, href } = link

// En parámetros de función — Navbar.jsx:
NAV_LINKS.map(({ label, href }) => (  // ← desestructura cada objeto del array
  <a href={href}>{label}</a>
))
```

---

## 5. JSX — HTML dentro de JavaScript

JSX es una extensión de JavaScript que permite escribir **código similar a HTML dentro de archivos [.jsx](file:///c:/DAW/PORT-FOLIO%20PROPIO/src/App.jsx)**. React lo transforma a llamadas JavaScript puras.

```jsx
// Esto es JSX (parece HTML pero está en un archivo .jsx):
function Saludo() {
  const nombre = "Alejandro"
  return (
    <h1 className="text-3xl font-bold">
      Hola, soy {nombre}
    </h1>
  )
}

// React lo convierte internamente en algo así:
// React.createElement('h1', { className: 'text-3xl font-bold' }, 'Hola, soy ', nombre)
```

### Diferencias JSX vs HTML

| HTML | JSX |
|---|---|
| `class="..."` | `className="..."` |
| `for="..."` | `htmlFor="..."` |
| `<br>` | `<br />` (siempre cerrar) |
| Comentarios `<!-- -->` | `{/* comentario */}` |
| `style="color:red"` | `style={{ color: 'red' }}` |

### Expresiones dentro de JSX

```jsx
// Las llaves {} permiten meter cualquier expresión JavaScript dentro del JSX:
const año = new Date().getFullYear()

// Ejemplo real de Contact.jsx — el año se calcula automáticamente:
<p>© {new Date().getFullYear()} · Todos los derechos reservados</p>
// Resultado: © 2026 · Todos los derechos reservados
```

---

## 6. React — Componentes y props

React es una **librería JavaScript** para construir interfaces de usuario mediante **componentes** reutilizables.

### ¿Qué es un componente?

Un componente es una **función JavaScript que devuelve JSX**. Es como una pieza de Lego: independiente, reutilizable y se puede combinar con otras.

```jsx
// Componente simple — SocialIcons.jsx
export function GithubIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 2C6.477 2..." />
    </svg>
  )
}

// Para usarlo en otro archivo:
import { GithubIcon } from './SocialIcons'

<GithubIcon className="w-6 h-6" />  // ← así se "invoca" el componente
```

### Props — Pasar datos entre componentes

Las **props** (propiedades) son como los parámetros de una función. Permiten pasar datos del componente padre al componente hijo.

```jsx
// Definición del componente TechBadge (Projects.jsx)
// Recibe una prop llamada 'label'
function TechBadge({ label }) {
  return (
    <span className="px-2.5 py-1 text-xs rounded-md bg-slate-800 text-slate-400">
      {label}  {/* muestra el valor recibido */}
    </span>
  )
}

// Uso del componente — pasándole diferentes 'label':
<TechBadge label="PHP" />
<TechBadge label="Laravel" />
<TechBadge label="MySQL" />
// Cada uno genera un badge diferente con el texto correspondiente
```

### Componente con múltiples props — [SkillPill](file:///c:/DAW/PORT-FOLIO%20PROPIO/src/components/Skills.jsx#12-45)

```jsx
// Skills.jsx — componente con varias props
function SkillPill({ name, level, techKey, barColor, delay = 0 }) {
  //                                                          ^^^^^
  //                                           'delay = 0' es valor por defecto
  return (
    <div className="bento-card p-4 flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span>{name}</span>          {/* e.g. "JavaScript / React" */}
        <span style={{ color: barColor }}>{level}%</span>  {/* e.g. "72%" */}
      </div>
      {/* Barra de progreso con el porcentaje */}
      <div className="h-1.5 bg-slate-800 rounded-full">
        <div style={{ width: `${level}%`, background: barColor }} />
      </div>
    </div>
  )
}

// Uso — pasando todas las props:
<SkillPill
  name="JavaScript / React"
  level={72}
  techKey="react"
  barColor="#38bdf8"
  delay={0.08}
/>
```

### `export` e `import` — Compartir código entre archivos

```jsx
// Para que un componente sea usable fuera de su archivo, se exporta:
export default function Navbar() { ... }   // exportación por defecto (solo una por archivo)
export function GithubIcon() { ... }       // exportación nombrada (puede haber varias)

// Para usarlo en otro archivo, se importa:
import Navbar from './components/Navbar'                    // import por defecto
import { GithubIcon, LinkedinIcon } from './SocialIcons'   // import nombrado
```

### [App.jsx](file:///c:/DAW/PORT-FOLIO%20PROPIO/src/App.jsx) — El componente raíz que ensambla todo

```jsx
// App.jsx — importa todos los componentes y los coloca en orden
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'

function App() {
  return (
    <div className="relative min-h-screen bg-[#020617] text-slate-200">
      {/* Fondo decorativo: gradiente radial */}
      <div
        aria-hidden="true"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(168,85,247,0.12), transparent)',
        }}
      />

      <Navbar />           {/* Barra de navegación fija arriba */}

      <main>
        <Hero />           {/* Sección principal con nombre y CTA */}
        <About />          {/* Trayectoria profesional */}
        <Skills />         {/* Habilidades técnicas */}
        <Projects />       {/* Proyectos realizados */}
        <Contact />        {/* Formulario/links de contacto */}
      </main>
    </div>
  )
}

export default App
```

---

## 7. React Hooks — Estado y efectos

Los **Hooks** son funciones especiales de React que "enganchan" características del framework dentro de tus componentes funcionales.

### `useState` — Guardar datos que cambian

`useState` es como una variable que, cuando cambia, **actualiza automáticamente la pantalla**.

```jsx
// Navbar.jsx — gestión del menú móvil y efecto scroll

import { useState } from 'react'

export default function Navbar() {
  // useState devuelve 2 cosas: [valorActual, funcionParaCambiarlo]
  const [scrolled, setScrolled]   = useState(false)  // ¿ha hecho scroll? (false inicial)
  const [menuOpen, setMenuOpen]   = useState(false)  // ¿menú abierto? (false inicial)

  // Para cambiar el estado, llamamos a la función 'set':
  setScrolled(true)   // la navbar cambiará visualmente inmediatamente
  setMenuOpen(false)  // el menú se cerrará

  // Uso en el JSX:
  return (
    <header className={scrolled ? 'bg-slate-950/80 backdrop-blur-lg' : 'bg-transparent'}>
      {/* El estilo cambia automáticamente cuando 'scrolled' cambia */}
      <button onClick={() => setMenuOpen(v => !v)}>
        {/* 'v => !v' invierte el valor actual: true→false, false→true */}
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  )
}
```

> [!NOTE]
> `v => !v` es una función que recibe el valor actual (`v`) y devuelve su opuesto (`!v`). Así evitamos depender de una copia "vieja" del valor.

### `useEffect` — Ejecutar código ante eventos externos

`useEffect` ejecuta código con **efectos secundarios**: llamadas a API, suscripciones a eventos, timers, etc.

```jsx
// Navbar.jsx — detectar cuando el usuario hace scroll

import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    // 1. Definimos qué hacer en cada evento de scroll
    const onScroll = () => setScrolled(window.scrollY > 50)

    // 2. Nos suscribimos al evento 'scroll' del navegador
    window.addEventListener('scroll', onScroll)

    // 3. Función de "limpieza": se ejecuta cuando el componente
    //    desaparece de la pantalla (para no dejar listeners huérfanos)
    return () => window.removeEventListener('scroll', onScroll)

  }, [])  // ← El array vacío [] significa "ejecuta esto UNA SOLA VEZ al montar"
}
```

**El array de dependencias `[]`:**

```js
useEffect(() => { ... }, [])           // Una sola vez (al montar el componente)
useEffect(() => { ... }, [variable])   // Cada vez que 'variable' cambie
useEffect(() => { ... })               // En cada re-render (¡cuidado! puede ser infinito)
```

### `useRef` — Referencia a un elemento del DOM

`useRef` guarda una referencia a un **elemento HTML real** (o cualquier valor que no deba provocar re-render).

```jsx
// About.jsx, Skills.jsx, Projects.jsx, Contact.jsx
// Patrón 'useScrollReveal': detecta si el elemento es visible en pantalla

import { useRef } from 'react'
import { useInView } from 'framer-motion'

function useScrollReveal() {
  // ref = "puntero" al elemento HTML real
  const ref = useRef(null)

  // useInView (de Framer Motion): devuelve true cuando el elemento
  // entra en el viewport (área visible del navegador)
  const inView = useInView(ref, {
    once: true,        // Solo se activa una vez (no se desactiva al salir)
    margin: '-80px'    // Activa 80px antes de que entre completamente
  })

  return { ref, inView }
}

// Uso en About.jsx:
function StageCard({ title, description }) {
  const { ref, inView } = useScrollReveal()

  return (
    <motion.div
      ref={ref}           // ← Conecta el ref al elemento DOM real
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
    >
      {/* Cuando entra en pantalla, aparece con animación */}
    </motion.div>
  )
}
```

---

## 8. Framer Motion — Animaciones

Framer Motion es la librería de animación usada en todo el portfolio. Convierte elementos HTML/JSX estáticos en elementos **animados**.

### Concepto base: `motion.elemento`

Cualquier elemento HTML puede animarse añadiendo el prefijo `motion.`:

```jsx
import { motion } from 'framer-motion'

// En lugar de <div>, usamos <motion.div>
// En lugar de <header>, usamos <motion.header>
// En lugar de <p>, usamos <motion.p>

// Props de animación básicas:
<motion.div
  initial={{ opacity: 0, y: 30 }}   // Estado INICIAL (antes de animar)
  animate={{ opacity: 1, y: 0 }}    // Estado FINAL (tras animar)
  transition={{ duration: 0.6 }}    // Duración en segundos
>
  Contenido que aparece suavemente
</motion.div>
```

### Animación de entrada de la Navbar

```jsx
// Navbar.jsx — la barra entra desde arriba al cargar la página
<motion.header
  initial={{ y: -80, opacity: 0 }}    // Empieza 80px ARRIBA y transparente
  animate={{ y: 0, opacity: 1 }}      // Termina en su posición normal y visible
  transition={{ duration: 0.6, ease: 'easeOut' }}
>
  {/* contenido de la navbar */}
</motion.header>
```

### Sistema de variantes — Animaciones en cascada ([Hero.jsx](file:///c:/DAW/PORT-FOLIO%20PROPIO/src/components/Hero.jsx))

Las **variantes** permiten coordinar animaciones de múltiples elementos de forma elegante.

```jsx
// Hero.jsx — los hijos aparecen uno tras otro (cascada)

// Variante del CONTENEDOR — controla el timing de sus hijos
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,   // Cada hijo espera 0.12s más que el anterior
      delayChildren: 0.2,      // El primero empieza tras 0.2s
    },
  },
}

// Variante del HIJO — animación individual de cada elemento
const item = {
  hidden: { opacity: 0, y: 30 },   // Invisible y desplazado 30px abajo
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' }
  },
}

// Aplicación en el JSX:
<motion.div variants={container} initial="hidden" animate="show">
  {/* Cada hijo usa la variante 'item' automáticamente */}
  <motion.p variants={item}>Hola, soy</motion.p>
  <motion.h1 variants={item}>Alejandro López Claro</motion.h1>
  <motion.p variants={item}>Desarrollador Full-Stack</motion.p>
  {/* El primero aparece a 0.2s, el segundo a 0.32s, el tercero a 0.44s... */}
</motion.div>
```

### `whileInView` — Animar al hacer scroll

```jsx
// Contact.jsx — el bloque aparece cuando el usuario llega al final de la página
<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}    // Se activa al entrar en la vista
  viewport={{ once: true }}              // Solo una vez
  transition={{ duration: 0.7 }}
>
  {/* Contenido del bloque de contacto */}
</motion.div>
```

### Animación infinita (bounce del scroll indicator)

```jsx
// Hero.jsx — la flecha de scroll rebota infinitamente

<motion.div
  animate={{ y: [0, 5, 0] }}          // Keyframes: posición 0 → +5px → 0
  transition={{
    repeat: Infinity,                  // Se repite para siempre
    duration: 1.5,
    ease: 'easeInOut'
  }}
>
  <ChevronDown className="w-4 h-4" />
</motion.div>
```

### `AnimatePresence` — Animaciones de salida

Normalmente React elimina elementos del DOM instantáneamente. `AnimatePresence` permite que el elemento **salga con animación** antes de desaparecer.

```jsx
// Navbar.jsx — el menú móvil entra y sale con animación
import { AnimatePresence } from 'framer-motion'

<AnimatePresence>
  {menuOpen && (   // Cuando menuOpen es false, AnimatePresence espera la animación 'exit'
    <motion.div
      initial={{ opacity: 0, y: -10 }}   // Entrada
      animate={{ opacity: 1, y: 0 }}     // Visible
      exit={{ opacity: 0, y: -10 }}      // Salida ← sin AnimatePresence esto no funciona
      transition={{ duration: 0.2 }}
    >
      {/* menú móvil */}
    </motion.div>
  )}
</AnimatePresence>
```

---

## 9. Lucide React — Iconos

**Lucide React** es una librería de iconos SVG listos para usar como componentes React. No necesitas descargar imágenes ni escribir SVG manualmente.

```jsx
// Importas exactamente los iconos que necesitas (tree-shaking automático)
import { Menu, X, Code2, ArrowRight, ChevronDown, Mail, MapPin, Heart } from 'lucide-react'

// Los usas como cualquier componente React:
<Menu className="w-5 h-5" />
<X className="w-5 h-5" />
<ArrowRight className="w-4 h-4" />

// En Navbar.jsx — icono del logo:
<Code2 className="w-4 h-4 text-violet-400" />

// En Hero.jsx — flecha animada del scroll indicator:
<ChevronDown className="w-4 h-4" />

// En Contact.jsx — footer con corazón:
<Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
```

### Iconos personalizados con SVG — [SocialIcons.jsx](file:///c:/DAW/PORT-FOLIO%20PROPIO/src/components/SocialIcons.jsx)

Para iconos que no están en Lucide (GitHub, LinkedIn), se crean manualmente como **componentes SVG**:

```jsx
// SocialIcons.jsx
export function GithubIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}       // Acepta clases CSS como prop
      fill="currentColor"         // Hereda el color del elemento padre
      aria-hidden="true"          // Accesibilidad: los lectores de pantalla lo ignoran
    >
      <path d="M12 2C6.477 2 ..." />   {/* Trazado SVG del logo de GitHub */}
    </svg>
  )
}

// Uso con Tailwind (el color se controla con 'text-[color]'):
<GithubIcon className="w-5 h-5 text-slate-400 hover:text-white" />
```

### Iconos de tecnologías vía CDN — [TechIcons.jsx](file:///c:/DAW/PORT-FOLIO%20PROPIO/src/components/TechIcons.jsx)

Para logos de tecnologías (React, Python, MySQL...) se usa **Simple Icons**, una CDN gratuita:

```jsx
// TechIcons.jsx

const ICON_MAP = {
  react:   { slug: 'react',      color: '61DAFB', label: 'React' },
  python:  { slug: 'python',     color: '34d399', label: 'Python' },
  mysql:   { slug: 'mysql',      color: '38bdf8', label: 'MySQL' },
  // ... más tecnologías
}

export function TechIcon({ tech, size = 'w-6 h-6' }) {
  const entry = ICON_MAP[tech]
  if (!entry) return null   // Si la tech no existe, no renderiza nada

  return (
    <img
      src={`https://cdn.simpleicons.org/${entry.slug}/${entry.color}`}
      //    ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
      //    URL dinámica: cambia según el 'slug' y 'color' de cada tech
      alt={entry.label}
      className={`${size} object-contain`}
      loading="lazy"   // El navegador sólo lo carga cuando es visible
    />
  )
}

// Uso en Skills.jsx:
<TechIcon tech="react" size="w-5 h-5" />
<TechIcon tech="python" size="w-5 h-5" />
```

---

## 10. Vite — El servidor de desarrollo

**Vite** es la herramienta que:
1. Arranca un servidor local para ver tu web mientras programas
2. Recarga el navegador automáticamente al guardar cambios (**HMR**: Hot Module Replacement)
3. Optimiza y empaqueta el código para producción

```json
// package.json — los scripts disponibles
{
  "scripts": {
    "dev":     "vite",           // Arranca el servidor de desarrollo en localhost
    "build":   "vite build",     // Genera la versión optimizada para subir a internet
    "preview": "vite preview",   // Vista previa del build antes de subir
    "lint":    "eslint ."        // Analiza el código buscando errores/malas prácticas
  },
  "dependencies": {
    "framer-motion": "^12.38.0",  // Animaciones
    "lucide-react":  "^1.0.1",    // Iconos
    "react":         "^19.2.4",   // Librería principal de React
    "react-dom":     "^19.2.4"    // Permite a React trabajar con el DOM del navegador
  }
}
```

Para arrancar el proyecto:
```bash
npm install    # instala todas las dependencias listadas en package.json
npm run dev    # inicia el servidor en http://localhost:5173
```

---

## 11. Flujo completo: de [main.jsx](file:///c:/DAW/PORT-FOLIO%20PROPIO/src/main.jsx) a la pantalla

Aquí el orden exacto en que el navegador "construye" la página:

```
1. El navegador abre index.html
   └── encuentra <div id="root"></div>  (vacío)
   └── encuentra <script src="/src/main.jsx">

2. Se ejecuta main.jsx:
   ┌─────────────────────────────────────────────┐
   │  import { createRoot } from 'react-dom/client'
   │  import App from './App.jsx'               │
   │                                             │
   │  createRoot(document.getElementById('root'))│
   │    .render(<App />)                         │
   │                                             │
   │  → React "monta" App dentro del <div#root>  │
   └─────────────────────────────────────────────┘

3. App.jsx se ejecuta y devuelve el JSX completo:
   <div>
     <Navbar />   → ejecuta Navbar.jsx
     <main>
       <Hero />   → ejecuta Hero.jsx
       <About />  → ejecuta About.jsx
       <Skills /> → ejecuta Skills.jsx
       <Projects/>→ ejecuta Projects.jsx
       <Contact />→ ejecuta Contact.jsx
     </main>
   </div>

4. Cada componente devuelve su JSX.
   React convierte todo el árbol a HTML real.

5. El HTML resultante se inyecta en <div id="root">.
   ¡La página aparece en pantalla!

6. Los useEffect y Framer Motion se activan:
   - Navbar detecta el scroll
   - Los motion.div empiezan sus animaciones de entrada
   - Los useInView observan qué secciones entran en pantalla
```

---

## Resumen de tecnologías

| Tecnología | ¿Qué es? | ¿Para qué se usa? |
|---|---|---|
| **HTML** | Lenguaje de marcado | Estructura del documento |
| **CSS** | Lenguaje de estilos | Colores, tipografía, layout |
| **JavaScript** | Lenguaje de programación | Lógica e interactividad |
| **JSX** | Extensión de JS | Escribir HTML dentro de JS |
| **React** | Librería JS | Componentes reutilizables |
| **Tailwind CSS** | Framework CSS | Clases utilitarias de estilo |
| **Framer Motion** | Librería JS | Animaciones declarativas |
| **Lucide React** | Librería JS | Iconos SVG como componentes |
| **Vite** | Herramienta de build | Servidor dev + bundler |

---

*Documentación generada a partir del código real del portfolio de **Alejandro López Claro**.*
