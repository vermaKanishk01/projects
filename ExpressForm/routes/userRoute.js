const express = require("express");
const { signup, login, userProfile } = require("../controllers/userController");
const signupDataValidate = require("../middleware/signupDataValidate");
const authUser = require("../middleware/isAuth");

const router = express.Router();

router.post("/signup", signupDataValidate, signup);
router.post("/login", login);
router.get("/profile", authUser, userProfile);

module.exports = router;