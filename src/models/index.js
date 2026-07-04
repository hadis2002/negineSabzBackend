const sequelize = require("../database/database");

const Product = require("./Product");
const Category = require("./Category");
const Article = require("./Article");

Category.hasMany(Product, {
  foreignKey: "categoryId",
});

Product.belongsTo(Category, {
  foreignKey: "categoryId",
});

Category.hasMany(Article, {
  foreignKey: "categoryId",
});

Article.belongsTo(Category, {
  foreignKey: "categoryId",
});

module.exports = {
  sequelize,
  Product,
  Category,
  Article,
};