import { useState } from 'react'
import Navbar from '../components/Navbar'

// Categorias disponibles para los bloques
const categorias = ['trabajo', 'reunion', 'personal', 'admin']

// Colores por categoria (los mismos que en Dashboard para consistencia)
const coloresPorCategoria = {
  trabajo: '#4d9fff',
  reunion: '#ff9f4d',
  personal: '#c8f135',
  admin: '#9f4dff',
}

// Bloques iniciales de ejemplo para el planificador
const bloquesIniciales = [
  { id: 1, titulo: 'Revision de correos', hora: '08:00', duracion: 30, categoria: 'admin' },
  { id: 2, titulo: 'Desarrollo de feature login', hora: '08:30', duracion: 90, categoria: 'trabajo' },
  { id: 3, titulo: 'Reunion de equipo', hora: '10:00', duracion: 60, categoria: 'reunion' },
]

function Planner({ usuario, onLogout, onIrADashboard }) {
  const [bloques, setBloques] = useState(bloquesIniciales)

  // Estado del formulario para crear un nuevo bloque
  const [formulario, setFormulario] = useState({
    titulo: '',
    hora: '',
    duracion: '',
    categoria: 'trabajo',
  })

  const [error, setError] = useState('')
  const [modoEdicion, setModoEdicion] = useState(null) // guarda el id del bloque que se esta editando

  // Actualiza un campo del formulario
  function handleCampoChange(campo, valor) {
    setFormulario({ ...formulario, [campo]: valor })
  }

  // Valida el formulario antes de guardar
  function validarFormulario() {
    if (!formulario.titulo.trim()) {
      return 'El titulo no puede estar vacio.'
    }
    if (!formulario.hora) {
      return 'Debes indicar la hora de inicio.'
    }
    if (!formulario.duracion || Number(formulario.duracion) <= 0) {
      return 'La duracion debe ser mayor a 0 minutos.'
    }
    return null
  }

  // Agrega un bloque nuevo o guarda los cambios de edicion
  function handleGuardar() {
    setError('')
    const mensajeError = validarFormulario()
    if (mensajeError) {
      setError(mensajeError)
      return
    }

    if (modoEdicion !== null) {
      // Actualiza el bloque existente
      setBloques(bloques.map(function (b) {
        if (b.id === modoEdicion) {
          return {
            ...b,
            titulo: formulario.titulo,
            hora: formulario.hora,
            duracion: Number(formulario.duracion),
            categoria: formulario.categoria,
          }
        }
        return b
      }))
      setModoEdicion(null)
    } else {
      // Crea un bloque nuevo con id unico
      const nuevoBloque = {
        id: Date.now(),
        titulo: formulario.titulo,
        hora: formulario.hora,
        duracion: Number(formulario.duracion),
        categoria: formulario.categoria,
      }
      setBloques([...bloques, nuevoBloque])
    }

    // Limpia el formulario
    setFormulario({ titulo: '', hora: '', duracion: '', categoria: 'trabajo' })
  }

  // Carga los datos de un bloque en el formulario para editarlo
  function handleEditar(bloque) {
    setModoEdicion(bloque.id)
    setFormulario({
      titulo: bloque.titulo,
      hora: bloque.hora,
      duracion: String(bloque.duracion),
      categoria: bloque.categoria,
    })
    setError('')
  }

  // Elimina un bloque de la lista
  function handleEliminar(id) {
    setBloques(bloques.filter(function (b) { return b.id !== id }))
    if (modoEdicion === id) {
      setModoEdicion(null)
      setFormulario({ titulo: '', hora: '', duracion: '', categoria: 'trabajo' })
    }
  }

  // Cancela la edicion y limpia el formulario
  function handleCancelar() {
    setModoEdicion(null)
    setFormulario({ titulo: '', hora: '', duracion: '', categoria: 'trabajo' })
    setError('')
  }

  // Ordena los bloques por hora de inicio
  const bloquesOrdenados = [...bloques].sort(function (a, b) {
    return a.hora.localeCompare(b.hora)
  })

  return (
    <div style={estilos.pagina}>
      <Navbar
        usuario={usuario}
        vistaActual="planner"
        onLogout={onLogout}
        onIrADashboard={onIrADashboard}
        onIrAPlanificador={() => {}}
      />

      <main style={estilos.main}>
        <h2 style={estilos.titulo}>Planificador</h2>
        <p style={estilos.subtitulo}>Crea y organiza tus bloques de tiempo</p>

        <div style={estilos.layout}>

          {/* Formulario para crear / editar bloques */}
          <div style={estilos.panel}>
            <h3 style={estilos.panelTitulo}>
              {modoEdicion !== null ? 'Editar bloque' : 'Nuevo bloque'}
            </h3>

            <div style={estilos.formulario}>
              <div style={estilos.campo}>
                <label style={estilos.etiqueta}>Titulo</label>
                <input
                  type="text"
                  value={formulario.titulo}
                  onChange={(e) => handleCampoChange('titulo', e.target.value)}
                  placeholder="Ej: Revision de correos"
                  style={estilos.input}
                />
              </div>

              <div style={estilos.campo}>
                <label style={estilos.etiqueta}>Hora de inicio</label>
                <input
                  type="time"
                  value={formulario.hora}
                  onChange={(e) => handleCampoChange('hora', e.target.value)}
                  style={estilos.input}
                />
              </div>

              <div style={estilos.campo}>
                <label style={estilos.etiqueta}>Duracion (minutos)</label>
                <input
                  type="number"
                  value={formulario.duracion}
                  onChange={(e) => handleCampoChange('duracion', e.target.value)}
                  placeholder="Ej: 30"
                  min="1"
                  style={estilos.input}
                />
              </div>

              <div style={estilos.campo}>
                <label style={estilos.etiqueta}>Categoria</label>
                <select
                  value={formulario.categoria}
                  onChange={(e) => handleCampoChange('categoria', e.target.value)}
                  style={estilos.input}
                >
                  {categorias.map(function (cat) {
                    return (
                      <option key={cat} value={cat}>{cat}</option>
                    )
                  })}
                </select>
              </div>

              {error && (
                <p style={estilos.error}>{error}</p>
              )}

              <div style={estilos.botones}>
                <button onClick={handleGuardar} style={estilos.botonGuardar}>
                  {modoEdicion !== null ? 'Guardar cambios' : 'Agregar bloque'}
                </button>
                {modoEdicion !== null && (
                  <button onClick={handleCancelar} style={estilos.botonCancelar}>
                    Cancelar
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Lista de bloques planificados */}
          <div style={estilos.panel}>
            <h3 style={estilos.panelTitulo}>
              Bloques planificados ({bloques.length})
            </h3>

            {bloquesOrdenados.length === 0 && (
              <p style={estilos.vacio}>Aun no hay bloques. Crea el primero.</p>
            )}

            <div style={estilos.listaBloques}>
              {bloquesOrdenados.map(function (bloque) {
                return (
                  <BloqueEditable
                    key={bloque.id}
                    bloque={bloque}
                    enEdicion={modoEdicion === bloque.id}
                    onEditar={handleEditar}
                    onEliminar={handleEliminar}
                  />
                )
              })}
            </div>
          </div>

        </div>
      </main>
    </div>
  )
}

// Componente de un bloque en la lista del planificador
function BloqueEditable({ bloque, enEdicion, onEditar, onEliminar }) {
  const color = coloresPorCategoria[bloque.categoria] || '#888'

  return (
    <div style={{
      ...estilos.bloqueItem,
      borderColor: enEdicion ? 'var(--accent)' : 'var(--border)',
    }}>
      <div style={{ ...estilos.bloqueColor, backgroundColor: color }} />

      <div style={estilos.bloqueInfo}>
        <p style={estilos.bloqueTitulo}>{bloque.titulo}</p>
        <p style={estilos.bloqueMeta}>
          {bloque.hora} — {bloque.duracion} min — {bloque.categoria}
        </p>
      </div>

      <div style={estilos.acciones}>
        <button
          onClick={() => onEditar(bloque)}
          style={estilos.botonAccion}
        >
          Editar
        </button>
        <button
          onClick={() => onEliminar(bloque.id)}
          style={{ ...estilos.botonAccion, color: 'var(--danger)' }}
        >
          Borrar
        </button>
      </div>
    </div>
  )
}

const estilos = {
  pagina: {
    minHeight: '100vh',
    backgroundColor: 'var(--bg)',
  },
  main: {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '32px 20px',
  },
  titulo: {
    fontSize: '26px',
    fontWeight: '700',
    color: 'var(--text)',
  },
  subtitulo: {
    fontSize: '14px',
    color: 'var(--text-muted)',
    marginTop: '4px',
    marginBottom: '28px',
  },
  layout: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px',
  },
  panel: {
    backgroundColor: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: '10px',
    padding: '20px',
  },
  panelTitulo: {
    fontSize: '15px',
    fontWeight: '700',
    color: 'var(--text)',
    marginBottom: '16px',
    paddingBottom: '12px',
    borderBottom: '1px solid var(--border)',
  },
  formulario: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  campo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  etiqueta: {
    fontSize: '12px',
    fontWeight: '500',
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  input: {
    backgroundColor: 'var(--bg)',
    border: '1px solid var(--border)',
    borderRadius: '8px',
    padding: '9px 12px',
    color: 'var(--text)',
    fontSize: '14px',
    outline: 'none',
    width: '100%',
  },
  error: {
    color: 'var(--danger)',
    fontSize: '13px',
    backgroundColor: 'rgba(255,77,77,0.1)',
    border: '1px solid rgba(255,77,77,0.3)',
    borderRadius: '6px',
    padding: '8px 12px',
  },
  botones: {
    display: 'flex',
    gap: '10px',
    marginTop: '4px',
  },
  botonGuardar: {
    flex: 1,
    backgroundColor: 'var(--accent)',
    color: '#0f0f0f',
    border: 'none',
    borderRadius: '8px',
    padding: '10px',
    fontSize: '14px',
    fontWeight: '700',
  },
  botonCancelar: {
    flex: 1,
    backgroundColor: 'transparent',
    color: 'var(--text-muted)',
    border: '1px solid var(--border)',
    borderRadius: '8px',
    padding: '10px',
    fontSize: '14px',
  },
  vacio: {
    color: 'var(--text-muted)',
    fontSize: '14px',
    textAlign: 'center',
    padding: '20px',
  },
  listaBloques: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    maxHeight: '480px',
    overflowY: 'auto',
  },
  bloqueItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px',
    border: '1px solid',
    borderRadius: '8px',
    backgroundColor: 'var(--bg)',
  },
  bloqueColor: {
    width: '4px',
    height: '34px',
    borderRadius: '4px',
    flexShrink: 0,
  },
  bloqueInfo: {
    flex: 1,
    minWidth: 0,
  },
  bloqueTitulo: {
    fontSize: '14px',
    fontWeight: '500',
    color: 'var(--text)',
    marginBottom: '2px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  bloqueMeta: {
    fontSize: '12px',
    color: 'var(--text-muted)',
    fontFamily: 'DM Mono, monospace',
  },
  acciones: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    flexShrink: 0,
  },
  botonAccion: {
    backgroundColor: 'transparent',
    border: '1px solid var(--border)',
    borderRadius: '5px',
    padding: '4px 10px',
    fontSize: '12px',
    color: 'var(--text-muted)',
  },
}

export default Planner
