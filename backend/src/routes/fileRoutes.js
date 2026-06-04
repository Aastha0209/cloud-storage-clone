const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");
const authMiddleware = require("../middleware/authMiddleware");

const {
    uploadFile,
    getMyFiles,
    downloadFile,
    deleteFile,
    getAnalytics,
    shareFile,
    publicDownload
} = require("../controllers/fileController");

router.get("/test", (req, res) => {
    res.json({
        message: "File route working"
    });
});

router.post(
    "/upload",
    authMiddleware,
    upload.single("file"),
    uploadFile
);

router.get(
    "/my-files",
    authMiddleware,
    getMyFiles
);
router.get(
    "/download/:id",
    authMiddleware,
    downloadFile
);
router.delete(
    "/:id",
    authMiddleware,
    deleteFile
);
router.get(
    "/analytics",
    authMiddleware,
    getAnalytics
);
router.post(
    "/share/:id",
    authMiddleware,
    shareFile
);

router.get(
    "/public/:token",
    publicDownload
);
module.exports = router;
