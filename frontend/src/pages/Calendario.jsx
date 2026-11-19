import { useEffect, useMemo, useState } from 'react'
import { eventosApi, lista } from '../api/endpoints'
import { request } from '../api/client'
import EventoForm from '../components/EventoForm'
import {
  DIAS,
  TIPOS_EVENTO,
  claveDeFecha,
  claveEvento,
  etiquetaDia,
  infoTipo,
  nombreMes,
  semanasDelMes,
} from '../utils/calendario'

function Chip({ evento, nombreMascota, onClick, compacto }) {
  const t = infoTipo(evento.tipo)
  return (
    <button
      type="button"
      className={`evento ${evento.completado ? 'evento--hecho' : ''} ${
        compacto ? 'evento--compacto' : ''
      }`}
      onClick={() => onClick(evento)}
      aria-label={`${t.texto}: ${evento.titulo}, ${nombreMascota}${
        evento.completado ? ', completado' : ''
      }. Editar`}
    >
      <span className="evento__letra" aria-hidden="true">{t.letra}</span>
      <span className="evento__texto">
        <span className="evento__titulo">{evento.titulo}</span>
        {!compacto && <span className="evento__sub">{nombreMascota}</span>}
      </span>
    </button>
  )
}

export default function Calendario() {
  const hoy = new Date()
  const [vista, setVista] = useState({ año: hoy.getFullYear(), mes: hoy.getMonth() })
  const [eventos, setEventos] = useState([])
  const [mascotas, setMascotas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  const [form, setForm] = useState(null) // null | 'nuevo' | evento
  const [guardando, setGuardando] = useState(false)
  const [errorForm, setErrorForm] = useState('')

  useEffect(() => {
    let activo = true
    Promise.all([eventosApi.listar(), request('/mascotas')])
      .then(([e, m]) => {
        if (!activo) return
        setEventos(lista(e, 'eventos'))
        setMascotas(lista(m, 'mascotas'))
      })
      .catch((err) => activo && setError(err.message || 'No se pudo cargar el calendario'))
      .finally(() => activo && setCargando(false))
    return () => {
      activo = false
    }
  }, [])

  const nombreMascota = (id) => mascotas.find((m) => m._id === id)?.nombre ?? 'Mascota'

  const porDia = useMemo(() => {
    const mapa = {}
    for (const e of eventos) {
      const k = claveEvento(e.fecha)
      ;(mapa[k] ??= []).push(e)
    }
    return mapa
  }, [eventos])

  const semanas = semanasDelMes(vista.año, vista.mes)
  const claveHoy = claveDeFecha(hoy)

  // Agenda del mes (móvil)
  const prefijoMes = `${vista.año}-${String(vista.mes + 1).padStart(2, '0')}`
  const agenda = useMemo(() => {
    const dias = Object.keys(porDia)
      .filter((k) => k.startsWith(prefijoMes))
      .sort()
    return dias.map((k) => [k, porDia[k]])
  }, [porDia, prefijoMes])

  // Próximos eventos (escritorio)
  const proximos = useMemo(
    () =>
      eventos
        .filter((e) => !e.completado && claveEvento(e.fecha) >= claveHoy)
        .sort((a, b) => claveEvento(a.fecha).localeCompare(claveEvento(b.fecha)))
        .slice(0, 5),
    [eventos, claveHoy]
  )

  function moverMes(delta) {
    setVista(({ año, mes }) => {
      const d = new Date(año, mes + delta, 1)
      return { año: d.getFullYear(), mes: d.getMonth() }
    })
  }

  function abrir(valor) {
    setErrorForm('')
    setForm(valor)
  }

  async function guardar(payload) {
    setGuardando(true)
    setErrorForm('')
    try {
      if (form === 'nuevo') {
        const nuevo = await eventosApi.crear(payload)
        setEventos((l) => [...l, nuevo.evento ?? nuevo])
      } else {
        const r = await eventosApi.actualizar(form._id, payload)
        const act = r.evento ?? r
        setEventos((l) => l.map((e) => (e._id === act._id ? act : e)))
      }
      setForm(null)
    } catch (e) {
      setErrorForm(e.message || 'No se pudo guardar')
    } finally {
      setGuardando(false)
    }
  }

  async function eliminar() {
    if (!window.confirm(`¿Eliminar el evento "${form.titulo}"?`)) return
    try {
      await eventosApi.borrar(form._id)
      setEventos((l) => l.filter((e) => e._id !== form._id))
      setForm(null)
    } catch (e) {
      setErrorForm(e.message || 'No se pudo eliminar')
    }
  }

  if (cargando) return <p role="status">Cargando calendario…</p>

  return (
    <section className="calendario">
      <div className="calendario__cabecera">
        <h1>Calendario</h1>

        <div className="calendario__mes">
          <button
            type="button"
            className="calendario__flecha"
            onClick={() => moverMes(-1)}
            aria-label="Mes anterior"
          >
            ‹
          </button>
          <h2 className="calendario__nombre" aria-live="polite">
            {nombreMes(vista.año, vista.mes)}
          </h2>
          <button
            type="button"
            className="calendario__flecha"
            onClick={() => moverMes(1)}
            aria-label="Mes siguiente"
          >
            ›
          </button>
        </div>

        <button
          type="button"
          className="btn calendario__nuevo"
          onClick={() => abrir('nuevo')}
          disabled={mascotas.length === 0}
          title={mascotas.length === 0 ? 'Primero registra una mascota' : undefined}
        >
          + Nuevo evento
        </button>
      </div>

      {error && <p role="alert" className="form__error">{error}</p>}
      {mascotas.length === 0 && (
        <p>Para crear eventos primero registra una mascota en "Mis mascotas".</p>
      )}

      {form && (
        <EventoForm
          key={form === 'nuevo' ? 'nuevo' : form._id}
          inicial={form === 'nuevo' ? null : form}
          mascotas={mascotas}
          onGuardar={guardar}
          onEliminar={eliminar}
          onCancelar={() => setForm(null)}
          guardando={guardando}
          error={errorForm}
        />
      )}

      <div className="calendario__rejilla">
        {/* ---------- Cuadrícula (escritorio) ---------- */}
        <table className="calendario__tabla">
          <caption className="solo-lectores">
            Eventos de {nombreMes(vista.año, vista.mes)}
          </caption>
          <thead>
            <tr>
              {DIAS.map((d) => (
                <th key={d} scope="col">{d}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {semanas.map((semana) => (
              <tr key={semana[0].clave}>
                {semana.map((celda) => (
                  <td
                    key={celda.clave}
                    className={`celda ${celda.delMes ? '' : 'celda--fuera'} ${
                      celda.clave === claveHoy ? 'celda--hoy' : ''
                    }`}
                  >
                    <span className="celda__dia">{celda.dia}</span>
                    {(porDia[celda.clave] ?? []).map((e) => (
                      <Chip
                        key={e._id}
                        evento={e}
                        nombreMascota={nombreMascota(e.mascota)}
                        onClick={abrir}
                        compacto
                      />
                    ))}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        {/* ---------- Agenda (móvil) ---------- */}
        <div className="agenda">
          {agenda.length === 0 ? (
            <p>No hay eventos este mes.</p>
          ) : (
            agenda.map(([clave, lista]) => (
              <div key={clave} className="agenda__dia">
                <h3 className="agenda__fecha">{etiquetaDia(clave)}</h3>
                {lista.map((e) => (
                  <Chip
                    key={e._id}
                    evento={e}
                    nombreMascota={nombreMascota(e.mascota)}
                    onClick={abrir}
                  />
                ))}
              </div>
            ))
          )}
        </div>

        {/* ---------- Próximos + leyenda (escritorio) ---------- */}
        <aside className="proximos">
          <h2 className="proximos__titulo">Próximos eventos</h2>
          {proximos.length === 0 ? (
            <p>No tienes eventos pendientes.</p>
          ) : (
            <ul className="proximos__lista">
              {proximos.map((e) => (
                <li key={e._id}>
                  <Chip
                    evento={e}
                    nombreMascota={`${claveEvento(e.fecha).split('-').reverse().slice(0, 2).join('/')} · ${nombreMascota(e.mascota)}`}
                    onClick={abrir}
                  />
                </li>
              ))}
            </ul>
          )}

          <h3 className="proximos__leyenda-titulo">Leyenda</h3>
          <ul className="proximos__leyenda">
            {TIPOS_EVENTO.map((t) => (
              <li key={t.valor}>
                <strong>{t.letra}</strong> {t.texto}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}