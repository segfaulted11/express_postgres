
import { Request, Response } from "express";
import { userServices } from "./user.services";

const createUser = async (req: Request, res: Response) => {
  try {
   const reqBody = req.body;

    const result = await userServices.createUserIntoDB(reqBody)

    res.status(201).json({
      success: true,
      message: "user created!",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

export const userControllers ={
    createUser
} 