// Assuming you have app.js (backend entry point)
const express = require('express');
const app = express();
const itemRoutes = require('./routes/items'); // Ensure the correct path

app.use('/api/items', itemRoutes); // Add this route

// Listen to your server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
