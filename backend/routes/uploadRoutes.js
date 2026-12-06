
const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");
const { protect } = require("../middleware/authMiddleware");

const {
    uploadEventImage
} = require("../controllers/uploadController");

// Only authenticated organizers can upload event images
const organizerOnly = (req, res, next) => {
    if (req.user.role !== "organizer" && req.user.role !== "admin") {
        return res.status(403).json({
            success: false,
            message: "Only organizers can upload event images."
        });
    }

    next();
};

router.post(
    "/event-image",
    protect,
    organizerOnly,
    upload.single("image"),
    uploadEventImage
);

module.exports = router;
