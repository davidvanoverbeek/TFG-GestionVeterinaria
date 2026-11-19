import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { request } from '../api/client'
<<<<<<< HEAD
=======
import { eventosApi, lista } from '../api/endpoints'
import { fechaCorta } from '../utils/fechas'
>>>>>>> bf4d116 (feat: calendario)
import MascotaForm from '../components/MascotaForm'

export default function Mascotas() {
  const [mascotas, setMascotas] = useState([])
  const [proximos, setProximos] = useState({}) // { [mascotaId]: evento }
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  // null = formulario cerrado, 'nueva' = alta, objeto = edición
  const [editando, setEditando] = useState(null)
  const [guardando, setGuardando] = useState(false)
  const [errorForm, setErrorForm] = useState('')

  useEffect(() => {
    let activo = true

    Promise.all([request('/mascotas'), eventosApi.proximos().catch(() => [])])
      .then(([m, e]) => {
        if (!activo) return
        setMascotas(lista(m, 'mascotas'))

        // El backend los devuelve ordenados por fecha: el primero de cada mascota es el próximo
        const mapa = {}
        for (const ev of lista(e, 'eventos')) {
          if (!mapa[ev.mascota]) mapa[ev.mascota] = ev
        }
        setProximos(mapa)
      })
      .catch((err) => activo && setError(err.message || 'No se pudieron cargar las mascotas'))
      .finally(() => activo && setCargando(false))

    return () => {
      activo = false
    }
  }, [])

  function abrir(valor) {
    setErrorForm('')
    setEditando(valor)
  }

  async function guardar(payload) {
    setGuardando(true)
    setErrorForm('')
    try {
      if (editando === 'nueva') {
        const creada = await request('/mascotas', { method: 'POST', body: payload })
<<<<<<< HEAD
        const mascota = creada.mascota ?? creada
        setMascotas((lista) => [...lista, mascota])
=======
        setMascotas((l) => [...l, creada.mascota ?? creada])
>>>>>>> bf4d116 (feat: calendario)
      } else {
        const actual = await request(`/mascotas/${editando._id}`, {
          method: 'PUT',
          body: payload,
        })
        const mascota = actual.mascota ?? actual
<<<<<<< HEAD
        setMascotas((lista) => lista.map((m) => (m._id === mascota._id ? mascota : m)))
=======
        setMascotas((l) => l.map((m) => (m._id === mascota._id ? mascota : m)))
>>>>>>> bf4d116 (feat: calendario)
      }
      setEditando(null)
    } catch (e) {
      setErrorForm(e.message || 'No se pudo guardar')
    } finally {
      setGuardando(false)
    }
  }

  async function borrar(m) {
    const ok = window.confirm(
      `¿Eliminar a ${m.nombre}? Se borrarán también sus vacunas, tratamientos y eventos.`
    )
    if (!ok) return
    try {
      await request(`/mascotas/${m._id}`, { method: 'DELETE' })
<<<<<<< HEAD
      setMascotas((lista) => lista.filter((x) => x._id !== m._id))
=======
      setMascotas((l) => l.filter((x) => x._id !== m._id))
>>>>>>> bf4d116 (feat: calendario)
    } catch (e) {
      setError(e.message || 'No se pudo eliminar')
    }
  }

  if (cargando) return <p role="status">Cargando mascotas…</p>

  return (
    <section className="mascotas">
      <div className="mascotas__cabecera">
        <h1>Mis mascotas</h1>
        {!editando && (
          <button type="button" className="btn" onClick={() => abrir('nueva')}>
            + Nueva mascota
          </button>
        )}
      </div>

      {error && <p role="alert" className="form__error">{error}</p>}

      {editando && (
        <MascotaForm
          key={editando === 'nueva' ? 'nueva' : editando._id}
          inicial={editando === 'nueva' ? null : editando}
          onGuardar={guardar}
          onCancelar={() => setEditando(null)}
          guardando={guardando}
          error={errorForm}
        />
      )}

      {mascotas.length === 0 ? (
        <p>Todavía no tienes mascotas registradas.</p>
      ) : (
        <ul className="mascotas__lista">
<<<<<<< HEAD
          {mascotas.map((m) => (
            <li key={m._id} className="tarjeta">
              <div className="tarjeta__cabecera">
                <div className="tarjeta__avatar" aria-hidden="true">
                  {m.nombre?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h2 className="tarjeta__titulo">{m.nombre}</h2>
                  <p className="tarjeta__dato">
                    {[m.especie, m.raza].filter(Boolean).join(' · ')}
                  </p>
                </div>
              </div>

              <div className="tarjeta__acciones">
                <Link to={`/mascotas/${m._id}`} className="btn btn--sm">
                  Ver ficha
                </Link>
                <button
                  type="button"
                  className="btn btn--sm btn--secundario"
                  onClick={() => abrir(m)}
                  aria-label={`Editar ${m.nombre}`}
                >
                  Editar
                </button>
                <button
                  type="button"
                  className="btn btn--sm btn--peligro"
                  onClick={() => borrar(m)}
                  aria-label={`Eliminar ${m.nombre}`}
                >
                  Eliminar
                </button>
              </div>
            </li>
          ))}
=======
          {mascotas.map((m) => {
            const proximo = proximos[m._id]
            return (
              <li key={m._id} className="tarjeta">
                <div className="tarjeta__cabecera">
                  <div className="tarjeta__avatar" aria-hidden="true">
                    {m.nombre?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h2 className="tarjeta__titulo">{m.nombre}</h2>
                    <p className="tarjeta__dato">
                      {[m.especie, m.raza].filter(Boolean).join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="tarjeta__evento">
                  <p className="tarjeta__evento-etiqueta">Próximo evento</p>
                  {proximo ? (
                    <>
                      <p className="tarjeta__evento-titulo">{proximo.titulo}</p>
                      <p className="tarjeta__evento-fecha">{fechaCorta(proximo.fecha)}</p>
                    </>
                  ) : (
                    <p className="tarjeta__dato">Sin eventos pendientes</p>
                  )}
                </div>

                <div className="tarjeta__acciones">
                  <Link to={`/mascotas/${m._id}`} className="btn btn--sm">
                    Ver ficha
                  </Link>
                  <button
                    type="button"
                    className="btn btn--sm btn--secundario"
                    onClick={() => abrir(m)}
                    aria-label={`Editar ${m.nombre}`}
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    className="btn btn--sm btn--peligro"
                    onClick={() => borrar(m)}
                    aria-label={`Eliminar ${m.nombre}`}
                  >
                    Eliminar
                  </button>
                </div>
              </li>
            )
          })}
>>>>>>> bf4d116 (feat: calendario)
        </ul>
      )}
    </section>
  )
}