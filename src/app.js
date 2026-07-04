const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// تست سرور
app.get("/", (req, res) => {
  res.json({
    message: "Backend is running 🚀",
  });
});

/* =========================
   ROUTES
========================= */

const productRoutes = require("./routes/product.routes");
const categoryRoutes = require("./routes/category.routes");
const articleRoutes = require("./routes/article.routes");

// محصولات
app.use("/products", productRoutes);

// دسته‌بندی‌ها
app.use("/categories", categoryRoutes);

// مقالات
app.use("/articles", articleRoutes);

app.use("/images", express.static("public/images"));

module.exports = app;