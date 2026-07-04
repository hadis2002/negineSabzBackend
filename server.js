const app = require("./src/app");
const { sequelize } = require("./src/models");

const PORT = 3001;

sequelize
  .sync()
  .then(() => {
    console.log("Database Connected ✅");

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log(err);
  });