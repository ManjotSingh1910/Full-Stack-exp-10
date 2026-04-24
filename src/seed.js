/**
 * Seed script — run with: npm run seed
 * Drops the students collection and inserts 8 sample records.
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Student = require('./models/Student');

const sampleStudents = [
  {
    name: 'Aarav Sharma',
    email: 'aarav.sharma@example.com',
    course: 'Full Stack Development',
    age: 21,
    phone: '9876543210',
  },
  {
    name: 'Priya Verma',
    email: 'priya.verma@example.com',
    course: 'Data Science',
    age: 23,
    phone: '9123456780',
  },
  {
    name: 'Rohan Mehta',
    email: 'rohan.mehta@example.com',
    course: 'Machine Learning',
    age: 22,
    phone: '9988776655',
  },
  {
    name: 'Sneha Kapoor',
    email: 'sneha.kapoor@example.com',
    course: 'Cloud Computing',
    age: 24,
    phone: '9012345678',
  },
  {
    name: 'Karan Singh',
    email: 'karan.singh@example.com',
    course: 'Cyber Security',
    age: 25,
    phone: '9871234560',
  },
  {
    name: 'Ananya Patel',
    email: 'ananya.patel@example.com',
    course: 'Mobile Development',
    age: 20,
    phone: '9654321098',
  },
  {
    name: 'Vikram Nair',
    email: 'vikram.nair@example.com',
    course: 'DevOps',
    age: 27,
    phone: '9345678901',
  },
  {
    name: 'Ishita Gupta',
    email: 'ishita.gupta@example.com',
    course: 'UI/UX Design',
    age: 22,
    phone: '9234567890',
  },
];

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('✅ Connected to MongoDB');

  await Student.deleteMany({});
  console.log('🗑️  Cleared existing students');

  const inserted = await Student.insertMany(sampleStudents);
  console.log(`🌱  Inserted ${inserted.length} sample students`);

  await mongoose.disconnect();
  console.log('🔌  Disconnected. Seed complete!');
  process.exit(0);
};

seed().catch((err) => {
  console.error('❌ Seed error:', err.message);
  process.exit(1);
});
