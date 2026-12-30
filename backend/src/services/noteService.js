import {
  createNote as createNoteRecord,
  findNoteById,
  findNotesByUserId,
  updateNoteById,
  deleteNoteById,
} from '../models/noteModel.js';
import customError from '../utils/customError.js';
import logger from '../config/logger.js';


function validateNoteInput(title, content) {
  if (
    typeof title !== 'string' ||
    title.trim().length === 0 ||
    typeof content !== 'string' ||
    content.trim().length === 0
  ) {
    throw new customError('Title and content are required', 400);
  }
}

async function getOwnedNote(noteId, userId, action) {
  const note = await findNoteById(noteId);
  if (!note) {
    throw new customError('Note not found', 404);
  }

  if (Number(note.user_id) !== Number(userId)) {
    logger.warn(
      { noteId, ownerId: note.user_id, requesterId: userId, action },
      'Unauthorized note access attempt'
    );
    throw new customError('Access denied', 403);
  }

  return note;
}

export const createNote = async (userId, title, content) => {
  try {
   
    validateNoteInput(title, content);

    const noteId = await createNoteRecord({ userId, title, content });

    logger.info({ noteId, userId }, 'Note created successfully');

    return await findNoteById(noteId);
  } catch (err) {
    throw err;
  }
};

export const getNotes = async (userId) => {
  try {
    return await findNotesByUserId(userId);
  } catch (err) {
    throw err;
  }
};

export const getNoteById = async (noteId, userId) => {
  try {
    return await getOwnedNote(noteId, userId, 'read');
  } catch (err) {
    throw err;
  }
};

export const updateNote = async (noteId, userId, title, content) => {
  try {
   
    validateNoteInput(title, content);

    await getOwnedNote(noteId, userId, 'update');
    await updateNoteById({ noteId, userId, title, content });

    
    const updatedNote = await findNoteById(noteId);
    if (!updatedNote) {
      throw new customError('Note not found', 404);
    }

    logger.info({ noteId, userId }, 'Note updated successfully');

    return updatedNote;
  } catch (err) {
    throw err;
  }
};

export const deleteNote = async (noteId, userId) => {
  try {
    await getOwnedNote(noteId, userId, 'delete');
    await deleteNoteById(noteId, userId);

    logger.info({ noteId, userId }, 'Note deleted successfully');
  } catch (err) {
    throw err;
  }
};