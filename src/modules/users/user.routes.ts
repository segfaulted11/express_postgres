import { Router } from "express";
import { userControllers } from "./user.controllers";

const router = Router();

//post route (create users)
router.post("/", userControllers.createUser);

//get (get all users) route
router.get("/", userControllers.getUsers);

//get (get a user) route
router.get("/:id", userControllers.getUser);

//update (update a user's data) route
router.put("/:id",userControllers.updateUser);

//delete (delete a user's data) route
router.delete("/:id", userControllers.deleteUser);

export const userRoute = router;