// backend/routes/upload.js
const express = require('express');
const multer = require('multer');
const path = require('path');
const router = express.Router();

// Configure multer to store uploaded files
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Specify the directory where files will be stored
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    // Use the original file name and add a timestamp to make it unique
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage: storage });

// Handle the file upload route
router.post('/upload', upload.single('image'), (req, res) => {
  // If no file was uploaded, return an error
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }

  // Return the file's path in the response
  res.status(200).json({ message: 'Image uploaded successfully', path: req.file.filename });
});

module.exports = router;
