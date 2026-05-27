import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "../api/api.js";
import { 
  getEstudiantes, 
  createEstudiante, 
  updateEstudiante, 
  deleteEstudiante,
  getMiSede 
} from "../api/api.operator.js";

const Operador = () => {
  const navigate = useNavigate();
  const [view, setView] = useState("estudiantes");
  const [estudiantes, setEstudiantes] = useState([]);
  const [miSede, setMiSede] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [estudianteEditando, setEstudianteEditando] = useState(null); 
  const [formData, setFormData] = useState({
    nombreCompleto: "", email: "", telefono: "", documento: "", programa: ""
  });

  const cargarEstudiantes = async () => {
    try {
      const data = await getEstudiantes();
      setEstudiantes(data);
    } catch (err) {
      console.error("Error al cargar:", err);
    }
  };

  const cargarSede = async () => {
    try {
      const data = await getMiSede();
      setMiSede(data);
    } catch (err) {
      alert("Error al cargar sede");
    }
  };

  useEffect(() => {
    if (view === "estudiantes") cargarEstudiantes();
    if (view === "sedes") cargarSede();
  }, [view]);

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await createEstudiante(formData);
      alert("Registrado exitosamente");
      setFormData({ nombreCompleto: "", email: "", telefono: "", documento: "", programa: "" });
      setShowForm(false);
      cargarEstudiantes();
    } catch (err) {
      alert(err.message);
    }
  };

  const guardarEdicion = async (e) => {
    e.preventDefault();
    try {
      await updateEstudiante(estudianteEditando.id, estudianteEditando);
      alert("Actualizado correctamente");
      setEstudianteEditando(null);
      cargarEstudiantes();
    } catch (err) {
      alert("Error al actualizar: " + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Seguro que deseas eliminar a este estudiante?")) {
      try {
        await deleteEstudiante(id);
        cargarEstudiantes();
      } catch (err) {
        alert("Error al eliminar");
      }
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <aside style={{ width: "250px", background: "#2c3e50", color: "#fff", padding: "20px" }}>
        <h2>Panel Operador</h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li onClick={() => setView("estudiantes")} style={{ cursor: "pointer", marginBottom: "15px" }}>Gestionar Estudiantes</li>
          <li onClick={() => setView("sedes")} style={{ cursor: "pointer", marginBottom: "15px" }}>Ver mi Sede</li>
        </ul>
        <button onClick={async () => { await logoutUser(); navigate("/login"); }} style={{ background: "red", color: "white", marginTop: "20px" }}>Cerrar Sesión</button>
      </aside>

      <main style={{ flex: 1, padding: "20px" }}>
        {view === "estudiantes" && (
          <div>
            <h2>Gestión de Estudiantes</h2>
          
            {estudianteEditando && (
              <form onSubmit={guardarEdicion} style={{ background: "#d1ecf1", padding: "15px", marginBottom: "20px" }}>
                <h3>Editando: {estudianteEditando.nombreCompleto}</h3>
                <input value={estudianteEditando.nombreCompleto} onChange={(e) => setEstudianteEditando({...estudianteEditando, nombreCompleto: e.target.value})} placeholder="Nombre" />
                <input value={estudianteEditando.email} onChange={(e) => setEstudianteEditando({...estudianteEditando, email: e.target.value})} placeholder="Email" />
                <input value={estudianteEditando.telefono} onChange={(e) => setEstudianteEditando({...estudianteEditando, telefono: e.target.value})} placeholder="Teléfono" />
                <input value={estudianteEditando.documento} onChange={(e) => setEstudianteEditando({...estudianteEditando, documento: e.target.value})} placeholder="Documento" />
                <input value={estudianteEditando.programa} onChange={(e) => setEstudianteEditando({...estudianteEditando, programa: e.target.value})} placeholder="Programa" />
                <button type="submit">Guardar Cambios</button>
                <button type="button" onClick={() => setEstudianteEditando(null)}>Cancelar</button>
              </form>
            )}

            <button onClick={() => setShowForm(!showForm)} style={{ marginBottom: "20px" }}>{showForm ? "Cancelar" : "+ Nuevo Estudiante"}</button>

            {showForm && (
              <form onSubmit={handleRegister} style={{ background: "#f4f4f4", padding: "15px", marginBottom: "20px" }}>
                <input placeholder="Nombre" required onChange={(e) => setFormData({...formData, nombreCompleto: e.target.value})} />
                <input placeholder="Email" required onChange={(e) => setFormData({...formData, email: e.target.value})} />
                <input placeholder="Teléfono" onChange={(e) => setFormData({...formData, telefono: e.target.value})} />
                <input placeholder="Documento" required onChange={(e) => setFormData({...formData, documento: e.target.value})} />
                <input placeholder="Programa" onChange={(e) => setFormData({...formData, programa: e.target.value})} />
                <button type="submit">Guardar</button>
              </form>
            )}

            <table border="1" style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead><tr><th>Nombre</th><th>Email</th><th>Documento</th><th>Acciones</th></tr></thead>
              <tbody>
                {estudiantes.map((est) => (
                  <tr key={est.id}>
                    <td>{est.nombreCompleto}</td>
                    <td>{est.email}</td>
                    <td>{est.documento}</td>
                    <td>
                      <button onClick={() => setEstudianteEditando(est)}>Editar</button>
                      <button onClick={() => handleDelete(est.id)} style={{ background: "red", color: "white" }}>Eliminar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {view === "sedes" && miSede && (
          <div>
            <h2>Información de mi Sede</h2>
            <p><strong>Nombre:</strong> {miSede.nombre}</p>
            <p><strong>Ciudad:</strong> {miSede.ciudad}</p>
            <p><strong>Dirección:</strong> {miSede.direccion}</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Operador;