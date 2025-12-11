📘 Final Exam Preparation API

A simple RESTful API built with Node.js, Express, and MongoDB to manage exam data.
This project demonstrates CRUD operations, authentication, pagination, filtering, and API documentation using OpenAPI/Swagger.

🚀 Features

CRUD API for Exams

Create, Read, Update, Delete exam records

MongoDB + Mongoose schema

Basic Authentication for protected routes (POST, PUT, DELETE)

Pagination & Filtering

OpenAPI 3.0 Documentation served via Swagger UI

Environment variables via .env

Clean folder structure & Express routing system

📁 Project Structure
.
├── app.js
├── bin
│ └── www
├── globals.js
├── model
│ └── exam.js
├── routes
│ ├── index.js
│ ├── users.js
│ └── api
│ └── v1
│ └── exams.js
├── openapi.yaml
├── README.md
└── package.json

🔧 Installation & Setup
1️⃣ Clone the repository
git clone <your-repo-url>
cd final-prepare-api

2️⃣ Install dependencies
npm install

3️⃣ Create a .env file in the project root:
PORT=3000
MONGO_URI=your-mongodb-connection-string
BASIC_AUTH_USER=admin
BASIC_AUTH_PASS=exam2021

4️⃣ Start the server
npm start

Server runs at:
👉 http://localhost:3000

Swagger docs at:
👉 http://localhost:3000/api-docs

📚 API Endpoints
🔹 GET /api/v1/exams

Retrieve all exams
Supports:

page

limit

year (filter)

Example:

GET http://localhost:3000/api/v1/exams?page=1&limit=5&year=2024

🔹 POST /api/v1/exams (Protected)

Create a new exam.

Basic Auth required
Username & password come from your .env.

Body example:

{
"subject": "Math",
"year": 2025,
"totalMarks": 100
}

🔹 PUT /api/v1/exams/:id (Protected)

Update an existing exam.

{
"subject": "Math - Revised",
"year": 2025,
"totalMarks": 95
}

🔹 DELETE /api/v1/exams/:id (Protected)

Deletes an exam by ID.

🔐 Authentication

Only POST, PUT, and DELETE require authentication.

Use Basic Auth in Postman:

Username: admin
Password: exam2021

(Or whatever your .env specifies.)

🧪 Testing (Postman Examples)
Create exam:
POST http://localhost:3000/api/v1/exams

Update exam:
PUT http://localhost:3000/api/v1/exams/<id>

Delete exam:
DELETE http://localhost:3000/api/v1/exams/<id>

📄 API Documentation (Swagger)

Swagger UI automatically loads openapi.yaml.

Open in browser:
👉 http://localhost:3000/api-docs

🗄️ MongoDB Schema
const examSchema = new mongoose.Schema({
subject: { type: String, required: true },
year: { type: Number, required: true },
totalMarks: { type: Number, required: true, min: 0, max: 100 }
});

✔ Requirements Check

This project includes all major requirements typically needed in a Web APIs course:

Express routing ✔

MongoDB + Mongoose ✔

CRUD ✔

Auth ✔

Pagination + filtering ✔

Error handling ✔

Swagger docs ✔

Good folder structure ✔
