import { useParams, Link } from "react-router-dom";

function TareaDetallePage({ tareas }) {
  const { id } = useParams();
  const tarea = tareas.find((t) => t.id === parseInt(id));

  if (!tarea) {
    return (
      <div className="container mt-5 text-center">
        <h2 className="text-danger">⚠️ Tarea no encontrada</h2>
        <Link to="/tareas" className="btn btn-secondary mt-3">
          Volver a la lista
        </Link>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h2 className="card-title mb-3">📋 {tarea.titulo}</h2>
        <p className="card-text fs-5">{tarea.descripcion}</p>

        <div className="mt-4">
          <Link to="/tareas" className="btn btn-outline-primary">
            🔙 Volver a la lista
          </Link>
        </div>
      </div>
    </div>
  );
}

export default TareaDetallePage;
