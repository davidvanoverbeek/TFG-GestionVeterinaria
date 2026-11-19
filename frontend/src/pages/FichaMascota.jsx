import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { lista, mascotasApi, vacunasApi } from '../api/endpoints'
import { fechaCorta } from '../utils/fechas'
import MascotaForm from '../components/MascotaForm'
import VacunaForm from '../components/VacunaForm'
import TratamientosPanel from '../components/TratamientosPanel'

export default function FichaMascota() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [mascota, setMascota] = useState(null)
  const [vacunas, setVacunas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  const [pestana, setPestana] = useState('vacunas')
  const [editandoMascota, setEditandoMascota] = useState(false)
  const [formVacuna, setFormVacuna] = useState(null) // null | 'nueva' | vacuna
  const [guardando, setGuardando] = useState(false)
  const [errorForm, setErrorForm] = useState('')

<<<<<<< HEAD
    
=======
>>>>>>> bf4d116 (feat: calendario)
  useEffect(() => {
    let activo = true

    mascotasApi
      .obtener(id)
      .then((m) => activo && setMascota(m.mascota ?? m))
      .catch((e) => activo && setError(e.message || 'No se pudo cargar la mascota'))
      .finally(() => activo && setCargando(false))

    vacunasApi
      .listar(id)
      .then((v) => activo && setVacunas(lista(v, 'vacunas')))
      .catch((e) =>
        activo && setError(`No se pudieron cargar las vacunas: ${e.message || 'error'}`)
      )

    return () => {
      activo = false
    }
  }, [id])

  async function guardarMascota(payload) {
    setGuardando(true)
    setErrorForm('')
    try {
      const r = await mascotasApi.actualizar(id, payload)
      setMascota(r.mascota ?? r)
      setEditandoMascota(false)
    } catch (e) {
      setErrorForm(e.message || 'No se pudo guardar')
    } finally {
      setGuardando(false)
    }
  }

  async function borrarMascota() {
    const ok = window.confirm(
      `¿Eliminar a ${mascota.nombre}? Se borrarán también sus vacunas, tratamientos y eventos.`
    )
    if (!ok) return
    try {
      await mascotasApi.borrar(id)
      navigate('/mascotas', { replace: true })
    } catch (e) {
      setError(e.message || 'No se pudo eliminar')
    }
  }

  async function guardarVacuna(payload) {
    setGuardando(true)
    setErrorForm('')
    try {
      if (formVacuna === 'nueva') {
        const r = await vacunasApi.crear({ ...payload, mascota: id })
        setVacunas((l) => [...l, r.vacuna ?? r])
      } else {
        const r = await vacunasApi.actualizar(formVacuna._id, payload)
        const nueva = r.vacuna ?? r
        setVacunas((l) => l.map((v) => (v._id === nueva._id ? nueva : v)))
      }
      setFormVacuna(null)
    } catch (e) {
      setErrorForm(e.message || 'No se pudo guardar')
    } finally {
      setGuardando(false)
    }
  }

  async function borrarVacuna(v) {
    if (!window.confirm(`¿Eliminar la vacuna "${v.nombre}"?`)) return
    try {
      await vacunasApi.borrar(v._id)
      setVacunas((l) => l.filter((x) => x._id !== v._id))
    } catch (e) {
      setError(e.message || 'No se pudo eliminar')
    }
  }

  if (cargando) return <p role="status">Cargando ficha…</p>
  if (!mascota) {
    return (
      <>
        <p role="alert" className="form__error">{error || 'Mascota no encontrada'}</p>
        <Link to="/mascotas">Volver a mis mascotas</Link>
      </>
    )
  }

  return (
    <section className="ficha">
      <nav aria-label="Migas de pan" className="ficha__migas">
        <Link to="/mascotas">Mis mascotas</Link> <span aria-hidden="true">›</span>{' '}
        <span aria-current="page">{mascota.nombre}</span>
      </nav>

      {error && <p role="alert" className="form__error">{error}</p>}

      <div className="ficha__rejilla">
        {/* ---------- Datos de la mascota ---------- */}
        <aside className="ficha__datos">
          {editandoMascota ? (
            <MascotaForm
              inicial={mascota}
              onGuardar={guardarMascota}
              onCancelar={() => setEditandoMascota(false)}
              guardando={guardando}
              error={errorForm}
            />
          ) : (
            <>
              <div className="ficha__avatar" aria-hidden="true">
                {mascota.nombre?.charAt(0).toUpperCase()}
              </div>
              <h1 className="ficha__nombre">{mascota.nombre}</h1>

              <dl className="ficha__lista">
                <dt>Especie</dt>
                <dd>{mascota.especie || '—'}</dd>
                <dt>Raza</dt>
                <dd>{mascota.raza || '—'}</dd>
                <dt>Nacimiento</dt>
                <dd>{fechaCorta(mascota.fechaNacimiento)}</dd>
                {mascota.peso != null && (
                  <>
                    <dt>Peso</dt>
                    <dd>{mascota.peso} kg</dd>
                  </>
                )}
              </dl>

              <div className="ficha__acciones">
                <button
                  type="button"
                  className="btn btn--secundario btn--bloque"
                  onClick={() => {
                    setErrorForm('')
                    setEditandoMascota(true)
                  }}
                >
                  Editar mascota
                </button>
                <button
                  type="button"
                  className="btn btn--peligro btn--bloque"
                  onClick={borrarMascota}
                >
                  Eliminar mascota
                </button>
              </div>
            </>
          )}
        </aside>

        {/* ---------- Pestañas ---------- */}
        <div className="ficha__panel">
          <div className="pestanas" role="tablist" aria-label="Información de la mascota">
            {[
              ['vacunas', 'Vacunas'],
              ['tratamientos', 'Tratamientos'],
            ].map(([clave, texto]) => (
              <button
                key={clave}
                type="button"
                role="tab"
                id={`tab-${clave}`}
                aria-selected={pestana === clave}
                aria-controls={`panel-${clave}`}
                className="pestanas__tab"
                onClick={() => setPestana(clave)}
              >
                {texto}
              </button>
            ))}
          </div>

          {pestana === 'vacunas' && (
            <div role="tabpanel" id="panel-vacunas" aria-labelledby="tab-vacunas">
              {!formVacuna && (
                <div className="ficha__barra">
                  <button
                    type="button"
                    className="btn"
                    onClick={() => {
                      setErrorForm('')
                      setFormVacuna('nueva')
                    }}
                  >
                    + Añadir vacuna
                  </button>
                </div>
              )}

              {formVacuna && (
                <VacunaForm
                  key={formVacuna === 'nueva' ? 'nueva' : formVacuna._id}
                  inicial={formVacuna === 'nueva' ? null : formVacuna}
                  onGuardar={guardarVacuna}
                  onCancelar={() => setFormVacuna(null)}
                  guardando={guardando}
                  error={errorForm}
                />
              )}

              {vacunas.length === 0 ? (
                <p>Esta mascota todavía no tiene vacunas registradas.</p>
              ) : (
                <table className="tabla">
                  <thead>
                    <tr>
                      <th scope="col">Vacuna</th>
                      <th scope="col">Aplicada</th>
                      <th scope="col">Próxima dosis</th>
                      <th scope="col">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {vacunas.map((v) => (
                      <tr key={v._id}>
                        <th scope="row" data-label="Vacuna">{v.nombre}</th>
                        <td data-label="Aplicada">{fechaCorta(v.fechaAplicacion)}</td>
                        <td data-label="Próxima">{fechaCorta(v.proximaDosis)}</td>
                        <td className="tabla__acciones">
                          <button
                            type="button"
                            className="enlace"
                            onClick={() => {
                              setErrorForm('')
                              setFormVacuna(v)
                            }}
                            aria-label={`Editar vacuna ${v.nombre}`}
                          >
                            Editar
                          </button>
                          <button
                            type="button"
                            className="enlace enlace--peligro"
                            onClick={() => borrarVacuna(v)}
                            aria-label={`Eliminar vacuna ${v.nombre}`}
                          >
                            Eliminar
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}

          {pestana === 'tratamientos' && <TratamientosPanel mascotaId={id} />}
        </div>
      </div>
    </section>
  )
}