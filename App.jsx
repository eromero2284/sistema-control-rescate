import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import RescueForm from "./components/RescueForm";
import RescueList from "./components/RescueList";

import "./App.css";

const API_URL = "https://sistema-control-rescate.onrender.com/rescates";

function App() {
  const [rescates, setRescates] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // Consultar rescates
  const cargarRescates = async () => {
    try {
      const respuesta = await fetch(API_URL);

      if (!respuesta.ok) {
        throw new Error("No se pudieron consultar los rescates");
      }

      const datos = await respuesta.json();
      setRescates(datos);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarRescates();
  }, []);

  // Registrar rescate
  const agregarRescate = async (nuevoRescate) => {
    try {
      const respuesta = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(nuevoRescate)
      });

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.mensaje || "Error al registrar");
      }

      await cargarRescates();
      return true;
    } catch (err) {
      alert(err.message);
      return false;
    }
  };

  // Actualizar estado
  const actualizarRescate = async (id, nuevoEstado) => {
    try {
      const respuesta = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          estado: nuevoEstado
        })
      });

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.mensaje || "Error al actualizar");
      }

      await cargarRescates();
    } catch (err) {
      alert(err.message);
      await cargarRescates();
    }
  };

  // Eliminar rescate
  const eliminarRescate = async (id) => {
    const confirmar = window.confirm(
      "¿Estás seguro de eliminar este rescate?"
    );

    if (!confirmar) return;

    try {
      const respuesta = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.mensaje || "Error al eliminar");
      }

      await cargarRescates();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="app">
      <Navbar />
<Navbar />

<section className="hero">
  <div className="hero-content">
    <h2>Juntos por ellos 🐾</h2>
    <p>
      Rescatamos, cuidamos y damos una segunda
      oportunidad a los animales.
    </p>
  </div>

  <img
    src="https://images.unsplash.com/photo-1786197772685-9f5d94d55ccb?auto=format&fit=crop&fm=jpg&q=80&w=1600"
    alt="Perro rescatado"
  />
</section>

<main className="container"></main>
      <main className="container">
        <header className="welcome">
          <h1>Sistema de Control de Rescate de Animales</h1>
          <p>
            Plataforma para gestionar y dar seguimiento
            a los casos de rescate animal.
          </p>
        </header>

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        {cargando ? (
          <p>Cargando información de rescates...</p>
        ) : (
          <>
            <Dashboard rescates={rescates} />

            <RescueForm onAgregar={agregarRescate} />

            <RescueList
              rescates={rescates}
              onEliminar={eliminarRescate}
              onActualizar={actualizarRescate}
            />
          </>
        )}
      </main>

      <footer className="footer">
        Sistema de Control de Rescate de Animales
      </footer>
    </div>
  );
}

export default App;