import { useState } from 'react'

// Vista de login: pide correo y contraseña
function Login({ onLogin }) {
  const [correo, setCorreo] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [error, setError] = useState('')

  // Validación simple antes de dejar pasar al usuario
  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!correo || !contrasena) {
      setError('Por favor completa todos los campos.')
      return
    }

    if (!correo.includes('@')) {
      setError('El correo no parece valido.')
      return
    }

    if (contrasena.length < 4) {
      setError('La contrasena debe tener al menos 4 caracteres.')
      return
    }

    // Simulamos que el login fue exitoso
    // En un proyecto real aqui llamarias a tu API
    const nombreDeCorreo = correo.split('@')[0]
    onLogin({ nombre: nombreDeCorreo, correo: correo })
  }

  return (
    <div style={estilos.contenedor}>
      <div style={estilos.caja}>

        {/* Cabecera */}
        <div style={estilos.cabecera}>
          <div style={estilos.logo}>TB</div>
          <h1 style={estilos.titulo}>Timeboxing</h1>
          <p style={estilos.subtitulo}>Organiza tu tiempo en bloques</p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} style={estilos.formulario}>

          <div style={estilos.campo}>
            <label style={estilos.etiqueta}>Correo electronico</label>
            <input
              type="text"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              placeholder="tu@correo.com"
              style={estilos.input}
            />
          </div>

          <div style={estilos.campo}>
            <label style={estilos.etiqueta}>Contrasena</label>
            <input
              type="password"
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
              placeholder="••••••••"
              style={estilos.input}
            />
          </div>

          {/* Mensaje de error si algo falla */}
          {error && (
            <p style={estilos.error}>{error}</p>
          )}

          <button type="submit" style={estilos.boton}>
            Entrar
          </button>
        </form>

        <p style={estilos.nota}>
          Demo: cualquier correo valido y contrasena de 4+ caracteres funcionan.
        </p>
      </div>
    </div>
  )
}

// Estilos del componente
const estilos = {
  contenedor: {
    minHeight: '100vh',
    backgroundColor: 'var(--bg)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
  },
  caja: {
    backgroundColor: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: '12px',
    padding: '40px',
    width: '100%',
    maxWidth: '400px',
  },
  cabecera: {
    textAlign: 'center',
    marginBottom: '32px',
  },
  logo: {
    backgroundColor: 'var(--accent)',
    color: '#ffffff',
    fontFamily: 'DM Mono, monospace',
    fontWeight: '500',
    fontSize: '18px',
    width: '48px',
    height: '48px',
    borderRadius: '8px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '16px',
  },
  titulo: {
    fontSize: '24px',
    fontWeight: '700',
    color: 'var(--text)',
    marginBottom: '4px',
  },
  subtitulo: {
    fontSize: '14px',
    color: 'var(--text-muted)',
  },
  formulario: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  campo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  etiqueta: {
    fontSize: '13px',
    fontWeight: '500',
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  input: {
    backgroundColor: 'var(--bg)',
    border: '1px solid var(--border)',
    borderRadius: '8px',
    padding: '10px 14px',
    color: 'var(--text)',
    fontSize: '15px',
    outline: 'none',
    width: '100%',
  },
  error: {
    color: 'var(--danger)',
    fontSize: '13px',
    backgroundColor: '#fee2e2',
    border: '1px solid #fca5a5',
    borderRadius: '6px',
    padding: '8px 12px',
  },
  boton: {
    backgroundColor: 'var(--accent)',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    padding: '12px',
    fontSize: '15px',
    fontWeight: '700',
    marginTop: '4px',
    width: '100%',
  },
  nota: {
    fontSize: '12px',
    color: 'var(--text-muted)',
    textAlign: 'center',
    marginTop: '20px',
  },
}


export default Login
