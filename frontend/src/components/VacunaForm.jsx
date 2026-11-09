import { useState } from 'react'
import { paraInput } from '../utils/fechas'

export default function VacunaForm({ inicial, onGuardar, onCancelar, guardando, error }) {
  const [datos, setDatos] = useState({
    nombre: inicial?.nombre ?? '',
    fechaAplicacion: paraInput(inicial?.fechaAplicacion),
    proximaDosis: paraInput(inicial?.proximaDosis),
  })

  function cambiar(e) {
    setDatos((d) => ({ ...d, [e.target.name]: e.target.value }))
  }

  function enviar(e) {
    e.preventDefault()
    const payload = { ...datos }
    if (!payload.proximaDosis) delete payload.proximaDosis
    onGuardar(payload)
  }

  return (
    <form className="form ficha__form" onSubmit={enviar}>
      <h3>{inicial ? 'Editar vacuna' : 'Nueva vacuna'}</h3>

      <label className="form__campo">
        Vacuna
        <input name="nombre" value={datos.nombre} onChange={cambiar} required />
      </label>

      <label className="form__campo">
        Fecha de aplicación
        <input
          type="date"
          name="fechaAplicacion"
          value={datos.fechaAplicacion}
          onChange={cambiar}
          required
        />
      </label>

      <label className="form__campo">
        Próxima dosis (opcional)
        <input
          type="date"
          name="proximaDosis"
          value={datos.proximaDosis}
          onChange={cambiar}
          min={datos.fechaAplicacion || undefined}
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