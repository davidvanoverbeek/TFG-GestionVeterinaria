import { Link } from "react-router-dom"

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