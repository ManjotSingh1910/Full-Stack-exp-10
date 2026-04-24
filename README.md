# Experiment 10 — Student CRUD REST API

**Name:** Manjot Singh  
**Tech Stack:** Node.js · Express.js · MongoDB · Mongoose

---

## 🎯 Objective

- Build REST APIs using Node.js and Express.js
- Connect backend with MongoDB database
- Perform Create, Read, Update, Delete (CRUD) operations
- Test APIs using Postman
- Understand backend routing and controllers

---

## 🧩 Features Implemented

| Feature | Description |
|---------|-------------|
| ➕ Create | Add new student with name, email, course, age, phone |
| 📋 Read All | Fetch all students with pagination, filtering & search |
| 👤 Read One | Fetch a single student record by ID |
| ✏️ Update | Modify existing student data by ID |
| 🗑️ Delete | Remove a student record by ID |
| 📊 Stats | Get total students and course-wise breakdown |

---

## 💻 Tech Stack

| Technology | Purpose |
|------------|---------|
| Node.js | JavaScript runtime |
| Express.js | Web framework & routing |
| MongoDB | NoSQL database |
| Mongoose | MongoDB ODM + schema validation |
| dotenv | Environment variable management |
| cors | Cross-origin request handling |
| morgan | HTTP request logging |
| nodemon | Auto-restart during development |

---

## 📁 Project Structure

```
Full Stack 10/
├── server.js                          ← Entry point
├── .env                               ← Environment variables
├── package.json
├── StudentAPI.postman_collection.json ← Postman collection
├── screenshots/                       ← API test screenshots
└── src/
    ├── app.js                         ← Express app + middleware
    ├── seed.js                        ← Sample data seeder
    ├── config/
    │   └── db.js                      ← MongoDB connection
    ├── models/
    │   └── Student.js                 ← Mongoose schema + validation
    ├── controllers/
    │   └── studentController.js       ← CRUD business logic
    ├── routes/
    │   └── studentRoutes.js           ← API route definitions
    └── middleware/
        └── errorMiddleware.js         ← Global error handler
```

---

## ⚙️ Setup & Installation

### 1. Clone the repository
```bash
git clone https://github.com/ManjotSingh1910/Full-Stack-exp-10.git
cd Full-Stack-exp-10
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/studentdb
NODE_ENV=development
```

### 4. Start the server
```bash
npm run dev    # Development (auto-restart)
npm start      # Production
```

### 5. Seed sample data (optional)
```bash
npm run seed
```

---

## 🌐 API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| GET | `/api/students` | Get all students |
| GET | `/api/students/stats` | Get statistics |
| GET | `/api/students/:id` | Get student by ID |
| POST | `/api/students` | Create new student |
| PUT | `/api/students/:id` | Update student |
| DELETE | `/api/students/:id` | Delete student |

---

## 📌 Student Schema

```js
{
  name:       String   // required, 2–50 chars
  email:      String   // required, unique, valid format
  course:     String   // required, must be from allowed list
  age:        Number   // 16–60
  phone:      String   // 10-digit number
  isActive:   Boolean  // default: true
  enrolledAt: Date     // default: now
  createdAt:  Date     // auto (timestamps)
  updatedAt:  Date     // auto (timestamps)
}
```

**Allowed courses:**
- Full Stack Development
- Data Science
- Machine Learning
- Cyber Security
- Cloud Computing
- Mobile Development
- DevOps
- UI/UX Design

---

## 🧪 API Testing — Postman Screenshots

### 1. Create Student (POST)

**Request:** `POST /api/students`

```json
{
  "name": "Manjot Singh",
  "email": "manjot.singh@example.com",
  "course": "Full Stack Development",
  "age": 21,
  "phone": "9876543211"
}
```

![Create Student](screenshots/postman_01_create.png)

---

### 2. Get All Students (GET)

**Request:** `GET /api/students`

![Get All Students](screenshots/postman_02_get_all.png)

---

### 3. Get Student by ID (GET)

**Request:** `GET /api/students/:id`

![Get Student by ID](screenshots/postman_03_get_by_id.png)

---

### 4. Update Student (PUT)

**Request:** `PUT /api/students/:id`

```json
{
  "name": "Aarav Sharma",
  "course": "Data Science",
  "age": 23
}
```

![Update Student](screenshots/postman_04_update.png)

---

### 5. Delete Student (DELETE)

**Request:** `DELETE /api/students/:id`

![Delete Student](screenshots/postman_05_delete.png)

---

### 6. Get Stats (GET)

**Request:** `GET /api/students/stats`

![Stats](screenshots/postman_06_stats.png)

---

## 🔁 Sample API Responses

### Create — 201 Created
```json
{
  "success": true,
  "message": "Student created successfully",
  "data": {
    "_id": "665abc123...",
    "name": "Manjot Singh",
    "email": "manjot.singh@example.com",
    "course": "Full Stack Development",
    "age": 21,
    "isActive": true,
    "createdAt": "2026-04-24T06:00:00.000Z"
  }
}
```

### Error — 404 Not Found
```json
{
  "success": false,
  "message": "Student not found"
}
```

### Error — 400 Validation Failed
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": ["Email is required", "Name must be at least 2 characters"]
}
```

---

## 🔑 Key Implementation Concepts

### Controller Pattern (`studentController.js`)
Separates business logic from routing for clean, maintainable code.

### Mongoose Validation
Schema-level validation with custom error messages — no extra validation libraries needed.

### Pagination & Filtering
`GET /api/students?page=1&limit=10&course=Data Science&search=manjot`

### Global Error Handling
Centralized 404 and error middleware ensures consistent JSON error responses across all routes.

---

## 📦 Scripts

```bash
npm run dev    # Start with nodemon (auto-restart)
npm start      # Start in production mode
npm run seed   # Insert 8 sample students into DB
```
