const { Sequelize } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: "mysql",
    logging: false
  }
);

sequelize
  .authenticate()
  .then(() => {
    console.log("✅ MySQL Connected Successfully");
  })
  .catch((error) => {
    console.log("❌ Database Error:");
    console.log(error.message);
  });

module.exports = sequelize;