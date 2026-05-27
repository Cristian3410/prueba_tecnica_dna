import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom"; 
import { registerUser, getSedes } from "../api/api.js"; 

const Register = () => {
    const { register, handleSubmit, watch, reset } = useForm();
    const [message, setMessage] = useState("");
    const [sedes, setSedes] = useState([]);
    const [loading, setLoading] = useState(true);
    
    const navigate = useNavigate();
    const selectedRole = watch("role");

    useEffect(() => {
        const loadSedes = async () => {
            try {
                const data = await getSedes();
                setSedes(data);
            } catch (err) {
                setMessage("Error al cargar sedes");
            } finally {
                setLoading(false);
            }
        };
        loadSedes();
    }, []);

    const onSubmit = async (data) => {
        try {
            setMessage("");
            await registerUser(data);
            navigate("/admin", { replace: true }); 
        } catch (err) {
            setMessage(err.message || "Error al registrar");
        }
    };

    if (loading) return <div>Cargando...</div>;

    return (
        <div className="login-container">
            <form onSubmit={handleSubmit(onSubmit)}>
                <h2>Registrar Usuario</h2>
                <input {...register("name", { required: true })} placeholder="Nombre" />
                <input {...register("email", { required: true })} placeholder="Email" />
                <input {...register("password", { required: true, minLength: 6 })} type="password" placeholder="Contraseña" />
                
                <select {...register("role", { required: true })}>
                    <option value="OPERADOR">Operador</option>
                    <option value="ADMIN">Administrador</option>
                </select>

                {selectedRole === "OPERADOR" && (
                    <select {...register("sedeId", { required: true })}>
                        <option value="">Seleccione una sede</option>
                        {sedes.map((sede) => (
                            <option key={sede.id} value={sede.id}>{sede.nombre}</option>
                        ))}
                    </select>
                )}
                
                <button type="submit">Registrar</button>
                <button type="button" onClick={() => navigate("/admin", { replace: true })}>Cancelar</button>
                {message && <p style={{ color: "red" }}>{message}</p>}
            </form>
        </div>
    );
};

export default Register;