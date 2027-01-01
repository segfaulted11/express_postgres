import { pool } from "../../db";
import { IUser } from "./user.interface";

const createUserIntoDB = async (payLoad: IUser) => {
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
};
const getUsersFromDB = async () => {
  //getting the users data from the db
  const result = await pool.query(`
        select * from users
        `);
  return result;
};
const getUserFromDB = async (id : string) => {
    //getting a user's data from the db
    const result = await pool.query(
      `
        select * from users where id = $1
        `,
      [id],
    );
    return result;
}

const updateUserFromDB = async(id : string, payLoad : any)=>{

const { name, password, age, is_active } =payLoad;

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
    return result;
}

const deleteUserFromDB = async(id : string)=>{
    const result = await pool.query(
      `
        delete from users where id = $1
        `,
      [id],
    );
    return result;
}

export const userServices = {
  createUserIntoDB,
  getUsersFromDB,
  getUserFromDB,
  updateUserFromDB,
  deleteUserFromDB
};
