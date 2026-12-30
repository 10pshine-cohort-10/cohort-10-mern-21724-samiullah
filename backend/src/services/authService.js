import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { findUserByEmail, createUser } from '../models/userModel.js';
import customError from '../utils/customError.js';
import logger from '../config/logger.js';

export const registerUser = async ({ name, email, password }) => {
  try {
    if (!name || !email || !password) {
      throw new customError('All fields are required', 400);
    }
    if (typeof password !== 'string') {
      throw new customError('Password must be a string', 400);
    }
    if (Buffer.byteLength(password, 'utf8') > 72) {
      throw new customError('Password must not exceed 72 bytes', 400);
    }

    const userExist = await findUserByEmail(email);
    if (userExist) {
      throw new customError('Email already exists', 409);
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const id = await createUser({ name, email, passwordHash });

    logger.info({ userId: id, email }, 'User registered successfully');

    return { id, name, email };
  } catch (err) {
    throw err;
  }
};

export const loginUser = async ({ email, password }) => {
  try {
    if (!email || !password) {
      throw new customError('Email and password are required', 400);
    }

    if (typeof password !== 'string') {
      throw new customError('Password must be a string', 400);
    }

    if (Buffer.byteLength(password, 'utf8') > 72) {
      throw new customError('Invalid email or password', 401);
    }

    const user = await findUserByEmail(email);
    if (!user) {
      throw new customError('Invalid email or password', 401);
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      throw new customError('Invalid email or password', 401);
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new customError('JWT secret is not configured', 500);
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      secret,
      { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
    );

    logger.info({ userId: user.id, email: user.email }, 'User logged in successfully');

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    };
  } catch (err) {
    throw err;
  }
};