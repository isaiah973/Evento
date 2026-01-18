const expressApp = require("express");
const app = expressApp();
const cors = require("cors");
require("dotenv").config();
require("./db");
const userRoutes = require("./routes/userRoutes");

app.use(cors()); //cors middleware
app.use(expressApp.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});
app.use("/api/users", userRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;
