// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const path = require('path');
// require('dotenv').config();

// const feedbackRoutes = require('./routes/feedbackRoutes');
// const notesRoutes = require('./routes/notesRoutes');

// const app = express();

// // Middleware (for development localhost)
// app.use(cors({
//     origin: ['http://localhost:5173'], 
//     methods: ['GET', 'POST', 'PUT', 'DELETE'],
//     allowedHeaders: ['Content-Type', 'Accept']
// }));

// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // Allow uploads folder files to be accessed publicly
// app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// // ============================
// // MongoDB Connection
// // ============================

// const MONGO_URI = process.env.MONGO_URI; 

// if (!MONGO_URI) {
//     console.error("❌ ERROR: MONGO_URI is not set in environment variables.");
//     process.exit(1);
// }

// mongoose.connect(MONGO_URI)
//     .then(() => console.log('✅ MongoDB Connected Successfully!'))
//     .catch(err => console.error('❌ MongoDB connection error:', err));

// // ============================
// // API ROUTES
// // ============================

// app.use('/api/feedback', feedbackRoutes);
// app.use('/api/notes', notesRoutes);

// app.get('/', (req, res) => {
//     res.send('Study Notes MERN Backend Running...');
// });

// // ============================
// // Server Listen
// // ============================

// const PORT = process.env.PORT || 8080;
// app.listen(PORT, () => {
//     console.log(`🚀 Server running on port ${PORT}`);
// });

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const feedbackRoutes = require('./routes/feedbackRoutes');
const notesRoutes = require('./routes/notesRoutes');

const app = express();

// CORS
app.use(cors({
    origin: ['http://localhost:5173'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ⭐ IMPORTANT FIX – Static file access
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ MongoDB Connected Successfully!'))
    .catch(err => console.error('❌ MongoDB connection error:', err));

// Routes
app.use('/api/feedback', feedbackRoutes);
app.use('/api/notes', notesRoutes);

// Default route
app.get('/', (req, res) => {
    res.send('Study Notes MERN Backend Running...');
});

// Server
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
