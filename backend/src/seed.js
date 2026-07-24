require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Admin = require('./models/Admin');

(async () => {
  await connectDB();

  const email = process.env.SEED_ADMIN_EMAIL || 'admin@example.com';
  const username = process.env.SEED_ADMIN_USERNAME || 'admin';
  const password = process.env.SEED_ADMIN_PASSWORD || 'ChangeMe123!';

  const existing = await Admin.findOne({ email });
  if (existing) {
    console.log(`Admin already exists: ${email}`);
  } else {
    await Admin.create({ username, email, password });
    console.log(`Seeded admin -> email: ${email}  password: ${password}`);
    console.log('Change this password after first login.');
  }

  await mongoose.disconnect();
  process.exit(0);
})();
