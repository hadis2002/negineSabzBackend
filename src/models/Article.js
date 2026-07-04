const { DataTypes } = require("sequelize");
const sequelize = require("../database/database");

const Article = sequelize.define("Article", {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  image: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  description: {
    type: DataTypes.TEXT,
    allowNull: false,
  },

  readTime: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },

  publishDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
});

module.exports = Article;