require('dotenv').config();
const app = require('./src/app');
const connectDB = require('./src/config/db');

const PORT = process.env.PORT || 5000;

// Connect to MongoDB then start the server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log('─────────────────────────────────────────');
    console.log(`🚀  Server running on http://localhost:${PORT}`);
    console.log(`📦  Environment : ${process.env.NODE_ENV || 'development'}`);
    console.log(`🗄️   Database   : ${process.env.MONGO_URI}`);
    console.log('─────────────────────────────────────────');
  });
});
