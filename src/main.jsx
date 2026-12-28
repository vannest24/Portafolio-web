import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { IconContext } from 'react-icons'
import {
  LuBadgeCheck, LuCheck, LuCircleCheck, LuCodeXml, LuCopy, LuFileText,
  LuGraduationCap, LuMail, LuMenu, LuSend, LuSettings, LuX,
} from 'react-icons/lu'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import '@fontsource-variable/archivo'
import '@fontsource-variable/commissioner'
import '@fontsource-variable/spline-sans-mono'
import '../Style.css'
import { habilidades, proyectos, formacion, cursos } from './datos'
import { enlaces } from './enlaces'
import { perfil } from './imagenes'
import Proyectos from './Proyectos'
import Tecnologias from './Tecnologias'

const correo = 'mailto:' + enlaces.correo

function Navegacion() {
  const [abierto, mostrar] = useState(false)
  return (
    <header className="barra" onKeyDown={e => { if (e.key === 'Escape') mostrar(false) }}>
      <div className="contenedor navegacion" onClick={e => { if (e.target.closest('a')) mostrar(false) }}>
        <a href="#inicio" className="marca"><span>VS</span> Vanessa Soto</a>
        <nav aria-label="Navegación principal" id="menu" className={abierto ? 'visible' : ''}>
          <a href="#sobre-mi">Sobre mí</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#formacion">Formación académica</a>
        </nav>
        <a className="boton primario" href="#contacto"><LuMail /> Contactar</a>
        <button className="menu" aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={abierto} aria-controls="menu" onClick={() => mostrar(!abierto)}>
          {abierto ? <LuX /> : <LuMenu />}
        </button>
      </div>
    </header>
  )
}

function Portada() {
  return (
    <section id="inicio" className="contenedor seccion portada">
      <div className="presentacion">
        <span className="estado"><LuCircleCheck />Disponible para trabajar</span>
        <div>
          <h1>Vanessa Soto Hernández</h1>
          <p className="profesion">Ingeniera en Sistemas Computacionales</p>
          <p className="intro">Desarrolladora Full Stack Jr. con experiencia en aplicaciones web y móviles, digitalización industrial y automatización de procesos.</p>
        </div>
        <div className="acciones">
          <a className="boton primario" href={correo}><LuMail /> Email</a>
          <a className="boton" href={enlaces.github}><FaGithub /> GitHub</a>
          <a className="boton" href={enlaces.linkedin}><FaLinkedin /> LinkedIn</a>
        </div>
      </div>
      <div className="tarjeta perfil">
        <img src={perfil} alt="Perfil de Vanessa Soto Hernández" fetchPriority="high" />
        <dl>
          <div><dt>Proyectos</dt><dd>{proyectos.length}</dd></div>
          <div><dt>Habilidades</dt><dd>{habilidades.length}</dd></div>
          <div><dt>Cursos</dt><dd>{cursos.length}</dd></div>
        </dl>
      </div>
    </section>
  )
}

function SobreMi() {
  return (
    <section id="sobre-mi" className="oscuro">
      <div className="contenedor seccion sobre">
        <div className="bio">
          <span className="etiqueta">Perfil técnico</span>
          <h2>Sobre mí</h2>
          <p>Soy desarrolladora Full Stack Jr. con formación en Ingeniería en Sistemas Computacionales. En la industria automotriz he liderado equipos de producción y trabajado en la digitalización y automatización de procesos.</p>
          <p>En proyectos propios y colaborativos he desarrollado aplicaciones web, aplicaciones móviles y motores lógicos con .NET, React, React Native, Vue.js, Symfony y C#.</p>
          <p>También brindo soporte técnico independiente a equipos de cómputo. Esta experiencia me ayuda a resolver problemas tanto de hardware como de software.</p>
        </div>
        <div className="especialidades">
          <article className="tarjeta">
            <h3><LuCodeXml />Desarrollo full stack</h3>
            <p>Desarrollo de aplicaciones con bases de datos relacionales en PostgreSQL, Supabase y MySQL, y entornos en Docker.</p>
          </article>
          <article className="tarjeta">
            <h3><LuSettings />Automatización</h3>
            <p>Automatización industrial con Visual Basic y Microsoft Power Platform, incluidas Power Automate, Power Apps y Power BI.</p>
          </article>
          <div className="tarjeta habilidades">
            <h3>Habilidades técnicas</h3>
            <Tecnologias lista={habilidades} />
          </div>
        </div>
      </div>
    </section>
  )
}

function Formacion() {
  return (
    <section className="oscuro" id="formacion">
      <div className="contenedor seccion">
        <span className="etiqueta">Trayectoria y credenciales</span>
        <h2>Formación académica</h2>
        <div className="estudios">
          <ol className="linea">
            {formacion.map(({ periodo, titulo, escuela }) => (
              <li key={periodo}>
                <span className="hito"><LuGraduationCap /></span>
                <span className="fecha">{periodo}</span>
                <h3>{titulo}</h3>
                <p>{escuela}</p>
              </li>
            ))}
          </ol>
          <div className="tarjeta cursos">
            <h3>Cursos</h3>
            <ul>
              {cursos.map(curso => <li key={curso}><LuBadgeCheck />{curso}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function Contacto() {
  const [mensaje, cambiar] = useState('')
  async function copiar() {
    try {
      await navigator.clipboard.writeText(enlaces.correo)
      cambiar('Copiado')
      setTimeout(() => cambiar(''), 2500)
    } catch {
      cambiar('Selecciona el correo para copiarlo')
    }
  }
  return (
    <section id="contacto" className="contenedor seccion contacto">
      <span className="etiqueta">Contacto directo</span>
      <h2>¿Tienes un proyecto en mente?</h2>
      <p>Estoy disponible para trabajar en nuevos proyectos y sumarme a tu equipo.</p>
      <div className="acciones">
        <a className="boton primario" href={correo}><LuSend />Enviar correo</a>
        <button className="boton" onClick={copiar} aria-live="polite">
          {mensaje === 'Copiado' ? <LuCheck /> : <LuCopy />}{mensaje || 'Copiar correo'}
        </button>
      </div>
      <a href={correo}>{enlaces.correo}</a>
    </section>
  )
}

function App() {
  return (
    <IconContext.Provider value={{ attr: { 'aria-hidden': true } }}>
      <Navegacion />
      <main>
        <Portada />
        <SobreMi />
        <Proyectos />
        <Formacion />
        <Contacto />
      </main>
      <footer className="pie">
        <div className="contenedor">
          <span>© {new Date().getFullYear()} Vanessa Soto Hernández</span>
          <a href={enlaces.github}><FaGithub />GitHub</a>
          <a href={enlaces.linkedin}><FaLinkedin />LinkedIn</a>
          <a href={enlaces.cv}><LuFileText />Descargar CV</a>
        </div>
      </footer>
    </IconContext.Provider>
  )
}

createRoot(document.getElementById('root')).render(<App />)
