import { Pool } from "pg";
import config from "../config";

//database
export const pool = new Pool({
  connectionString:config.connection_string,
});

export const initDB = async () => {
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