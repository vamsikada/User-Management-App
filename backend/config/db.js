// config/database.js
const { Sequelize } = require('sequelize');

// Create a new Sequelize instance with your database credentials
const sequelize = new Sequelize({
  dialect: 'mysql', // Change this to 'postgres', 'sqlite', etc. based on your DB
  host: 'localhost',
  username: 'root', // Change with your DB username
  password: '', // Change with your DB password
  database: 'user_management_db', // Change with your DB name
});

module.exports = sequelize;
