import { Request, Response } from "express";
import { profileServices } from "./profile.services";
const createProfile = async (req: Request, res: Response) => {
  try {
    const reqBody = req.body;
    const result = await profileServices.createProfileIntroDB(reqBody);
    res.status(500).json({
      success: true,
      message: "profile created!",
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
export const profileControllers = {
  createProfile,
};
