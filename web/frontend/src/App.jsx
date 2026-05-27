import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";
import Login from "./components/Login";
import Admin from "./components/Admin";
import Operador from "./components/Operador";
import Register from "./components/Register"; 

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        } />
        
     
        <Route path="/admin" element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <Admin />
          </ProtectedRoute>
        } />

        <Route path="/operador" element={
          <ProtectedRoute allowedRoles={["ADMIN", "OPERADOR"]}>
            <Operador />
          </ProtectedRoute>
        } />

    
        <Route path="/register" element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <Register />
          </ProtectedRoute>
        } />

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;