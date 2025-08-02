const multer = require('multer');

// Set storage engine
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/profileImages');  // Store images in 'uploads/profileImages' folder
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);  // Unique filename for each uploaded image
  },
});

const upload = multer({ storage: storage });

// Usage in an endpoint:
app.post('/upload-profile-image', upload.single('image'), (req, res) => {
  const imagePath = req.file.path;  // Path to the uploaded image
  // Save this path to the user model (in the database)
  User.update({ profileImage: imagePath }, { where: { id: req.user.id } })
    .then(() => res.json({ message: 'Profile image updated' }))
    .catch((error) => res.status(500).json({ error: 'Error uploading image' }));
});
