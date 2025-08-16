const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const videoRoutes = require("./routes/videoRoutes");

const app = express();
app.use(express.json());


app.use("/api/videos", videoRoutes);


mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error(err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
