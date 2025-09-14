import { Link } from "react-router-dom";

function TareasPage({ tareas, cargando }) {
  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">📌 Lista de Tareas</h2>

      {cargando ? (
        <div className="text-center">
          <div className="spinner-border text-primary" role="status"></div>
          <p className="mt-2">Cargando tareas...</p>
        </div>
      ) : tareas.length === 0 ? (
        <p className="text-center">No hay tareas disponibles.</p>
      ) : (
        <div className="row">
          {tareas.map((tarea) => (
            <div className="col-md-4 mb-3" key={tarea.id}>
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <h5 className="card-title">{tarea.titulo}</h5>
                  <p className="card-text">{tarea.descripcion}</p>
                  <Link
                    to={`/tarea/${tarea.id}`}
                    className="btn btn-outline-primary btn-sm"
                  >
                    Ver detalles
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TareasPage;
