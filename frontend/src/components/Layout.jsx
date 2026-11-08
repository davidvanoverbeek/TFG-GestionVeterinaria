import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const TITULOS = {
  '/mascotas': 'Mis mascotas',
  '/calendario': 'Calendario',
}

export default function Layout() {
  const { usuario, logout } = useAuth()
  const { pathname } = useLocation()
  const titulo = TITULOS[pathname] ?? 'Gestión de Mascotas'

  return (
    <div className="app">
      <a className="saltar" href="#contenido">
        Saltar al contenido
      </a>

      <header className="cabecera">
        <div className="cabecera__interior">
          <Link to="/" className="cabecera__marca">
            Gestión de Mascotas
          </Link>
          <p className="cabecera__titulo" aria-hidden="true">
            {titulo}
          </p>

          {usuario && (
            <nav className="cabecera__nav" aria-label="Principal">
              <NavLink to="/mascotas" className="cabecera__enlace">
                Mis mascotas
              </NavLink>
              <NavLink to="/calendario" className="cabecera__enlace">
                Calendario
              </NavLink>
              <button type="button" className="cabecera__enlace" onClick={logout}>
                Cerrar sesión
              </button>
            </nav>
          )}
        </div>
      </header>

      <main id="contenido" className="contenido">
        <Outlet />
      </main>

      {usuario && (
        <nav className="tabbar" aria-label="Principal móvil">
          <NavLink to="/mascotas" className="tabbar__item">
            <span className="tabbar__punto" aria-hidden="true" />
            Mascotas
          </NavLink>
          <NavLink to="/calendario" className="tabbar__item">
            <span className="tabbar__punto" aria-hidden="true" />
            Calendario
          </NavLink>
          <button type="button" className="tabbar__item" onClick={logout}>
            <span className="tabbar__punto" aria-hidden="true" />
            Salir
          </button>
        </nav>
      )}
    </div>
  )
}