
const express = require("express");
const router = express.Router();

const VerifyToken = require("../middleware/authmiddleware.js");

const {
  RegisterUser,
  LoginForm,
  GetProfile
} = require("../controller/authcontroller.js");


router.post("/register", RegisterUser);

router.post("/login", LoginForm);

router.get("/profile", VerifyToken, GetProfile);


module.exports = router;
