import { pool } from "../../db";

const createProfileIntroDB = async(payLoad : any)=>{
    const {user_id,bio,address,phone,gender} = payLoad;
  const result = await pool.query(
    `
        insert into profile(user_id,bio,address,phone,gender) values ($1,$2,$3,$4,$5) returning *
        `,
    [user_id,bio,address,phone,gender],
  );
  return result;
}
export const profileServices ={
    createProfileIntroDB,
}