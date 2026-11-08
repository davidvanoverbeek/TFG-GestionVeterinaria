<section className="auth">
  <div className="auth__tarjeta">
    <h1 className="auth__titulo">Iniciar sesión</h1>

    <form className="form" onSubmit={enviar}>
      <label className="form__campo">
        Correo electrónico
        <input
          type="email"
          name="email"
          placeholder="nombre@correo.com"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </label>

      <label className="form__campo">
        Contraseña
        <input
          type="password"
          name="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </label>

      {error && <p role="alert" className="form__error">{error}</p>}

      <button type="submit" className="btn btn--bloque" disabled={cargando}>
        {cargando ? 'Entrando…' : 'Entrar'}
      </button>
    </form>

    <p className="auth__pie">
      ¿No tienes cuenta? <Link to="/registro">Regístrate</Link>
    </p>
  </div>
</section>