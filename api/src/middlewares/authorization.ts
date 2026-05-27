import jwt from "jsonwebtoken";
import { prisma } from "../db/db";


export const verificarAcceso = (rolesPermitidos: string[] = []) => {
  return async (req: any, res: any, next: any) => {
    try {
      const token = req.cookies.jwt;
      if (!token) {
        return res.status(401).json({ status: "Error", message: "No autorizado" });
      }

      const decodificada = jwt.verify(token, process.env.JWT_SECRET as string) as any;
      const userFound = await prisma.user.findUnique({
        where: { email: decodificada.email }
      });

      if (!userFound) {
        return res.status(401).json({ status: "Error", message: "Usuario no encontrado" });
      }

      if (rolesPermitidos.length > 0 && !rolesPermitidos.includes(userFound.role)) {
        return res.status(403).json({ status: "Error", message: "Acceso denegado" });
      }

      req.user = userFound;
      next();
    } catch (error) {
      return res.status(401).json({ status: "Error", message: "Token inválido" });
    }
  };
};

export const soloPublico = async (req: any, res: any, next: any) => {
  const token = req.cookies.jwt;
  if (!token) return next();
  return res.status(403).json({ status: "Error", message: "Ya has iniciado sesión" });
};