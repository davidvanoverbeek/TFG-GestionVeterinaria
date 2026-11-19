import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function Registro() {
  const { registro } = useAuth()
  const navigate = useNavigate()

  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmar, setConfirmar] = useState('')
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres')
      return
    }
    if (password !== confirmar) {
      setError('Las contraseñas no coinciden')
      return
    }

    setEnviando(true)
    try {
      await registro(nombre.trim(), email, password)
      navigate('/mascotas', { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <section className="auth">
      <div className="auth__tarjeta">
        <h1 className="auth__titulo">Crear cuenta</h1>

        <form className="form" onSubmit={handleSubmit}>
          <label className="form__campo">
            Nombre
            <input
              type="text"
              autoComplete="name"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
          </label>

          <label className="form__campo">
            Correo electrónico
            <input
              type="email"
              autoComplete="email"
              placeholder="nombre@correo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label className="form__campo">
            Contraseña
            <input
              type="password"
              autoComplete="new-password"
              aria-describedby="ayuda-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <small className="form__ayuda" id="ayuda-password">
              Mínimo 6 caracteres
            </small>
          </label>

          <label className="form__campo">
            Repetir contraseña
            <input
              type="password"
              autoComplete="new-password"
              value={confirmar}
              onChange={(e) => setConfirmar(e.target.value)}
              required
            />
          </label>

          {error && <p role="alert" className="form__error">{error}</p>}

          <button type="submit" className="btn btn--bloque" disabled={enviando}>
            {enviando ? 'Creando cuenta…' : 'Crear cuenta'}
          </button>
        </form>

        <p className="auth__pie">
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </p>
      </div>
    </section>
  )
}