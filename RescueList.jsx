function RescueList({ rescates, onEliminar, onActualizar }) {
  return (
    <section className="list-section" id="casos">
      <h2>Listado de casos de rescate</h2>

      {rescates.length === 0 ? (
        <p>No hay rescates registrados.</p>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Título</th>
                <th>Categoría</th>
                <th>Urgencia</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {rescates.map((rescate) => (
                <tr key={rescate._id}>
                  <td>{rescate.titulo}</td>
                  <td>{rescate.categoria}</td>
                  <td>{rescate.urgencia}</td>

                  <td>
                    <select
                      value={rescate.estado}
                      onChange={(e) =>
                        onActualizar(rescate._id, e.target.value)
                      }
                    >
                      <option value="Rescatado">Rescatado</option>
                      <option value="En Tratamiento">En Tratamiento</option>
                      <option value="En Adopción">En Adopción</option>
                      <option value="Adoptado">Adoptado</option>
                    </select>
                  </td>

                  <td>
                    <button
                      type="button"
                      onClick={() => onEliminar(rescate._id)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default RescueList;