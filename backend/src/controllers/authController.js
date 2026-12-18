import { registerUser, loginUser } from '../services/authService.js';
import { findUserById } from '../models/userModel.js';
import customError from '../utils/customError.js';

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body ?? {};
    const user = await registerUser({ name, email, password });

    return res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: user,
    });
  } catch (err) {
    throw err;
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body ?? {};
    const result = await loginUser({ email, password });

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      data: result,
    });
  } catch (err) {
    throw err;
  }
};

export const getMe = async (req, res) => {
  try {
    const user = await findUserById(req.user.id);
    if (!user) {
      throw new customError('User not found', 404);
    }

    return res.status(200).json({
      success: true,
      data: { user },
    });
  } catch (err) {
    throw err;
  }
};

export const logout = (req, res) => {
  return res.status(200).json({
    success: true,
    message: 'Logged out locally; discard the token on the client',
  });
};