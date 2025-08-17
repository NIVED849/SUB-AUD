const express = require("express");
const multer = require("multer");
const { uploadVideo, getVideos } = require("../controllers/videoController");

const router = express.Router();

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); 
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname); 
  },
});

const upload = multer({ storage });


router.post("/upload", upload.single("video"), uploadVideo); 
router.get("/", getVideos); 

module.exports = router;
