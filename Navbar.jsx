function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        🐾 Sistema de Rescate
      </div>

      <div className="nav-links">
        <a href="#inicio">Inicio</a>
        <a href="#registro">Registrar rescate</a>
        <a href="#casos">Casos registrados</a>
      </div>
    </nav>
  );
}

export default Navbar;