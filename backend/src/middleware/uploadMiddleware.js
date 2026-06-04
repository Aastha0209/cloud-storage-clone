const multer = require("multer");
const path = require("path");

const uploadPath = "/app/storage/uploads";

console.log("Upload path:", uploadPath);

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadPath);
    },

    filename: (req, file, cb) => {
        cb(
            null,
            Date.now() + path.extname(file.originalname)
        );
    }
});

const upload = multer({
    storage
});

module.exports = upload;