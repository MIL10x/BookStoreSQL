const express = require("express");
const router = express.Router();

const {
  getallbooks,
  getsinglebook,
  getbytitle,
} = require("../controller/displaycontroll");

const {
  addbook,
  updatebook,
  deletebook,
} = require("../controller/bookcrudoperation");

router.get("/", getallbooks);
router.get("/id/:id", getsinglebook);
router.get("/title/:title", getbytitle);
router.post("/add", addbook);
router.put("/update/:id", updatebook);
router.delete("/delete/:id", deletebook);

module.exports = router;
