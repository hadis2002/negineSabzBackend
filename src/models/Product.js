const { DataTypes } = require("sequelize");
const sequelize = require("../database/database");

const Product = sequelize.define("Product", {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  image: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  price: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },

  description: {
    type: DataTypes.TEXT,
  },

  ingredients: {
    type: DataTypes.TEXT,
  },

  features: {
    type: DataTypes.TEXT,
  },
});

module.exports = Product;