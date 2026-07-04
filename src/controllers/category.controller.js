const { Category } = require("../models");

exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.findAll({
      attributes: ["id", "title", "image"],
    });

    res.json(categories);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};