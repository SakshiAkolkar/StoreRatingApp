const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Store = sequelize.define("Store", {

  name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },

  email: {
    type: DataTypes.STRING,
    unique: true
  },

  address: {
    type: DataTypes.STRING(400)
  },

  ownerId: {
    type: DataTypes.INTEGER,
    allowNull: true
  }

});

module.exports = Store;