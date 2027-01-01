import express, { Application, Request, Response } from "express";
import { initDB, pool } from "./db";
import { userRoute } from "./modules/users/user.routes";
const app: Application = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//calling the database
initDB();

// root route
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "hello from lil jabir",
  });
});

//users route
app.use("/api/v1/users", userRoute);


export default app;
