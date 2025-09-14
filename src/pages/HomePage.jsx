function HomePage() {
  return (
    <div className="container d-flex align-items-center justify-content-center vh-100">
      <div className="p-5 bg-light rounded-3 shadow text-center w-75">
        <h1 className="display-4 fw-bold mb-3">
          <i className="bi bi-check2-circle text-primary me-2"></i>
          Bienvenido al Gestor de Tareas
        </h1>
        <p className="fs-5 text-muted">
          Organiza tus tareas de manera simple, rápida y eficiente 🚀
        </p>
        <a href="/crear" className="btn btn-outline-primary btn-lg px-4 mt-3">
          <i className="bi bi-plus-circle me-2"></i> Crear una nueva tarea
        </a>
      </div>
    </div>
  );
}

export default HomePage;
