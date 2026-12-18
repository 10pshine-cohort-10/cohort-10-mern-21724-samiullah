import { getPool } from '../config/db.js';
import customError from '../utils/customError.js';

export const findUserByEmail = async (email) => {
  try {
    const sql = 'SELECT id, name, email, password_hash FROM users WHERE email = ?';
    const [rows] = await getPool().execute(sql, [email]);
    return rows[0] ?? null;
  } catch (err) {
    throw err;
  }
};

export const findUserById = async (id) => {
  try {
    const sql = 'SELECT id, name, email, created_at FROM users WHERE id = ?';
    const [rows] = await getPool().execute(sql, [id]);
    return rows[0] ?? null;
  } catch (err) {
    throw err;
  }
};

export const createUser = async ({ name, email, passwordHash }) => {
  try {
    const sql = 'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)';
    const [result] = await getPool().execute(sql, [name, email, passwordHash]);
    return result.insertId;
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      throw new customError('Email already exists', 409);
    }
    throw err;
  }
};