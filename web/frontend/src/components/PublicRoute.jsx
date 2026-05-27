import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { verifyAuth } from "../api/api";

const PublicRoute = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    verifyAuth()
      .then((data) => setUser(data))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Cargando...</div>;
  if (user) {
    return <Navigate to={user.role === "ADMIN" ? "/admin" : "/operador"} replace />;
  }

  return children;
};

export default PublicRoute;