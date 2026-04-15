import { useState } from "react";
import Navbar from "../components/Navbar";

// Bloques de ejemplo que se muestran en el dashboard
const bloquesEjemplo = [
  {
    id: 1,
    titulo: "Revision de correos",
    hora: "08:00",
    duracion: 30,
    categoria: "admin",
    completado: true,
  },
  {
    id: 2,
    titulo: "Desarrollo de feature login",
    hora: "08:30",
    duracion: 90,
    categoria: "trabajo",
    completado: true,
  },
  {
    id: 3,
    titulo: "Reunion de equipo",
    hora: "10:00",
    duracion: 60,
    categoria: "reunion",
    completado: false,
  },
  {
    id: 4,
    titulo: "Almuerzo",
    hora: "12:00",
    duracion: 60,
    categoria: "personal",
    completado: false,
  },
  {
    id: 5,
    titulo: "Documentacion del proyecto",
    hora: "13:00",
    duracion: 90,
    categoria: "trabajo",
    completado: false,
  },
  {
    id: 6,
    titulo: "Ejercicio",
    hora: "17:00",
    duracion: 45,
    categoria: "personal",
    completado: false,
  },
];

// Colores por categoria
const coloresPorCategoria = {
  trabajo: "#4d9fff",
  reunion: "#ff9f4d",
  personal: "#c8f135",
  admin: "#9f4dff",
};

function Dashboard({ usuario, onLogout, onIrAPlanificador }) {
  const [bloques, setBloques] = useState(bloquesEjemplo);

  // Marca o desmarca un bloque como completado
  function toggleCompletado(id) {
    setBloques(
      bloques.map(function (b) {
        if (b.id === id) {
          return { ...b, completado: !b.completado };
        }
        return b;
      }),
    );
  }

  // Calcula cuantos bloques estan completados
  const totalBloques = bloques.length;
  const completados = bloques.filter(function (b) {
    return b.completado;
  }).length;
  const porcentaje =
    totalBloques > 0 ? Math.round((completados / totalBloques) * 100) : 0;

  // Suma los minutos totales del dia
  const minutosTotales = bloques.reduce(function (suma, b) {
    return suma + b.duracion;
  }, 0);
  const horasTotales = Math.floor(minutosTotales / 60);
  const minutosRestantes = minutosTotales % 60;

  return (
    <div style={estilos.pagina}>
      <Navbar
        usuario={usuario}
        vistaActual="dashboard"
        onLogout={onLogout}
        onIrADashboard={() => {}}
        onIrAPlanificador={onIrAPlanificador}
      />

      <main style={estilos.main}>
        {/* Saludo */}
        <div style={estilos.saludo}>
          <h2 style={estilos.saludoTitulo}>Hola, {usuario.nombre}</h2>
          <p style={estilos.saludoFecha}>
            {new Date().toLocaleDateString("es-MX", {
              weekday: "long",
              day: "numeric",
              month: "long",
            })}
          </p>
        </div>

        {/* Tarjetas de resumen */}
        <div style={estilos.tarjetas}>
          <Tarjeta
            etiqueta="Completados"
            valor={`${completados} / ${totalBloques}`}
          />
          <Tarjeta etiqueta="Progreso" valor={`${porcentaje}%`} />
          <Tarjeta
            etiqueta="Tiempo planificado"
            valor={`${horasTotales}h ${minutosRestantes}m`}
          />
        </div>

        {/* Lista de bloques del dia */}
        <div style={estilos.seccion}>
          <div style={estilos.seccionCabecera}>
            <h3 style={estilos.seccionTitulo}>Bloques de hoy</h3>
            <button onClick={onIrAPlanificador} style={estilos.botonPlanificar}>
              Planificar
            </button>
          </div>

          <div style={estilos.listaBloques}>
            {bloques.map(function (bloque) {
              return (
                <BloqueItem
                  key={bloque.id}
                  bloque={bloque}
                  onToggle={toggleCompletado}
                />
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}

// Componente de tarjeta de estadistica
function Tarjeta({ etiqueta, valor }) {
  return (
    <div style={estilos.tarjeta}>
      <p style={estilos.tarjetaEtiqueta}>{etiqueta}</p>
      <p style={estilos.tarjetaValor}>{valor}</p>
    </div>
  );
}

// Componente de un bloque individual en la lista
function BloqueItem({ bloque, onToggle }) {
  const color = coloresPorCategoria[bloque.categoria] || "#888";

  return (
    <div
      style={{
        ...estilos.bloqueItem,
        opacity: bloque.completado ? 0.5 : 1,
      }}
    >
      {/* Indicador de categoria */}
      <div style={{ ...estilos.bloqueColor, backgroundColor: color }} />

      {/* Informacion del bloque */}
      <div style={estilos.bloqueInfo}>
        <p
          style={{
            ...estilos.bloqueTitulo,
            textDecoration: bloque.completado ? "line-through" : "none",
          }}
        >
          {bloque.titulo}
        </p>
        <p style={estilos.bloqueMeta}>
          {bloque.hora} — {bloque.duracion} min — {bloque.categoria}
        </p>
      </div>

      {/* Boton para marcar como completado */}
      <button
        onClick={() => onToggle(bloque.id)}
        style={{
          ...estilos.checkboton,
          backgroundColor: bloque.completado ? "var(--success)" : "transparent",
          borderColor: bloque.completado ? "var(--success)" : "var(--border)",
        }}
      >
        {bloque.completado ? "✓" : ""}
      </button>
    </div>
  );
}

const estilos = {
  pagina: {
    minHeight: "100vh",
    backgroundColor: "var(--bg)",
  },
  main: {
    maxWidth: "700px",
    margin: "0 auto",
    padding: "32px 20px",
  },
  saludo: {
    marginBottom: "24px",
  },
  saludoTitulo: {
    fontSize: "26px",
    fontWeight: "700",
    color: "var(--text)",
    textTransform: "capitalize",
  },
  saludoFecha: {
    fontSize: "14px",
    color: "var(--text-muted)",
    marginTop: "4px",
    textTransform: "capitalize",
  },
  tarjetas: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "12px",
    marginBottom: "32px",
  },
  tarjeta: {
    backgroundColor: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: "10px",
    padding: "16px",
  },
  tarjetaEtiqueta: {
    fontSize: "12px",
    color: "var(--text-muted)",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    marginBottom: "6px",
  },
  tarjetaValor: {
    fontSize: "22px",
    fontWeight: "700",
    color: "var(--accent)",
    fontFamily: "DM Mono, monospace",
  },
  seccion: {
    backgroundColor: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: "10px",
    overflow: "hidden",
  },
  seccionCabecera: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "16px 20px",
    borderBottom: "1px solid var(--border)",
  },
  seccionTitulo: {
    fontSize: "15px",
    fontWeight: "700",
    color: "var(--text)",
  },
  botonPlanificar: {
    backgroundColor: "var(--accent)",
    color: "#0f0f0f",
    border: "none",
    borderRadius: "6px",
    padding: "6px 14px",
    fontSize: "13px",
    fontWeight: "700",
  },
  listaBloques: {
    display: "flex",
    flexDirection: "column",
  },
  bloqueItem: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    padding: "14px 20px",
    borderBottom: "1px solid var(--border)",
    transition: "opacity 0.2s",
  },
  bloqueColor: {
    width: "4px",
    height: "36px",
    borderRadius: "4px",
    flexShrink: 0,
  },
  bloqueInfo: {
    flex: 1,
  },
  bloqueTitulo: {
    fontSize: "14px",
    fontWeight: "500",
    color: "var(--text)",
    marginBottom: "2px",
  },
  bloqueMeta: {
    fontSize: "12px",
    color: "var(--text-muted)",
    fontFamily: "DM Mono, monospace",
  },
  checkboton: {
    width: "24px",
    height: "24px",
    borderRadius: "6px",
    border: "2px solid",
    fontSize: "13px",
    fontWeight: "700",
    color: "#0f0f0f",
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
};

export default Dashboard;
