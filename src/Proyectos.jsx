import { useState, useRef } from 'react'
import {
  LuArrowUpRight, LuChevronDown, LuChevronLeft, LuChevronRight,
  LuGamepad2, LuLayoutGrid, LuMonitor, LuSmartphone,
} from 'react-icons/lu'
import { SiGithub } from 'react-icons/si'
import { proyectos } from './datos'
import { galeria } from './imagenes'
import { enlaces } from './enlaces'
import Tecnologias from './Tecnologias'

const filtros = { Todos: LuLayoutGrid, Simulación: LuGamepad2, Web: LuMonitor, Móvil: LuSmartphone }

function Carrusel({ proyecto }) {
  const imagenes = galeria(proyecto.id)
  const [indice, cambiar] = useState(0)
  const inicio = useRef(null)
  const total = imagenes.length
  const actual = indice % total

  function avanzar(paso) {
    cambiar(anterior => (anterior + paso + total) % total)
  }

  function deslizar(evento) {
    if (!inicio.current) return
    const dx = evento.changedTouches[0].clientX - inicio.current.clientX
    const dy = evento.changedTouches[0].clientY - inicio.current.clientY
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) avanzar(dx > 0 ? -1 : 1)
    inicio.current = null
  }

  return (
    <div className="carrusel" role="group" aria-roledescription="carrusel"
      aria-label={proyecto.nombre}
      onTouchStart={e => { inicio.current = e.touches[0] }}
      onTouchEnd={deslizar}
      onKeyDown={e => {
        if (e.key === 'ArrowLeft') avanzar(-1)
        if (e.key === 'ArrowRight') avanzar(1)
      }}>
      <img key={imagenes[actual]} src={imagenes[actual]} loading="lazy"
        alt={`${proyecto.nombre}, imagen ${actual + 1} de ${total}`} />
      {total > 1 && <>
        <button className="anterior" aria-label="Imagen anterior" onClick={() => avanzar(-1)}><LuChevronLeft /></button>
        <button className="siguiente" aria-label="Imagen siguiente" onClick={() => avanzar(1)}><LuChevronRight /></button>
        <span className="contador" aria-live="polite" aria-atomic="true">{actual + 1} / {total}</span>
      </>}
    </div>
  )
}

function Proyecto({ proyecto }) {
  const [abierto, mostrar] = useState(false)
  const { id, titulo, categoria, fecha, tecnologias, resumen, detalles } = proyecto
  return (
    <article className="tarjeta proyecto">
      <Carrusel proyecto={proyecto} />
      <div className="ficha">
        <div className="meta"><span>{categoria}</span>{fecha}</div>
        <h3>{titulo}</h3>
        <p>{resumen}</p>
        <div id={id} hidden={!abierto}>
          {detalles.map(texto => <p key={texto}>{texto}</p>)}
        </div>
        <Tecnologias lista={tecnologias} />
        <footer>
          <a href={enlaces.repositorios[id]} target="_blank" rel="noreferrer">
            <SiGithub /> Code <LuArrowUpRight />
          </a>
          <button aria-expanded={abierto} aria-controls={id} onClick={() => mostrar(!abierto)}>
            <LuChevronDown />{abierto ? 'Ver menos' : 'Ver detalles'}
          </button>
        </footer>
      </div>
    </article>
  )
}

export default function Proyectos() {
  const [filtro, filtrar] = useState('Todos')
  const visibles = proyectos.filter(p => filtro === 'Todos' || p.categoria === filtro)
  return (
    <section id="proyectos" className="contenedor seccion">
      <div className="encabezado">
        <div>
          <span className="etiqueta">Trabajo seleccionado</span>
          <h2>Proyectos</h2>
        </div>
        <div className="filtros" role="group" aria-label="Filtrar proyectos">
          {Object.entries(filtros).map(([nombre, Icono]) => (
            <button key={nombre} aria-pressed={nombre === filtro} onClick={() => filtrar(nombre)}>
              <Icono />{nombre}
            </button>
          ))}
        </div>
      </div>
      <div className="proyectos">
        {visibles.map(p => <Proyecto key={p.id} proyecto={p} />)}
      </div>
    </section>
  )
}
