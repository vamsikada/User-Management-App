// Assuming you're using Sequelize for ORM and bcrypt for password hashing

import bcrypt from 'bcryptjs';
import User from '../models/user.js';
import sendEmail from '../utils/emailSender.js';
import jwt from 'jsonwebtoken';

export const register = async (req, res) => {
  const { firstName, lastName, email, password } = req.body;

  try {
    // Check if user already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create new user
    const newUser = await User.create({
      firstName,
      lastName,
      email,
      passwordHash: hashedPassword,
      role: 'User',
      isVerified: false, // Assuming verification via email
    });

    // Generate email verification token
    const token = jwt.sign({ id: newUser.id }, process.env.EMAIL_SECRET, { expiresIn: '1h' });
    const verificationUrl = `${process.env.FRONTEND_URL}/verify-email?token=${token}`;
    
    // Send verification email
    await sendEmail(email, 'Verify Your Email', `Click <a href="${verificationUrl}">here</a> to verify your email`);

    res.status(201).json({ message: 'Registration successful. Please check your email to verify your account.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Something went wrong during registration.' });
  }
};
