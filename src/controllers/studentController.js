const Student = require('../models/Student');

// ─── Helper: send a consistent success response ───────────────────────────────
const sendSuccess = (res, statusCode, message, data = null) => {
  const response = { success: true, message };
  if (data !== null) response.data = data;
  return res.status(statusCode).json(response);
};

// ─── Helper: send a consistent error response ─────────────────────────────────
const sendError = (res, statusCode, message, errors = null) => {
  const response = { success: false, message };
  if (errors) response.errors = errors;
  return res.status(statusCode).json(response);
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Create a new student
// @route   POST /api/students
// @access  Public
// ─────────────────────────────────────────────────────────────────────────────
const createStudent = async (req, res) => {
  try {
    const { name, email, course, age, phone } = req.body;

    // Check for duplicate email
    const existing = await Student.findOne({ email });
    if (existing) {
      return sendError(res, 409, 'A student with this email already exists');
    }

    const student = await Student.create({ name, email, course, age, phone });

    return sendSuccess(res, 201, 'Student created successfully', student);
  } catch (error) {
    // Mongoose validation errors
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map((e) => e.message);
      return sendError(res, 400, 'Validation failed', errors);
    }
    console.error('createStudent error:', error);
    return sendError(res, 500, 'Server error while creating student');
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Get all students  (supports ?course=&isActive=&page=&limit=)
// @route   GET /api/students
// @access  Public
// ─────────────────────────────────────────────────────────────────────────────
const getAllStudents = async (req, res) => {
  try {
    const { course, isActive, page = 1, limit = 10, search } = req.query;

    // Build filter
    const filter = {};
    if (course) filter.course = course;
    if (isActive !== undefined) filter.isActive = isActive === 'true';
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;

    const [students, total] = await Promise.all([
      Student.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limitNum),
      Student.countDocuments(filter),
    ]);

    return sendSuccess(res, 200, 'Students fetched successfully', {
      students,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum),
      },
    });
  } catch (error) {
    console.error('getAllStudents error:', error);
    return sendError(res, 500, 'Server error while fetching students');
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Get single student by ID
// @route   GET /api/students/:id
// @access  Public
// ─────────────────────────────────────────────────────────────────────────────
const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return sendError(res, 404, 'Student not found');
    }

    return sendSuccess(res, 200, 'Student fetched successfully', student);
  } catch (error) {
    if (error.name === 'CastError') {
      return sendError(res, 400, 'Invalid student ID format');
    }
    console.error('getStudentById error:', error);
    return sendError(res, 500, 'Server error while fetching student');
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Update student by ID
// @route   PUT /api/students/:id
// @access  Public
// ─────────────────────────────────────────────────────────────────────────────
const updateStudent = async (req, res) => {
  try {
    const { name, email, course, age, phone, isActive } = req.body;

    // If email is being changed, ensure it's not already taken by another document
    if (email) {
      const duplicate = await Student.findOne({
        email,
        _id: { $ne: req.params.id },
      });
      if (duplicate) {
        return sendError(res, 409, 'Email already in use by another student');
      }
    }

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { name, email, course, age, phone, isActive },
      { new: true, runValidators: true }
    );

    if (!student) {
      return sendError(res, 404, 'Student not found');
    }

    return sendSuccess(res, 200, 'Student updated successfully', student);
  } catch (error) {
    if (error.name === 'CastError') {
      return sendError(res, 400, 'Invalid student ID format');
    }
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map((e) => e.message);
      return sendError(res, 400, 'Validation failed', errors);
    }
    console.error('updateStudent error:', error);
    return sendError(res, 500, 'Server error while updating student');
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Delete student by ID
// @route   DELETE /api/students/:id
// @access  Public
// ─────────────────────────────────────────────────────────────────────────────
const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return sendError(res, 404, 'Student not found');
    }

    return sendSuccess(res, 200, 'Student deleted successfully', {
      deletedId: student._id,
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return sendError(res, 400, 'Invalid student ID format');
    }
    console.error('deleteStudent error:', error);
    return sendError(res, 500, 'Server error while deleting student');
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Get stats / summary
// @route   GET /api/students/stats
// @access  Public
// ─────────────────────────────────────────────────────────────────────────────
const getStats = async (req, res) => {
  try {
    const [total, active, byCourse] = await Promise.all([
      Student.countDocuments(),
      Student.countDocuments({ isActive: true }),
      Student.aggregate([
        { $group: { _id: '$course', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
    ]);

    return sendSuccess(res, 200, 'Stats fetched successfully', {
      totalStudents: total,
      activeStudents: active,
      inactiveStudents: total - active,
      courseBreakdown: byCourse,
    });
  } catch (error) {
    console.error('getStats error:', error);
    return sendError(res, 500, 'Server error while fetching stats');
  }
};

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
  getStats,
};
