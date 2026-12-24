
const express = require('express');
const mongoose = require('mongoose');

const app = express();

// Middleware
app.use(express.json());

// Student Schema
const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    course: {
        type: String,
        required: true
    },
    branch: {
        type: String,
        required: true
    }
});

// Student Model
const Student = mongoose.model('Student', studentSchema);


// 1. CREATE - POST
app.post('/students', async (req, res) => {
    try {
        const student = new Student(req.body);
        const savedStudent = await student.save();

        res.status(201).json(savedStudent);
    }
    catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});


// 2. READ - GET
app.get('/students', async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json(students);
    }
    catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});


// 3. UPDATE - PUT
app.put('/students/:id', async (req, res) => {
    try {
        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!updatedStudent) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(updatedStudent);
    }
    catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});


// 4. DELETE - DELETE
app.delete('/students/:id', async (req, res) => {
    try {
        const deletedStudent = await Student.findByIdAndDelete(
            req.params.id
        );

        if (!deletedStudent) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully",
            student: deletedStudent
        });
    }
    catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});


// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/Studentdb')
.then(() => {
    console.log("MongoDB Connected Successfully");

    app.listen(3000, () => {
        console.log("Server running on port 3000");
    });
})
.catch((err) => {
    console.log("MongoDB Connection Error:", err);
});
