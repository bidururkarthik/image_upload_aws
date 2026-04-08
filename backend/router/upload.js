const express = require("express");
const multer = require("multer");
const multerS3 = require("multer-s3");
const s3 = require("../config/s3");

const router = express.Router();

const upload = multer({
  storage: multerS3({
    s3: s3,
    bucket: process.env.AWS_BUCKET_NAME,
    contentType: function (req, file, cb) {
      cb(null, file.mimetype);
    },
    contentDisposition: function (req, file, cb) {
      cb(null, "inline");
    },
    key: function (req, file, cb) {
      cb(null, Date.now().toString() + "-" + file.originalname);
    },
  }),
});

router.post("/", upload.single("image"), (req, res) => {
  try {
    console.log("Upload request received");
    console.log("File:", req.file);
    
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    res.json({
      message: "Upload successful",
      imageUrl: req.file.location.replace(
        "https://image-upload-app-karthik.s3.amazonaws.com",
        "https://d2v9s7o2zwyk5e.cloudfront.net"
      ),
    });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ error: "Upload failed", details: error.message });
  }
});

module.exports = router;