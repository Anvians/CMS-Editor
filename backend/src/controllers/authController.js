const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const { asyncHandler } = require('../middleware/errorMiddleware');

const signToken = (admin) =>
  jwt.sign(
    { id: admin._id, username: admin.username, role: admin.role },
    process.env.JWT_SECRET || 'fallback_secret',
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );

// @route POST /api/auth/register

const register = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;

  const existing = await Admin.findOne({ $or: [{ email }, { username }] });
  if (existing) {
    return res.status(409).json({ success: false, message: 'Admin with that email or username already exists' });
  }

  const admin = await Admin.create({ username, email, password });
  const token = signToken(admin);

  res.status(201).json({
    success: true,
    token,
    admin: { id: admin._id, username: admin.username, email: admin.email, role: admin.role },
  });
});

// @route POST /api/auth/login
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const admin = await Admin.findOne({ email }).select('+password');
  if (!admin || !(await admin.comparePassword(password))) {
    return res.status(401).json({ success: false, message: 'Invalid email or password' });
  }

  const token = signToken(admin);

  res.json({
    success: true,
    token,
    admin: { id: admin._id, username: admin.username, email: admin.email, role: admin.role },
  });
});

// @route GET /api/auth/me
const me = asyncHandler(async (req, res) => {
  const admin = await Admin.findById(req.admin.id);
  res.json({ success: true, admin: { id: admin._id, username: admin.username, email: admin.email, role: admin.role } });
});

module.exports = { register, login, me };
