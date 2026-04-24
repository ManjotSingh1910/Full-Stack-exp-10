const express = require('express');
const router = express.Router();

const {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
  getStats,
} = require('../controllers/studentController');

// ─── Stats route (must be BEFORE /:id so it doesn't get caught as an ID) ─────
router.get('/stats', getStats);

// ─── CRUD Routes ──────────────────────────────────────────────────────────────
router.route('/').get(getAllStudents).post(createStudent);

router.route('/:id').get(getStudentById).put(updateStudent).delete(deleteStudent);

module.exports = router;
