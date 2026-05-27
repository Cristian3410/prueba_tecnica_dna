import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "../api/api.js"; 
import { getAllUsers, deleteUser, createSede, getAllSedes, updateUser } from "../api/apiAdmin.js";

const Admin = () => {
  const navigate = useNavigate();
  const [view, setView] = useState("usuarios");
  const [users, setUsers] = useState([]);
  const [sedes, setSedes] = useState([]);
  const [userEditando, setUserEditando] = useState(null);
  const [sedeForm, setSedeForm] = useState({ nombre: "", ciudad: "", direccion: "" });

  const fetchData = async () => {
    try {
      const [usersData, sedesData] = await Promise.all([getAllUsers(), getAllSedes()]);
      setUsers(usersData);
      setSedes(sedesData);
    } catch (error) {
      console.error("Error al cargar datos:", error);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleDeleteUser = async (id) => {
    if (window.confirm("¿Seguro que deseas eliminar este usuario?")) {
      await deleteUser(id);
      fetchData();
    }
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    try {
      await updateUsuario(userEditando.id, userEditando); 
      alert("Usuario actualizado");
      setUserEditando(null);
      fetchData();
    } catch (err) {
      alert("Error al actualizar");
    }
  };

  const handleCreateSede = async (e) => {
    e.preventDefault();
    await createSede(sedeForm);
    setSedeForm({ nombre: "", ciudad: "", direccion: "" }); 
    fetchData();
  };

  return (
    <div className="layout-container" style={{ display: "flex", height: "100vh" }}>
      <aside className="sidebar" style={{ width: "250px", background: "#2c3e50", color: "#fff", padding: "20px" }}>
        <h2>Panel Admin</h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li onClick={() => setView("usuarios")} style={{ cursor: "pointer", padding: "10px 0" }}>Gestionar Usuarios</li>
          <li onClick={() => setView("sedes")} style={{ cursor: "pointer", padding: "10px 0" }}>Gestionar Sedes</li>
          {/* BOTÓN NUEVO: Ir a registrar usuario */}
          <li onClick={() => navigate("/register")} style={{ cursor: "pointer", padding: "10px 0", color: "#3498db" }}>+ Registrar Nuevo Usuario</li>
        </ul>
        <button className="btn-danger" onClick={async () => { await logoutUser(); navigate("/login"); }}>Cerrar Sesión</button>
      </aside>

      <main className="main-content" style={{ flex: 1, padding: "20px" }}>
        {view === "usuarios" && (
          <div className="card">
            <h1>Usuarios Registrados</h1>
            {userEditando && (
              <form onSubmit={handleUpdateUser} className="form-group" style={{ marginBottom: "20px", background: "#f9f9f9", padding: "10px" }}>
                <h3>Editando: {userEditando.name}</h3>
                <input value={userEditando.name} onChange={e => setUserEditando({...userEditando, name: e.target.value})} />
                <button type="submit" className="btn-primary">Guardar Cambios</button>
                <button type="button" onClick={() => setUserEditando(null)}>Cancelar</button>
              </form>
            )}
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead><tr><th>Nombre</th><th>Email</th><th>Rol</th><th>Acciones</th></tr></thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id} style={{ borderBottom: "1px solid #ddd" }}>
                    <td>{u.name}</td><td>{u.email}</td><td>{u.role}</td>
                    <td>
                      <button onClick={() => setUserEditando(u)}>Editar</button>
                      <button onClick={() => handleDeleteUser(u.id)}>Eliminar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {view === "sedes" && (
          <div className="card">
            <h1>Gestión de Sedes</h1>
            <form onSubmit={handleCreateSede} className="form-group">
              <input placeholder="Nombre" value={sedeForm.nombre} required onChange={e => setSedeForm({...sedeForm, nombre: e.target.value})} />
              <input placeholder="Ciudad" value={sedeForm.ciudad} required onChange={e => setSedeForm({...sedeForm, ciudad: e.target.value})} />
              <input placeholder="Dirección" value={sedeForm.direccion} required onChange={e => setSedeForm({...sedeForm, direccion: e.target.value})} />
              <button type="submit">Registrar Sede</button>
            </form>
            <table style={{ width: "100%", marginTop: "20px" }}>
              <thead><tr><th>Nombre</th><th>Ciudad</th><th>Dirección</th></tr></thead>
              <tbody>
                {sedes.map(s => (
                  <tr key={s.id}><td>{s.nombre}</td><td>{s.ciudad}</td><td>{s.direccion}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
};

export default Admin;