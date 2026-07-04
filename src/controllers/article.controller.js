const { Article } = require("../models");

exports.getAllArticles = async (req, res) => {
  try {
    const articles = await Article.findAll({
      attributes: ["id", "title", "image", "readTime", "createdAt", "publishDate"],
    });

    res.json(articles);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.getArticleById = async (req, res) => {
  try {
    const article = await Article.findByPk(req.params.id);

    if (!article) {
      return res.status(404).json({
        message: "Article not found",
      });
    }

    res.json(article);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};