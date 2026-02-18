const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  'association_db',
  'root',
  '112003',
  {
    host: 'localhost',
    dialect: 'mysql'
  }
);

module.exports = sequelize;
