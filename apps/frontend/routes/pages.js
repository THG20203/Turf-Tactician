const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.render("pages/index", {
    title: "Turf Tactician | Football Management Game",
    description:
      "Build your squad, develop your tactics and lead your club to glory in Turf Tactician, a browser-based football management game.",
    robots: "index, follow",
  });
});

router.get("/login", (req, res) => {
  res.render("pages/login", {
    title: "Sign In | Turf Tactician",
    description:
      "Sign in to Turf Tactician and continue your football management career.",
    robots: "noindex, follow",
  });
});

router.get("/register", (req, res) => {
  res.render("pages/register", {
    title: "Register | Turf Tactician",
    description:
      "Create your Turf Tactician account and begin your football management career.",
    robots: "index, follow",
  });
});

/* Legal Pages */
router.get("/terms-conditions", (req, res) => {
  res.render("pages/legal/terms-conditions", {
    title: "Terms & Conditions | Turf Tactician",
    description:
      "Read the Turf Tactician terms and conditions, including account responsibilities, game rules and acceptable use of the football management platform.",
    robots: "index, follow",
  });
});

router.get("/privacy-policy", (req, res) => {
  res.render("pages/legal/privacy-policy", {
    title: "Privacy Policy | Turf Tactician",
    description:
      "Learn how Turf Tactician collects, uses and protects your personal information when using the football management game.",
    robots: "index, follow",
  });
});

router.get("/cookie-preferences", (req, res) => {
  res.render("pages/legal/cookie-preferences", {
    title: "Cookie Preferences | Turf Tactician",
    description:
      "Learn how Turf Tactician uses cookies, browser storage and similar technologies to support gameplay and manage your preferences.",
    robots: "index, follow",
  });
});

module.exports = router;
