const expressApp = require("express");
const registerUser = require("../controllers/userController");

const router = expressApp.Router();

router.post("/register", registerUser);

module.exports = router;
