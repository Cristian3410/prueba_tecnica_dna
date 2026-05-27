import { Request, Response } from "express";
import { prisma } from "../db/db";

export const operadorController = {
  

  getEstudiantesPorSede: async (req: Request, res: Response) => {
    try {
      const user = (req as any).user;
      
      if (!user.sedeId) {
        return res.status(403).json({ message: "No tienes una sede asignada" });
      }

      const estudiantes = await prisma.estudiante.findMany({
        where: { sedeId: user.sedeId }
      });

      return res.status(200).json(estudiantes);
    } catch (error) {
      return res.status(500).json({ message: "Error al obtener estudiantes" });
    }
  },

  
  createEstudiante: async (req: Request, res: Response) => {
    try {
      const user = (req as any).user; 

      if (!user.sedeId) {
        return res.status(403).json({ message: "Acceso denegado: Usuario sin sede" });
      }

      const { nombreCompleto, email, telefono, documento, programa } = req.body;

      if (!nombreCompleto || !email || !documento) {
        return res.status(400).json({ message: "Faltan campos obligatorios" });
      }

      const newEstudiante = await prisma.estudiante.create({
        data: {
          nombreCompleto,
          email,
          telefono,
          documento,
          programa,
          sedeId: user.sedeId 
        }
      });

      return res.status(201).json(newEstudiante);
    } catch (error) {
      return res.status(500).json({ message: "Error al registrar estudiante" });
    }
  },


  updateEstudiante: async (req: Request, res: Response) => {
    try {
      const id = req.params.id as string; 
      const user = (req as any).user;
      
     
      const estudianteExistente = await prisma.estudiante.findFirst({
        where: { id: id, sedeId: user.sedeId }
      });

      if (!estudianteExistente) {
        return res.status(404).json({ message: "Estudiante no encontrado o no pertenece a tu sede" });
      }

      const updatedEstudiante = await prisma.estudiante.update({
        where: { id: id },
        data: req.body
      });

      return res.status(200).json(updatedEstudiante);
    } catch (error) {
      return res.status(500).json({ message: "Error al actualizar estudiante" });
    }
  },

  deleteEstudiante: async (req: Request, res: Response) => {
    try {
      const id = req.params.id as string;
      const user = (req as any).user;

      const estudianteExistente = await prisma.estudiante.findFirst({
        where: { id: id, sedeId: user.sedeId }
      });

      if (!estudianteExistente) {
        return res.status(404).json({ message: "Estudiante no encontrado o no pertenece a tu sede" });
      }

      await prisma.estudiante.delete({
        where: { id: id }
      });

      return res.status(204).send();
    } catch (error) {
      return res.status(500).json({ message: "Error al eliminar estudiante" });
    }
  },

  getMiSede: async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    if (!user.sedeId) return res.status(404).json({ message: "Sede no encontrada" });

    const sede = await prisma.sede.findUnique({
      where: { id: user.sedeId }
    });
    return res.status(200).json(sede);
  } catch (error) {
    return res.status(500).json({ message: "Error al obtener sede" });
  }
},
};