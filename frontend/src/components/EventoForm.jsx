import { useState } from 'react'
import { TIPOS_EVENTO, claveEvento } from '../utils/calendario'

export default function EventoForm({
  inicial,
  mascotas,
  onGuardar,
  onEliminar,
  onCancelar,
  guardando,
  error,
}) {
  const [datos, setDatos] = useState({
    titulo: inicial?.titulo ?? '',
    tipo: inicial?.tipo ?? 'revision',
    fecha: inicial?.fecha ? claveEvento(inicial.fecha) : '',
    descripcion: inicial?.descripcion ?? '',
    completado: inicial?.completado ?? false,
    mascota: inicial?.mascota ?? mascotas[0]?._id ?? '',
  })

  function cambiar(e) {
    const { name, value, type, checked } = e.target
    setDatos((d) => ({ ...d, [name]: type === 'checkbox' ? checked : value }))
  }

  function enviar(e) {
    e.preventDefault()
    const payload = { ...datos }
    if (!payload.descripcion) delete payload.descripcion
    onGuardar(payload)
  }

  return (
    <form className="form ficha__form" onSubmit={enviar}>
      <h2 className="form__titulo">{inicial ? 'Editar evento' : 'Nuevo evento'}</h2>

      <label className="form__campo">
        Título
        <input name="titulo" value={datos.titulo} onChange={cambiar} required />
      </label>

      <label className="form__campo">
        Tipo
        <select name="tipo" value={datos.tipo} onChange={cambiar}>
          {TIPOS_EVENTO.map((t) => (
            <option key={t.valor} value={t.valor}>
              {t.texto}
            </option>
          ))}
        </select>
      </label>

      <label className="form__campo">
        Mascota
        <select
          name="mascota"
          value={datos.mascota}
          onChange={cambiar}
          disabled={Boolean(inicial)}
          required
        >
          {mascotas.map((m) => (
            <option key={m._id} value={m._id}>
              {m.nombre}
            </option>
          ))}
        </select>
      </label>

      <label className="form__campo">
        Fecha
        <input type="date" name="fecha" value={datos.fecha} onChange={cambiar} required />
      </label>

      <label className="form__campo">
        Descripción (opcional)
        <textarea name="descripcion" rows={3} value={datos.descripcion} onChange={cambiar} />
      </label>

      {inicial && (
        <label className="form__check">
          <input
            type="checkbox"
            name="completado"
            checked={datos.completado}
            onChange={cambiar}
          />
          Marcar como completado
        </label>
      )}

      {error && <p role="alert" className="form__error">{error}</p>}

      <div className="ficha__form-acciones">
        <button type="submit" className="btn" disabled={guardando}>
          {guardando ? 'Guardando…' : 'Guardar'}
        </button>
        <button type="button" className="btn btn--secundario" onClick={onCancelar}>
          Cancelar
        </button>
        {inicial && (
          <button type="button" className="btn btn--peligro" onClick={onEliminar}>
            Eliminar
          </button>
        )}
      </div>
    </form>
  )
}