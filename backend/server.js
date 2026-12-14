const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/students', studentRoutes);

// Homepage
app.get('/', (req, res) => {
    res.send('Student Management System API is Running!');
});

// Backend test
app.get('/api/test', (req, res) => {
    res.json({
        message: 'Backend API is working successfully!',
        status: 'Success'
    });
});

// Database connection test
app.get('/api/db-test', async (req, res) => {
    try {
        const [result] = await db.query('SELECT 1 AS connected');

        res.json({
            message: 'MySQL Database Connected Successfully!',
            status: 'Success',
            database: 'student_management_fullstack'
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Database Connection Failed',
            error: error.message
        });
    }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});