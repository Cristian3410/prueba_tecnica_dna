import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { verifyAuth } from "../api/api";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    verifyAuth()
      .then((data) => setUser(data))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Cargando...</div>;


  if (!user) return <Navigate to="/login" replace />;

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to={user.role === "ADMIN" ? "/admin" : "/operador"} replace />;
  }

  return children;
};

export default ProtectedRoute;