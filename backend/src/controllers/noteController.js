import {
  createNote,
  getNotes,
  getNoteById,
  updateNote,
  deleteNote,
} from '../services/noteService.js';
import customError from '../utils/customError.js';
import logger from '../config/logger.js';

function parseNoteId(rawId) {
  if (!/^\d+$/.test(String(rawId ?? ''))) {
    throw new customError('Invalid note ID', 400);
  }

  const noteId = Number(rawId);
  if (!Number.isSafeInteger(noteId) || noteId <= 0) {
    throw new customError('Invalid note ID', 400);
  }

  return noteId;
}

export const create = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { title, content } = req.body ?? {};

    const note = await createNote(userId, title, content );

    logger.info({ userId, noteId: note?.id }, 'Note created');

    return res.status(201).json({
      success: true,
      message: 'Note created successfully',
      data: note,
    });
  } catch (err) {
    next(err);
  }
};

export const getAll = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const notes = await getNotes(userId);

    logger.info({ userId, count: notes.length }, 'Notes fetched');

    return res.status(200).json({
      success: true,
      data: notes,
    });
  } catch (err) {
    next(err);
  }
};

export const getOne = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const noteId = parseNoteId(req.params.id);

    const note = await getNoteById(noteId, userId);

    logger.info({ userId, noteId }, 'Note fetched');

    return res.status(200).json({
      success: true,
      data: note,
    });
  } catch (err) {
    next(err);
  }
};

export const update = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const noteId = parseNoteId(req.params.id);
    const { title, content } = req.body ?? {};

    const note = await updateNote(noteId, userId, title, content);

    logger.info({ userId, noteId }, 'Note updated');

    return res.status(200).json({
      success: true,
      message: 'Note updated successfully',
      data: note,
    });
  } catch (err) {
    next(err);
  }
};

export const remove = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const noteId = parseNoteId(req.params.id);

    await deleteNote(noteId, userId);

    logger.info({ userId, noteId }, 'Note deleted');

    return res.status(200).json({
      success: true,
      message: 'Note deleted successfully',
    });
  } catch (err) {
    next(err);
  }
};