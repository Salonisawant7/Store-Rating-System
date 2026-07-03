const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
    res.json({
        message: "JWT Middleware"
    });
};

module.exports = verifyToken;