const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

// Verifies the Bearer JWT on the request and attaches req.admin
const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access denied. No authentication credentials found.',
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
    const admin = await Admin.findById(decoded.id);

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'The admin belonging to this token no longer exists.',
      });
    }

    req.admin = { id: admin._id.toString(), username: admin.username, role: admin.role };
    next();
  } catch (error) {
    return res.status(403).json({
      success: false,
      message: 'Invalid or expired authorization token.',
    });
  }
};

module.exports = { protect };
