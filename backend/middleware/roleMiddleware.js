const checkRole = (role) => {
    return (req, res, next) => {
        res.json({
            message: `${role} Middleware`
        });
    };
};

module.exports = checkRole;