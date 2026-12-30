import { getPool } from "../config/db.js";
import customError from "../utils/customError.js";

export const findNoteById = async (noteId) => {
  try {
    const sql =
      "SELECT id, user_id, title, content, created_at, updated_at FROM notes WHERE id = ?";
    const [rows] = await getPool().execute(sql, [noteId]);
    return rows[0] ?? null;
  } catch (err) {
    throw err;
  }
};

export const updateNoteById = async ({ noteId, userId, title, content }) => {
  try {
    const sql = "UPDATE notes SET title = ?, content = ? WHERE id = ? AND user_id = ?";
     const [result]  = await getPool().execute(sql, [title, content, noteId, userId]);
    return result.affectedRows;
  } catch (err) {
    throw err;
  }
};

export const deleteNoteById = async (noteId, userId) => {
  try {
    const sql = "DELETE FROM notes WHERE id = ? AND user_id = ?";
     const [result]  = await getPool().execute(sql, [noteId, userId]);
    return result.affectedRows;
  } catch (err) {
    throw err;
  }
};

export const findNotesByUserId = async (userId) => {
  try {
    const sql =
      "SELECT id, user_id, title, content, created_at, updated_at FROM notes WHERE user_id = ? ORDER BY updated_at DESC";
    const [rows] = await getPool().execute(sql, [userId]);
    return rows ?? null;
  } catch (err) {
    throw err;
  }
};

export const createNote = async ({ userId, title, content }) => {
  try {
    const sql = "INSERT INTO notes (user_id, title, content) VALUES (?, ?, ?)";
    const [result] = await getPool().execute(sql, [userId, title, content]);
    return result.insertId;
  } catch (err) {
    throw err;
  }
};
