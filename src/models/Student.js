const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [50, 'Name cannot exceed 50 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
    },
    course: {
      type: String,
      required: [true, 'Course is required'],
      trim: true,
      enum: {
        values: [
          'Full Stack Development',
          'Data Science',
          'Machine Learning',
          'Cyber Security',
          'Cloud Computing',
          'Mobile Development',
          'DevOps',
          'UI/UX Design',
        ],
        message: '{VALUE} is not a valid course',
      },
    },
    age: {
      type: Number,
      min: [16, 'Age must be at least 16'],
      max: [60, 'Age cannot exceed 60'],
    },
    phone: {
      type: String,
      match: [/^\d{10}$/, 'Phone must be a 10-digit number'],
    },
    enrolledAt: {
      type: Date,
      default: Date.now,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt
  }
);

module.exports = mongoose.model('Student', studentSchema);
