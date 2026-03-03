const Student = require('../models/Student');

exports.getStudents = async (req, res) => {
    try {
        const students = await Student.find().sort({ createdAt: -1 });
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getStudent = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) return res.status(404).json({ message: 'Student not found' });
        res.json(student);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createStudent = async (req, res) => {
    try {
        console.log("Receiving Create Request:", req.body);
        const { name, email, course, grade } = req.body;
        const student = await Student.create({ name, email, course, grade });
        res.status(201).json(student);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.updateStudent = async (req, res) => {
    try {
        const { name, email, course, grade } = req.body;
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            { name, email, course, grade },
            { 
                new: true,           // Returns the updated student
                runValidators: true  // Ensures the new grade is 0-100
            }
        );

        if (!student) return res.status(404).json({ message: 'Student not found' });
        
        // Because of the 'toJSON' setting in the model, 
        // student.status is now included in this response.
        res.json(student); 
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.deleteStudent = async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.json({ message: 'Student deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};