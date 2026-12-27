# Student REST API (Express + MongoDB)

## Overview
A clean, modular RESTful API built with Node.js, Express, and MongoDB (via Mongoose) for managing student records. Prepared for Experiment 10 (Version Control and GitHub Submission) with `.gitignore`, `.env.example`, and separated models and routes.

## Features
- Create, read, update, and delete student records in MongoDB
- Schema validation (`rollNo`, `name`, `age`, `branch`) with Mongoose
- Environment-based configuration using `dotenv`
- Clean modular structure (`models/` and `routes/`)
- Proper HTTP status codes (`200`, `201`, `400`, `404`, `500`)

## Technology Stack
- **Runtime:** Node.js (ES Modules)
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Config:** dotenv

## Prerequisites
- Node.js (LTS recommended) and npm
- MongoDB running locally on `127.0.0.1:27017` or a MongoDB Atlas URI
- Postman or curl for testing endpoints

## Installation
```bash
npm install
```

## Environment Setup
Copy `.env.example` to `.env` and update values if needed (never commit `.env` to Git):
```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/studentDB
```

## Run Command
```bash
npm start
```

## API Endpoints

| Method | Endpoint | Description | Request Body (JSON) | Success Status |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/` | Health / welcome message | — | `200 OK` |
| `POST` | `/students` | Add a new student | `{"rollNo":"CSE201","name":"Anaya","age":20,"branch":"CSE"}` | `201 Created` |
| `GET` | `/students` | Get all students | — | `200 OK` |
| `PUT` | `/students/:id` | Update a student by `_id` | `{"age":21}` | `200 OK` |
| `DELETE` | `/students/:id` | Delete a student by `_id` | — | `200 OK` |

## Testing Instructions
1. Start MongoDB and run `npm start`.
2. In Postman, send `POST http://localhost:3000/students` with raw JSON body:
   ```json
   {
     "rollNo": "CSE201",
     "name": "Anaya",
     "age": 20,
     "branch": "CSE"
   }
   ```
3. Copy the returned `_id` and test `GET /students`, `PUT /students/{id}`, and `DELETE /students/{id}`.
