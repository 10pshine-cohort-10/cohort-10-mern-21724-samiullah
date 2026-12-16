import {getPool} from "../config/db.js";
import logger from "../config/logger.js";

export const findUserByEmail = async (email) => {
  const query =
    "SELECT id, name, email, password_hash FROM users WHERE email=?";
  try {
    const [rows] = await getPool().execute(query, [email]);
    logger.info("User by Email fetched sucessfully");
    return rows[0] ?? null;
  } catch (err) {
    logger.error(`FAILED TO FETCH USER BY EMAIL: ${err.message}`);
    throw err;
  }
};

export const findUserById = async (id) => {
  const query = "SELECT id , name, email, created_at FROM users WHERE id=?";
  try {
    const [rows] = await getPool().execute(query, [id]);
    logger.info("User by Id fetched successfully");
    return rows[0] ?? null;
  } catch (err) {
    logger.error(`FAILED TO FETCH USER BY ID: ${err.message}`);
    throw err;
  }
};

export const createUser = async ({ name, email, passwordHash }) => {
  const query = "INSERT INTO users(name, email, password_hash)VALUES(?,?,?)";
  try {
    const [result] = await getPool().execute(query, [name, email, passwordHash]);
    logger.info("User created successfully");
    return result.insertId;
  } catch (err) {
    logger.error(`FAILED TO CREATE USER: ${err.message}`);
    throw err;
  }
};
