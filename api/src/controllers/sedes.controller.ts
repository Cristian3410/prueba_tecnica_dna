import { Request, Response } from "express";
import { prisma } from "../db/db";

export const sedesController = {
    getSedes: async (req: Request, res: Response) => {
        try {
            const sedes = await prisma.sede.findMany({
                select: { id: true, nombre: true },
                orderBy: { nombre: "asc" }
            });
            return res.status(200).json(sedes);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ status: "Error", message: "Error al obtener sedes" });
        }
    }
};