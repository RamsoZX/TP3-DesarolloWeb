import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

function CrearTareaPage({ onAgregarTarea }) {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    onAgregarTarea({ titulo: data.titulo, descripcion: data.descripcion });
    navigate("/tareas"); // redirige a la lista de tareas
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">📝 Crear Nueva Tarea</h2>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="col-md-6 mx-auto border p-4 rounded shadow-sm bg-light"
      >
        <div className="mb-3">
          <label className="form-label">Título de la tarea</label>
          <input
            type="text"
            className="form-control"
            {...register("titulo", { required: true })}
          />
          {errors.titulo && (
            <span className="text-danger">Este campo es obligatorio.</span>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label">Descripción</label>
          <textarea
            className="form-control"
            rows="3"
            {...register("descripcion", { required: true })}
          ></textarea>
          {errors.descripcion && (
            <span className="text-danger">Este campo es obligatorio.</span>
          )}
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Crear Tarea
        </button>
      </form>
    </div>
  );
}

export default CrearTareaPage;
