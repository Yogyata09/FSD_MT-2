# Student Record Management API

## Project Overview
This project is a REST API for managing student records using Node.js, Express.js, MongoDB and Mongoose.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman

## Database Details
- Database Name: Studentdb
- Collection Name: students

## Installation

1. Initialize the project:
```bash
npm init -y
```

2. Install dependencies:
```bash
npm install express mongoose
```

3. Start the server:
```bash
node server.js
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /students | Add a new student |
| GET | /students | Retrieve all students |
| PUT | /students/:id | Update student by ID |
| DELETE | /students/:id | Delete student by ID |

## Student Schema

- name: String
- age: Number
- course: String
- branch: String

## Sample JSON Request

```json
{
  "name": "Atharv Verma",
  "age": 20,
  "course": "B.tech",
  "branch": "DS"
}
```

## MongoDB Connection

```text
mongodb://127.0.0.1:27017/Studentdb
```

## Testing
All CRUD operations are tested using Postman.

## Author
B.Tech Second Year  
FSD Workshop-1 Practical Assessment  
