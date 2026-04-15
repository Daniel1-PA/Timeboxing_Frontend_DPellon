// Navbar aparece en todas las vistas excepto Login
// Muestra el logo, navegacion y el boton de cerrar sesion
function Navbar({ usuario, vistaActual, onLogout, onIrADashboard, onIrAPlanificador }) {
  return (
    <nav style={estilos.nav}>
      {/* Logo */}
      <div style={estilos.logo}>
        <div style={estilos.logoIcono}>TB</div>
        <span style={estilos.logoTexto}>Timeboxing</span>
      </div>

      {/* Navegacion central */}
      <div style={estilos.links}>
        <button
          onClick={onIrADashboard}
          style={{
            ...estilos.link,
            color: vistaActual === 'dashboard' ? 'var(--accent)' : 'var(--text-muted)',
            borderBottom: vistaActual === 'dashboard' ? '2px solid var(--accent)' : '2px solid transparent',
          }}
        >
          Dashboard
        </button>
        <button
          onClick={onIrAPlanificador}
          style={{
            ...estilos.link,
            color: vistaActual === 'planificador' ? 'var(--accent)' : 'var(--text-muted)',
            borderBottom: vistaActual === 'planificador' ? '2px solid var(--accent)' : '2px solid transparent',
          }}
        >
          Planificador
        </button>
      </div>

      {/* Usuario y logout */}
      <div style={estilos.usuario}>
        <span style={estilos.usuarioNombre}>{usuario.nombre}</span>
        <button onClick={onLogout} style={estilos.botonSalir}>
          Salir
        </button>
      </div>
    </nav>
  )
}

const estilos = {
  nav: {
    backgroundColor: 'var(--surface)',
    borderBottom: '1px solid var(--border)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 24px',
    height: '56px',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  logoIcono: {
    backgroundColor: 'var(--accent)',
    color: '#0f0f0f',
    fontFamily: 'DM Mono, monospace',
    fontWeight: '500',
    fontSize: '13px',
    width: '30px',
    height: '30px',
    borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoTexto: {
    fontWeight: '700',
    fontSize: '15px',
    color: 'var(--text)',
  },
  links: {
    display: 'flex',
    gap: '4px',
    height: '100%',
    alignItems: 'stretch',
  },
  link: {
    backgroundColor: 'transparent',
    border: 'none',
    padding: '0 16px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    height: '100%',
  },
  usuario: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
  },
  usuarioNombre: {
    fontSize: '14px',
    color: 'var(--text-muted)',
    textTransform: 'capitalize',
  },
  botonSalir: {
    backgroundColor: 'transparent',
    border: '1px solid var(--border)',
    borderRadius: '6px',
    padding: '5px 14px',
    color: 'var(--text-muted)',
    fontSize: '13px',
  },
}

export default Navbar
