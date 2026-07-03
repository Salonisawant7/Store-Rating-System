const express = require("express");

const router = express.Router();

const ownerController = require("../controllers/ownerController");

router.get("/dashboard", ownerController.dashboard);

module.exports = router;