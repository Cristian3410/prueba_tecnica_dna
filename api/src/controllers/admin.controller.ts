import { Request, Response } from "express";
import { prisma } from "../db/db";

export const adminController = {

  getAllUsers: async (req: Request, res: Response) => {
    try {
      const users = await prisma.user.findMany({
        select: { id: true, name: true, email: true, role: true, sedeId: true }
      });
      return res.status(200).json(users);
    } catch (error) {
      return res.status(500).json({ message: "Error al obtener usuarios" });
    }
  },


  deleteUser: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      
 
      const userId = Array.isArray(id) ? id[0] : id;

      if (!userId) {
        return res.status(400).json({ message: "ID de usuario requerido" });
      }

      await prisma.user.delete({ where: { id: userId } });
      
      return res.status(200).json({ message: "Usuario eliminado con éxito" });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Error al eliminar usuario" });
    }
  },


  createSede: async (req: Request, res: Response) => {
    try {
      const { nombre, ciudad, direccion } = req.body;
      
      const newSede = await prisma.sede.create({
        data: {
          nombre,
          ciudad,
          direccion
        }
      });
      return res.status(201).json(newSede);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Error al crear sede" });
    }
  },

  
  getAllSedes: async (req: Request, res: Response) => {
    try {
      const sedes = await prisma.sede.findMany();
      return res.status(200).json(sedes);
    } catch (error) {
      return res.status(500).json({ message: "Error al obtener sedes" });
    }
  }
};