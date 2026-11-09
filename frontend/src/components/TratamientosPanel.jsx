import { useEffect, useState } from 'react'
import { lista, tratamientosApi } from '../api/endpoints'
import { fechaCorta, paraInput } from '../utils/fechas'

const TIPOS = [
  { valor: 'comida especial', texto: 'Comida especial' },
  { valor: 'medicacion', texto: 'Medicación' },
  { valor: 'otro', texto: 'Otro' },
]

const textoTipo = (valor) => TIPOS.find((t) => t.valor === valor)?.texto ?? valor ?? '—'

function enCurso(t) {
  if (!t.fechaFin) return true
  const fin = new Date(t.fechaFin)
  fin.setHours(23, 59, 59, 999)
  return fin >= new Date()
}

function TratamientoForm({ inicial, onGuardar, onCancelar, guardando, error }) {
  const [datos, setDatos] = useState({
    tipo: inicial?.tipo ?? TIPOS[0].valor,
    descripcion: inicial?.descripcion ?? '',
    fechaInicio: paraInput(inicial?.fechaInicio),
    fechaFin: paraInput(inicial?.fechaFin),
    frecuencia: inicial?.frecuencia ?? '',
  })

  function cambiar(e) {
    setDatos((d) => ({ ...d, [e.target.name]: e.target.value }))
  }

  function enviar(e) {
    e.preventDefault()
    const payload = { ...datos }
    if (!payload.fechaFin) delete payload.fechaFin
    if (!payload.frecuencia) delete payload.frecuencia
    onGuardar(payload)
  }

  return (
    <form className="form ficha__form" onSubmit={enviar}>
      <h3>{inicial ? 'Editar tratamiento' : 'Nuevo tratamiento'}</h3>

      <label className="form__campo">
        Tipo
        <select name="tipo" value={datos.tipo} onChange={cambiar}>
          {TIPOS.map((t) => (
            <option key={t.valor} value={t.valor}>
              {t.texto}
            </option>
          ))}
        </select>
      </label>

      <label className="form__campo">
        Descripción
        <textarea
          name="descripcion"
          rows={3}
          value={datos.descripcion}
          onChange={cambiar}
          placeholder="Ej.: Pienso hipoalergénico"
          required
        />
      </label>

      <label className="form__campo">
        Fecha de inicio
        <input
          type="date"
          name="fechaInicio"
          value={datos.fechaInicio}
          onChange={cambiar}
          required
        />
      </label>

      <label className="form__campo">
        Fecha de fin (opcional)
        <input
          type="date"
          name="fechaFin"
          value={datos.fechaFin}
          onChange={cambiar}
          min={datos.fechaInicio || undefined}
        />
      </label>

      <label className="form__campo">
        Frecuencia (opcional)
        <input
          name="frecuencia"
          value={datos.frecuencia}
          onChange={cambiar}
          placeholder="Ej.: cada 12 horas"
        />
      </label>

      {error && <p role="alert" className="form__error">{error}</p>}

      <div className="ficha__form-acciones">
        <button type="submit" className="btn" disabled={guardando}>
          {guardando ? 'Guardando…' : 'Guardar'}
        </button>
        <button type="button" className="btn btn--secundario" onClick={onCancelar}>
          Cancelar
        </button>
      </div>
    </form>
  )
}

export default function TratamientosPanel({ mascotaId }) {
  const [items, setItems] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [form, setForm] = useState(null) // null | 'nuevo' | tratamiento
  const [guardando, setGuardando] = useState(false)
  const [errorForm, setErrorForm] = useState('')

  useEffect(() => {
    let activo = true
    tratamientosApi
      .listar(mascotaId)
      .then((d) => activo && setItems(lista(d, 'tratamientos')))
      .catch((e) => activo && setError(e.message || 'No se pudieron cargar los tratamientos'))
      .finally(() => activo && setCargando(false))
    return () => {
      activo = false
    }
  }, [mascotaId])

  async function guardar(payload) {
    setGuardando(true)
    setErrorForm('')
    try {
      if (form === 'nuevo') {
        const r = await tratamientosApi.crear({ ...payload, mascota: mascotaId })
        setItems((l) => [...l, r.tratamiento ?? r])
      } else {
        const r = await tratamientosApi.actualizar(form._id, payload)
        const nuevo = r.tratamiento ?? r
        setItems((l) => l.map((t) => (t._id === nuevo._id ? nuevo : t)))
      }
      setForm(null)
    } catch (e) {
      setErrorForm(e.message || 'No se pudo guardar')
    } finally {
      setGuardando(false)
    }
  }

  async function borrar(t) {
    if (!window.confirm('¿Eliminar este tratamiento?')) return
    try {
      await tratamientosApi.borrar(t._id)
      setItems((l) => l.filter((x) => x._id !== t._id))
    } catch (e) {
      setError(e.message || 'No se pudo eliminar')
    }
  }

  function abrir(valor) {
    setErrorForm('')
    setForm(valor)
  }

  if (cargando) return <p role="status">Cargando tratamientos…</p>

  return (
    <div role="tabpanel" id="panel-tratamientos" aria-labelledby="tab-tratamientos">
      {error && <p role="alert" className="form__error">{error}</p>}

      {!form && (
        <div className="ficha__barra">
          <button type="button" className="btn" onClick={() => abrir('nuevo')}>
            + Añadir tratamiento
          </button>
        </div>
      )}

      {form && (
        <TratamientoForm
          key={form === 'nuevo' ? 'nuevo' : form._id}
          inicial={form === 'nuevo' ? null : form}
          onGuardar={guardar}
          onCancelar={() => setForm(null)}
          guardando={guardando}
          error={errorForm}
        />
      )}

      {items.length === 0 ? (
        <p>Esta mascota todavía no tiene tratamientos registrados.</p>
      ) : (
        <table className="tabla">
          <thead>
            <tr>
              <th scope="col">Descripción</th>
              <th scope="col">Tipo</th>
              <th scope="col">Periodo</th>
              <th scope="col">Estado</th>
              <th scope="col">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {items.map((t) => (
              <tr key={t._id}>
                <th scope="row" data-label="Descripción">
                  {t.descripcion}
                  {t.frecuencia && <small className="tabla__sub">{t.frecuencia}</small>}
                </th>
                <td data-label="Tipo">{textoTipo(t.tipo)}</td>
                <td data-label="Periodo">
                  {fechaCorta(t.fechaInicio)} → {t.fechaFin ? fechaCorta(t.fechaFin) : 'sin fin'}
                </td>
                <td data-label="Estado">
                  <span className={`insignia ${enCurso(t) ? 'insignia--activa' : ''}`}>
                    {enCurso(t) ? 'En curso' : 'Finalizado'}
                  </span>
                </td>
                <td className="tabla__acciones">
                  <button
                    type="button"
                    className="enlace"
                    onClick={() => abrir(t)}
                    aria-label={`Editar tratamiento ${t.descripcion}`}
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    className="enlace enlace--peligro"
                    onClick={() => borrar(t)}
                    aria-label={`Eliminar tratamiento ${t.descripcion}`}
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
  )
}