const express = require("express");
const router = express.Router();

const { register, login } = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/test", (req, res) => {
    res.json({
        message: "Auth route working"
    });
});
router.get(
    "/profile",
    authMiddleware,
    (req, res) => {
        res.json({
            message: "Protected route accessed",
            user: req.user
        });
    }
);
router.post("/register", register);

router.post("/login", login);

module.exports = router;