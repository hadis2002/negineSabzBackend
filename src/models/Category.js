const { DataTypes } = require("sequelize");
const sequelize = require("../database/database");

const Category = sequelize.define("Category", {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  image: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

module.exports = Category;