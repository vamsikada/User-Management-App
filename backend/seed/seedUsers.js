const User = require('../models/user');
const bcrypt = require('bcryptjs');
module.exports = async function seed() {
  const hash = await bcrypt.hash('Admin@123', 12);
  await User.create({ firstName:'Admin', lastName:'User', email:'admin@example.com', passwordHash: hash, role:'Admin', isVerified:true });
  console.log('Seed admin user created.');
};
