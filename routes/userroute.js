const express = require("express");
const router = express.Router();

const { loginuserdata, signuserdata,authrefersh } = require("../controller/userControl");

router.post("/signup", signuserdata);
router.post("/login", loginuserdata);
router.post("/refresh", authrefersh);

module.exports = router;
