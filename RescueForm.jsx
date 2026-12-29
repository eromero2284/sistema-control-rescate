import { useState } from "react";

function RescueForm({ onAgregar }) {
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [categoria, setCategoria] = useState("Perro");
  const [urgencia, setUrgencia] = useState("Media");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const resultado = await onAgregar({
      titulo,
      descripcion,
      categoria,
      urgencia
    });

    if (resultado) {
      setTitulo("");
      setDescripcion("");
      setCategoria("Perro");
      setUrgencia("Media");
    }
  };

  return (
    <section className="form-section" id="registro">
      <h2>Registrar nuevo rescate</h2>

      <form onSubmit={handleSubmit}>
        <label>Título del rescate</label>
        <input
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          maxLength={100}
          required
        />

        <label>Descripción</label>
        <textarea
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          maxLength={1000}
          required
        />

        <label>Categoría del animal</label>
        <select
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
        >
          <option value="Perro">Perro</option>
          <option value="Gato">Gato</option>
          <option value="Silvestre">Silvestre</option>
        </select>

        <label>Nivel de urgencia</label>
        <select
          value={urgencia}
          onChange={(e) => setUrgencia(e.target.value)}
        >
          <option value="Alta">Alta</option>
          <option value="Media">Media</option>
          <option value="Baja">Baja</option>
        </select>

        <button type="submit">
          Registrar rescate
        </button>
      </form>
    </section>
  );
}

export default RescueForm;