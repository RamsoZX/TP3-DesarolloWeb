import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import TareasPage from "./pages/TareasPage";
import CrearTareaPage from "./pages/CrearTareaPage";
import TareaDetallePage from "./pages/TareaDetallePage";
import { useState, useEffect } from "react";

function App() {
  const [tareas, setTareas] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    // Tareas predefinidas
    setTimeout(() => {
      setTareas([
        { id: 1, titulo: "Estudiar React", descripcion: "Repasar hooks y router." },
        { id: 2, titulo: "Hacer ejercicio", descripcion: "Salir a correr 30 minutos." },
        { id: 3, titulo: "Leer un libro", descripcion: "Avanzar con el capítulo 3." },
      ]);
      setCargando(false);
    }, 1000);
  }, []);

  // Función para agregar nueva tarea
  const agregarTarea = (nuevaTarea) => {
    const id = tareas.length + 1;
    setTareas([...tareas, { id, ...nuevaTarea }]);
  };

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/tareas"
          element={<TareasPage tareas={tareas} cargando={cargando} />}
        />
        <Route
          path="/crear"
          element={<CrearTareaPage onAgregarTarea={agregarTarea} />}
        />
        <Route path="/tarea/:id" element={<TareaDetallePage tareas={tareas} />} />
      </Routes>
    </>
  );
}

export default App;
