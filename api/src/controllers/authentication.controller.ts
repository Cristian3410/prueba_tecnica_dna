import { Request, Response } from "express";
import {prisma} from "../db/db";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import { SignOptions } from "jsonwebtoken";




export const authController ={
    register: async(req:Request, res:Response)=>{
        try{

            const {name, email, password, role, sedeId} = req.body
            if(!name || !email || !password ){
                return res.status(400).json({status:"Error", message: "campos incompletos"})
            }

            if(role === "OPERADOR" && !sedeId){
                return res.status(400).json({status:"Error", message:"Los operadores deben estar asociados a una sede"})
            }

            const existingUser = await prisma.user.findUnique({
                where:{email:email}
            });

            if(existingUser){
                return res.status(400).json({status:"Error", message:"El email ya está registrado"})
            };

            const salt = await bcryptjs.genSalt(10);
            const hashPassword = await bcryptjs.hash(password,salt);

            const newUser = await prisma.user.create({
                data:{
                    name,
                    email,
                    password:hashPassword,
                    role: role || "OPERADOR",
                    sedeId: sedeId || null
                },select: { 
        id: true, 
        name: true, 
        email: true, 
        role: true, 
        sedeId: true 
    }
            })

            return res.status(201).json({
                status:"ok",
                message:"usuario creado correctamente",
                redirect:"/"    
            })

            

        }catch(error){
            console.log(error);
            return res.status(500).json({ status: "Error", message: "Error interno del servidor" });
        }
    },

    login: async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;

   
      if (!email || !password) {
        return res.status(400).json({ status: "Error", message: "Campos incompletos" });
      }

      const userFound = await prisma.user.findUnique({
        where: { email: email }
      });

      if (!userFound) {
        return res.status(400).json({ status: "Error", message: "Credenciales inválidas" });
      }

 
      const isMatch = await bcryptjs.compare(password, userFound.password);
      if (!isMatch) {
        return res.status(400).json({ status: "Error", message: "Credenciales inválidas" });
      }

  
      const secret = process.env.JWT_SECRET as string;
      const expiration = process.env.JWT_EXPIRATION || "1h";

      const signOptions: SignOptions = {
        expiresIn: expiration as any
      };

      const token = jwt.sign(
        { 
          name: userFound.name, 
          email: userFound.email,
          role: userFound.role
        },
        secret,
        signOptions
      );

      const days = Number(process.env.JWT_COOKIEXRPRES) || 90;
      const cookieOption = {
        expires: new Date(Date.now() + days * 24 * 60 * 60 * 1000),
        path: "/",
        httpOnly: true, 
        secure: process.env.NODE_ENV === "production" 
      };

      res.cookie("jwt", token, cookieOption);

      
      return res.status(200).json({
  status: "ok",
  message: "Usuario logueado con éxito",
  role: userFound.role,
  redirect: userFound.role === "ADMIN" ? "/admin" : "/operador"
});

    } catch (error) {
      console.error("Error en login:", error);
      return res.status(500).json({ status: "Error", message: "Error interno del servidor" });
    }
  },

logout: async (req: Request, res: Response) => {
    try {
     
      res.clearCookie("jwt", {
        path: "/",
        httpOnly: true,
      });

      return res.status(200).json({ 
        status: "ok", 
        message: "Sesión cerrada correctamente" 
      });
      
    } catch (error) {
      console.error("Error en logout:", error);
      return res.status(500).json({ 
        status: "Error", 
        message: "Error al cerrar la sesión" 
      });
    }
  },

  getMe: async (req: any, res: any) => {
        try {
           
            return res.status(200).json(req.user);
        } catch (error) {
            console.error("Error en getMe:", error);
            return res.status(500).json({ status: "Error", message: "Error al obtener datos del usuario" });
        }
    }

  
}
