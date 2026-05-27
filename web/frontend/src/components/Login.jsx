import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/api.js";

const Login = () => {
  const { register, handleSubmit } = useForm();
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      setMessage("");
      
 
      const response = await loginUser(data);

  
      if (!response || !response.role) {
        throw new Error("Respuesta del servidor inválida: no se encontró el rol.");
      }
      

      localStorage.setItem("role", response.role);
      
      if (response.role === "ADMIN") {
        navigate("/admin");
      } else {
        navigate("/operador");
      }
    } catch (err) {
      console.error("Error capturado:", err.message);
      setMessage(err.message || "Error al intentar iniciar sesión. Revisa la consola.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="login-form">
      <h2>Iniciar Sesión</h2>
      <input type="email" {...register("email", { required: true })} placeholder="Correo" />
      <input type="password" {...register("password", { required: true })} placeholder="Contraseña" />
      <button type="submit">Ingresar</button>
      {message && <p style={{ color: "red", marginTop: "10px" }}>{message}</p>}
    </form>
  );
};

export default Login;