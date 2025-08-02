const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user');
const sendEmail = require('../utils/emailSender');

exports.register = async (req, res) => {
  const { firstName, lastName, email, password } = req.body;
  const hash = await bcrypt.hash(password, 12);
  const user = await User.create({ firstName, lastName, email, passwordHash: hash });

  const token = jwt.sign({ id: user.id }, process.env.EMAIL_SECRET, { expiresIn: '1h' });
  const url = `${process.env.FRONTEND_URL}/verify-email?token=${token}`;
  await sendEmail(email, 'Verify your email', `Click <a href="${url}">here</a> to verify your email`);

  res.status(201).json({ message: 'Registration successful, verify your email.' });
};
