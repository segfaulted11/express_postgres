import express, { Application, Request, Response } from "express";
import { Pool } from "pg";
import config from "./config";
const app: Application = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//database
const pool = new Pool({
  connectionString:config.connection_string,
});

const initDB = async () => {
  try {
    await pool.query(`
            create table if not exists users(
            id serial primary key,
            name varchar(255),
            age int,
            email varchar(255) unique not null,
            password varchar(255) not null,
            is_active boolean default true,
            created_at timestamp default now(),
            updated_at timestamp default now()
            ) 
            `);
    console.log("database connected!");
  } catch (error) {
    console.log(error);
  }
};
initDB();

// root route
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "hello from lil jabir",
  });
});

//post route (create users)
app.post("/api/v1/users", async (req: Request, res: Response) => {
  try {
    //getting the data client provided
    const { name, email, password, age } = req.body;

    //inserting data into the database
    const result = await pool.query(
      `
        insert into users(name,email,password,age) values ($1,$2,$3,$4) returning *
        `,
      [name, email, password, age],
    );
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
});

//get (get all users) route
app.get("/api/v1/users", async (req: Request, res: Response) => {
  try {
    //getting the users data from the db
    const result = await pool.query(`
        select * from users
        `);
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
});

//get (get a user) route
app.get("/api/v1/users/:id", async (req: Request, res: Response) => {
  try {
    //get the user's id
    const { id } = req.params;
    //getting a user's data from the db
    const result = await pool.query(
      `
        select * from users where id = $1
        `,
      [id],
    );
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
});

//update (update a user's data) route
app.put("/api/v1/users/:id", async (req: Request, res: Response) => {
  try {
    // Get the id
    const { id } = req.params;

    // Get the updateable fields
    const { name, password, age, is_active } = req.body;

    //get the user's updated data
    const result = await pool.query(
      `
      UPDATE users
      SET
        name = COALESCE($1, name),
        password = COALESCE($2, password),
        age = COALESCE($3, age),
        is_active = COALESCE($4, is_active)
      WHERE id = $5
      RETURNING *
      `,
      [name ?? null, password ?? null, age ?? null, is_active ?? null, id],
    );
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
});

//delete (delete a user's data) route
app.delete("/api/v1/users/:id", async (req: Request, res: Response) => {
  try {
    // Get the id
    const { id } = req.params;

    const result = await pool.query(
      `
        delete from users where id = $1
        `,
      [id],
    );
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
});

// Start server
app.listen(config.port, () => {
  console.log(`Server running at http://localhost:${config.port}`);
});
