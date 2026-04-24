const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const studentRoutes = require('./routes/studentRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();

// ─── Core Middleware ──────────────────────────────────────────────────────────
app.use(cors());                          // allow cross-origin requests
app.use(express.json());                  // parse JSON request bodies
app.use(express.urlencoded({ extended: true })); // parse form data
app.use(morgan('dev'));                   // colour-coded HTTP logs

// ─── Health Check ─────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '🎓 Student REST API is running!',
    version: '1.0.0',
    endpoints: {
      students: '/api/students',
      stats:    '/api/students/stats',
      singleStudent: '/api/students/:id',
    },
  });
});

// ─── API Routes ───────────────────────────────────────────────────────────────
app.use('/api/students', studentRoutes);

// ─── Error Handling ───────────────────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

module.exports = app;
