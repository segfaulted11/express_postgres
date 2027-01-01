import { pool } from "../../db";
import { IUser } from "./user.interface";

const createUserIntoDB = async(payLoad:IUser)=>{
 //getting the data client provided
    const { name, email, password, age } = payLoad;

    //inserting data into the database
    const result = await pool.query(
      `
        insert into users(name,email,password,age) values ($1,$2,$3,$4) returning *
        `,
      [name, email, password, age],
    );
    return result;
}

export const userServices ={
    createUserIntoDB
} 