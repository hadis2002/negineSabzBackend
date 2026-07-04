const router = require("express").Router();
const controller = require("../controllers/article.controller");

router.get("/", controller.getAllArticles);
router.get("/:id", controller.getArticleById);

module.exports = router;