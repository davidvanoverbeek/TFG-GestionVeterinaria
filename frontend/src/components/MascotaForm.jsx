import { useState } from 'react'

const VACIO = { nombre: '', especie: '', raza: '', fechaNacimiento: '' }

function aFormulario(m) {
  if (!m) return VACIO
  return {
    nombre: m.nombre ?? '',
    especie: m.especie ?? '',
    raza: m.raza ?? '',
    fechaNacimiento: m.fechaNacimiento ? m.fechaNacimiento.slice(0, 10) : '',
  }
}

export default function MascotaForm({ inicial, onGuardar, onCancelar, guardando, error }) {
  const [datos, setDatos] = useState(aFormulario(inicial))

  function cambiar(e) {
    setDatos((d) => ({ ...d, [e.target.name]: e.target.value }))
  }

  function enviar(e) {
    e.preventDefault()
    const payload = { ...datos }
    if (!payload.fechaNacimiento) delete payload.fechaNacimiento
    if (!payload.raza) delete payload.raza
    onGuardar(payload)
  }

  return (
    <form className="form mascota-form" onSubmit={enviar}>
      <h2 className="mascota-form__titulo">
        {inicial ? 'Editar mascota' : 'Nueva mascota'}
      </h2>

      <label className="form__campo">
        Nombre
        <input name="nombre" value={datos.nombre} onChange={cambiar} required />
      </label>

      <label className="form__campo">
        Especie
        <input name="especie" value={datos.especie} onChange={cambiar} required />
      </label>

      <label className="form__campo">
        Raza (opcional)
        <input name="raza" value={datos.raza} onChange={cambiar} />
      </label>

      <label className="form__campo">
        Fecha de nacimiento (opcional)
        <input
          type="date"
          name="fechaNacimiento"
          value={datos.fechaNacimiento}
          onChange={cambiar}
          max={new Date().toISOString().slice(0, 10)}
        />
      </label>

      {error && <p role="alert" className="form__error">{error}</p>}

      <div className="mascota-form__acciones">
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