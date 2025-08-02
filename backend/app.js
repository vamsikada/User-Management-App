// server.js or app.js (backend)
const express = require('express');
const path = require('path');
const multer = require('multer');
const app = express();
const cors = require('cors');
const upload = multer({ dest: 'uploads/' });

// Serve static files from the 'uploads' folder
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Image upload route
app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }
  res.status(200).json({ message: 'Image uploaded successfully', path: req.file.filename });
});

// Add CORS if needed for frontend (React)
app.use(cors());

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
