const db = require("../config/db");
const fs = require("fs");
const { v4: uuidv4 } = require("uuid");

const uploadFile = async (req, res) => {
    try {

        if (!req.file) {
            return res.status(400).json({
                message: "No file uploaded"
            });
        }

        await db.query(
            `INSERT INTO files
            (user_id, original_name, stored_name, file_path, file_size)
            VALUES($1,$2,$3,$4,$5)`,
            [
                req.user.id,
                req.file.originalname,
                req.file.filename,
                req.file.path,
                req.file.size
            ]
        );

        res.json({
            message: "File uploaded successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Server Error"
        });
    }
};

const getMyFiles = async (req, res) => {
    try {

        const files = await db.query(
            "SELECT * FROM files WHERE user_id=$1 ORDER BY uploaded_at DESC",
            [req.user.id]
        );

        res.json(files.rows);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Server Error"
        });
    }
};
const downloadFile = async (req, res) => {
    try {

        const fileId = req.params.id;

        const file = await db.query(
            "SELECT * FROM files WHERE id=$1 AND user_id=$2",
            [fileId, req.user.id]
        );

        if (file.rows.length === 0) {
            return res.status(404).json({
                message: "File not found"
            });
        }

        res.download(
            file.rows[0].file_path,
            file.rows[0].original_name
        );

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Server Error"
        });
    }
};
const deleteFile = async (req, res) => {
    try {

        const fileId = req.params.id;

        const file = await db.query(
            "SELECT * FROM files WHERE id=$1 AND user_id=$2",
            [fileId, req.user.id]
        );

        if (file.rows.length === 0) {
            return res.status(404).json({
                message: "File not found"
            });
        }

        const fileData = file.rows[0];

        if (fs.existsSync(fileData.file_path)) {
            fs.unlinkSync(fileData.file_path);
        }

        await db.query(
            "DELETE FROM files WHERE id=$1",
            [fileId]
        );

        res.json({
            message: "File deleted successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Server Error"
        });
    }
};
const getAnalytics = async (req, res) => {
    try {

        const result = await db.query(
            `SELECT
                COUNT(*) AS total_files,
                COALESCE(SUM(file_size), 0) AS total_storage
             FROM files
             WHERE user_id = $1`,
            [req.user.id]
        );

        const totalFiles = Number(result.rows[0].total_files);
        const totalStorageBytes = Number(result.rows[0].total_storage);

        res.json({
            totalFiles,
            totalStorageBytes,
            totalStorageMB: (
                totalStorageBytes / 1024 / 1024
            ).toFixed(2)
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Server Error"
        });
    }
};
const shareFile = async (req, res) => {
    try {

        const fileId = req.params.id;

        const file = await db.query(
            "SELECT * FROM files WHERE id=$1 AND user_id=$2",
            [fileId, req.user.id]
        );

        if (file.rows.length === 0) {
            return res.status(404).json({
                message: "File not found"
            });
        }

        const shareToken = uuidv4();

        await db.query(
            "UPDATE files SET share_token=$1 WHERE id=$2",
            [shareToken, fileId]
        );

        res.json({
            message: "File shared successfully",
            shareLink: `http://localhost:3000/api/files/public/${shareToken}`
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server Error"
        });
    }
};

const publicDownload = async (req, res) => {
    try {

        const token = req.params.token;

        const file = await db.query(
            "SELECT * FROM files WHERE share_token=$1",
            [token]
        );

        if (file.rows.length === 0) {
            return res.status(404).json({
                message: "Invalid share link"
            });
        }

        res.download(
            file.rows[0].file_path,
            file.rows[0].original_name
        );

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server Error"
        });
    }
};
module.exports = {
    uploadFile,
    getMyFiles,
    downloadFile,
    deleteFile,
    getAnalytics,
    shareFile,
    publicDownload
};
