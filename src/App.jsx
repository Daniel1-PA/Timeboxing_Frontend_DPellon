import { useState } from 'react'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Planificador from './pages/Planner'

// App maneja qué vista se muestra y los datos del usuario
function App() {
  const [vistaActual, setVistaActual] = useState('login')
  const [usuario, setUsuario] = useState(null)

  // Cuando el usuario inicia sesión, guardamos sus datos y vamos al dashboard
  function handleLogin(datosUsuario) {
    setUsuario(datosUsuario)
    setVistaActual('dashboard')
  }

  // Cerrar sesión limpia todo y regresa al login
  function handleLogout() {
    setUsuario(null)
    setVistaActual('login')
  }

  return (
    <div>
      {vistaActual === 'login' && (
        <Login onLogin={handleLogin} />
      )}

      {vistaActual === 'dashboard' && (
        <Dashboard
          usuario={usuario}
          onLogout={handleLogout}
          onIrAPlanificador={() => setVistaActual('planner')}
        />
      )}

      {vistaActual === 'planner' && (
        <Planificador
          usuario={usuario}
          onLogout={handleLogout}
          onIrADashboard={() => setVistaActual('dashboard')}
        />
      )}
    </div>
  )
}

export default App
