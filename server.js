const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Basic Route
app.get('/', (req, res) => {
    res.send('Welcome to Skill Learning Academy API');
});

// Import Routes
const authRoutes = require('./backend/routes/authRoutes');
const courseRoutes = require('./backend/routes/courseRoutes');
const enrollmentRoutes = require('./backend/routes/enrollmentRoutes');
const feedbackRoutes = require('./backend/routes/feedbackRoutes');
const adminRoutes = require('./backend/routes/adminRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/enrollments', enrollmentRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/admin', adminRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
