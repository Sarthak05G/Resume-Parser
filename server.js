const express = require("express");
const multer = require("multer");
const cors = require("cors");
const fs = require("fs");

const { parseResume } = require("./parser");

const app = express();

app.use(cors());
app.use(express.json());

const storage = multer.diskStorage({

  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },

  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({
  storage: storage,
});

app.get("/", (req, res) => {
  res.send("Resume Parser API Running");
});

app.post("/upload", upload.single("resume"), async (req, res) => {

  try {

    const parsedData = await parseResume(req.file.path);

    fs.unlinkSync(req.file.path);

    res.json(parsedData);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Error parsing resume",
    });
  }
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});