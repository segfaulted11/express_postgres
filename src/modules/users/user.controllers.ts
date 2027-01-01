import { Request, Response } from "express";
import { userServices } from "./user.services";

const createUser = async (req: Request, res: Response) => {
  try {
    const reqBody = req.body;

    const result = await userServices.createUserIntoDB(reqBody);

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

const getUsers = async (req: Request, res: Response) => {
  try {
    const result  = await userServices.getUsersFromDB();
    res.status(200).json({
      success: true,
      message: "users retrieved!",
      data: result.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
}

const getUser = async (req: Request, res: Response) => {
  try {
    //get the user's id
    const { id } = req.params;

    const result = await userServices.getUserFromDB(id as string);

    //check if user exists
    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found!",
      });
    }
    res.status(200).json({
      success: true,
      message: "user retrieved!",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
}

const updateUser =  async (req: Request, res: Response) => {
  try {
    // Get the id
    const { id } = req.params;

    const reqBody = req.body;

const result = await userServices.updateUserFromDB(id as string, reqBody)

    //check if user exists
    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found!",
      });
    }

    res.status(200).json({
      success: true,
      message: "User updated!",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
}

const deleteUser =async (req: Request, res: Response) => {
  try {
    // Get the id
    const { id } = req.params;

    const result = await userServices.deleteUserFromDB(id);

    //check if user exists
    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found!",
      });
    }
    res.status(200).json({
      success: true,
      message: "User deleted!",
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
}

export const userControllers = {
  createUser,
  getUsers,
  getUser,
  updateUser,
  deleteUser
};
