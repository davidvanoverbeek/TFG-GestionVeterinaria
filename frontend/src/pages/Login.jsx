import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  async function enviar(e) {
    e.preventDefault()
    setError('')
    setCargando(true)
    try {
      await login(email, password)
      navigate('/mascotas', { replace: true })
    } catch (err) {
      setError(err.message || 'No se pudo iniciar sesión')
    } finally {
      setCargando(false)
    }
  }

  return (
    <section className="auth">
      <div className="auth__tarjeta">
        <h1 className="auth__titulo">Iniciar sesión</h1>

<<<<<<< HEAD
        <form className="form" onSubmit={enviar}>
=======
        <form className="form" onSubmit={handleSubmit}>
>>>>>>> bf4d116 (feat: calendario)
          <label className="form__campo">
            Correo electrónico
            <input
              type="email"
<<<<<<< HEAD
              name="email"
              placeholder="nombre@correo.com"
              autoComplete="email"
=======
              autoComplete="email"
              placeholder="nombre@correo.com"
>>>>>>> bf4d116 (feat: calendario)
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label className="form__campo">
            Contraseña
            <input
              type="password"
<<<<<<< HEAD
              name="password"
=======
>>>>>>> bf4d116 (feat: calendario)
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>

          {error && <p role="alert" className="form__error">{error}</p>}

<<<<<<< HEAD
          <button type="submit" className="btn btn--bloque" disabled={cargando}>
            {cargando ? 'Entrando…' : 'Entrar'}
=======
          <button type="submit" className="btn btn--bloque" disabled={enviando}>
            {enviando ? 'Entrando…' : 'Entrar'}
>>>>>>> bf4d116 (feat: calendario)
          </button>
        </form>

        <p className="auth__pie">
          ¿No tienes cuenta? <Link to="/registro">Regístrate</Link>
        </p>
      </div>
    </section>
  )
}