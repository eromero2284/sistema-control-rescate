function Dashboard({ rescates }) {
  const total = rescates.length;

  const rescatados = rescates.filter(
    (r) => r.estado === "Rescatado"
  ).length;

  const tratamiento = rescates.filter(
    (r) => r.estado === "En Tratamiento"
  ).length;

  const adopcion = rescates.filter(
    (r) => r.estado === "En Adopción"
  ).length;

  return (
    <section className="dashboard" id="inicio">
      <h2>Panel de control</h2>
      <p>Resumen general de los rescates de animales.</p>

      <div className="stats">
        <div className="stat-card">
          <h3>Total de rescates</h3>
          <strong>{total}</strong>
        </div>

        <div className="stat-card">
          <h3>Rescatados</h3>
          <strong>{rescatados}</strong>
        </div>

        <div className="stat-card">
          <h3>En tratamiento</h3>
          <strong>{tratamiento}</strong>
        </div>

        <div className="stat-card">
          <h3>En adopción</h3>
          <strong>{adopcion}</strong>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;