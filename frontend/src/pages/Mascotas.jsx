import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { request } from '../api/client'
import MascotaForm from '../components/MascotaForm'

export default function Mascotas() {
  const [mascotas, setMascotas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  // null = formulario cerrado, 'nueva' = alta, objeto = edición
  const [editando, setEditando] = useState(null)
  const [guardando, setGuardando] = useState(false)
  const [errorForm, setErrorForm] = useState('')

  useEffect(() => {
    let activo = true
    request('/mascotas')
      .then((datos) => {
        if (!activo) return
        setMascotas(Array.isArray(datos) ? datos : datos.mascotas ?? [])
      })
      .catch((e) => activo && setError(e.message || 'No se pudieron cargar las mascotas'))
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
        const mascota = creada.mascota ?? creada
        setMascotas((lista) => [...lista, mascota])
      } else {
        const actual = await request(`/mascotas/${editando._id}`, {
          method: 'PUT',
          body: payload,
        })
        const mascota = actual.mascota ?? actual
        setMascotas((lista) => lista.map((m) => (m._id === mascota._id ? mascota : m)))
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
      setMascotas((lista) => lista.filter((x) => x._id !== m._id))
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
        </ul>
      )}
    </section>
  )
}