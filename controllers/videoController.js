const Video = require("../models/videoModel");


const uploadVideo = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const video = new Video({
      filename: req.file.filename,
      originalName: req.file.originalname,
      path: req.file.path,
    });

    await video.save();
    res.status(201).json({ message: "Video uploaded successfully", video });
  } catch (error) {
    res.status(500).json({ message: "Error uploading video", error });
  }
};


const getVideos = async (req, res) => {
  try {
    const videos = await Video.find().sort({ uploadedAt: -1 });
    res.json(videos);
  } catch (error) {
    res.status(500).json({ message: "Error fetching videos", error });
  }
};

module.exports = { uploadVideo, getVideos };
