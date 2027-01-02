import express, { Application, Request, Response } from "express";
import { initDB } from "./db";
import { userRoute } from "./modules/users/user.routes";
import { profileRoute } from "./modules/profile/profile.routes";
const app: Application = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//calling the database
initDB();

// root endpoint
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "hello from lil jabir",
  });
});

//users enpoint
app.use("/api/v1/users", userRoute);

//profile endpoint
app.use("/api/v1/profile",profileRoute);

export default app;
