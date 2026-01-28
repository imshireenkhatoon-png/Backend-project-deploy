const express = require("express");
const upload = require("../middleware/uploadMiddleware");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Secure file upload route
router.post(
  "/upload",
  authMiddleware,
  upload.single("file"),
  (req, res) => {
    res.json({
      message: "File uploaded successfully",
      filename: req.file.filename
    });
  }
);

module.exports = router;