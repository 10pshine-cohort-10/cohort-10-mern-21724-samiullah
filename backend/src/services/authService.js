import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import {
  findUserByEmail,
  findUserById,
  createUser,
} from "../models/userModel.js";
import customError from "../utils/customError.js";
import logger from "../config/logger.js";

export const registerUser = async ({ name, email, password }) => {
  if (!name || !email || !password) {
    throw new customError("All fields are required", 400);
  }

  const userExsist = await findUserByEmail(email);
  if (userExsist) {
    throw new customError("Email already exists", 409);
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const userId = await createUser({ name, email, passwordHash });

  logger.info({ userId, email }, "User registered successfully");

  return {
    id: userId,
    name,
    email,
  };
};

export const loginUser = async ({ email, password }) => {
  if (!email || !password) {
    throw new customError('Email and password are required', 400);
  }

  const user = await findUserByEmail(email);
  if (!user) {
    logger.warn({ email }, 'Login failed: user not found');
    throw new customError('Invalid email or password', 401);
  }

  const isPasswordValid = await bcrypt.compare(password, user.password_hash);
  if (!isPasswordValid) {
    logger.warn({ userId: user.id, email }, 'Login failed: invalid password');
    throw new CustomError('Invalid email or password', 401);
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
};
