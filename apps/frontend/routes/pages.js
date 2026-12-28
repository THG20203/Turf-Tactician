const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.render("pages/index", {
    title: "Turf Tactician",
  });
});

router.get("/login", (req, res) => {
  res.render("pages/login", {
    title: "Sign In | Turf Tactician",
  });
});

router.get("/register", (req, res) => {
  res.render("pages/register", {
    title: "Register | Turf Tactician",
  });
});

module.exports = router;
