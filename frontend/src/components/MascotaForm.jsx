import { useState } from 'react'
import { paraInput } from '../utils/fechas'

export default function MascotaForm({ inicial, onGuardar, onCancelar, guardando, error }) {
  const [datos, setDatos] = useState({
    nombre: inicial?.nombre ?? '',
    especie: inicial?.especie ?? '',
    raza: inicial?.raza ?? '',
    fechaNacimiento: paraInput(inicial?.fechaNacimiento),
    peso: inicial?.peso ?? '',
  })

  function cambiar(e) {
    setDatos((d) => ({ ...d, [e.target.name]: e.target.value }))
  }

  function enviar(e) {
    e.preventDefault()
    const payload = { nombre: datos.nombre, especie: datos.especie }
    if (datos.raza) payload.raza = datos.raza
    if (datos.fechaNacimiento) payload.fechaNacimiento = datos.fechaNacimiento
    if (datos.peso !== '') payload.peso = Number(datos.peso)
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

      <label className="form__campo">
        Peso en kg (opcional)
        <input
          type="number"
          name="peso"
          min="0"
          step="0.1"
          value={datos.peso}
          onChange={cambiar}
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