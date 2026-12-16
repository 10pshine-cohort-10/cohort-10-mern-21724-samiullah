import {registerUser, loginUser} from '../services/authService.js'
import { findUserById } from '../models/userModel.js';
import customError from '../utils/customError.js';

export const register = async (req, res)=>{
const {name, email , password} = req.body;

const user = await registerUser({name, email , password});

return res.status(201).json({
    success: true,
    message: 'User registered successfully',
    data: user,
  });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const result = await loginUser({ email, password });

  return res.status(200).json({
    success: true,
    message: 'Login successful',
    data: result,
  });
};

export const getMe = async (req, res) => {
  const user = await findUserById(req.user.id);
  if (!user) {
    throw new customError('User not found', 404);
  }

  return res.status(200).json({
    success: true,
    data: { user },
  });
};

export const logout = async (req, res) => {
  return res.status(200).json({
    success: true,
    message: 'Logged out successfully',
  });
};