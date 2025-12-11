// api/v1/exams.js

const express = require('express');
const router = express.Router();
const Exam = require('../../../model/exam');    
const globals = require('../../../globals');
const basicAuth = require('basic-auth');
const { BASIC_AUTH_USER, BASIC_AUTH_PASS } = globals;
//routes/api/v1/exams.js
// Basic Authentication Middleware
function requireAuth(req, res, next) {
    const credentials = basicAuth(req);
    if (!credentials || credentials.name !== BASIC_AUTH_USER || credentials.pass !== BASIC_AUTH_PASS) {
        res.setHeader('WWW-Authenticate', 'Basic realm="example"');
        return res.status(401).json({ message: 'Access denied' });
    }
    return next();
}
// GET /api/v1/exams - Retrieve all exams
//Implement pagination and filtering by year in Get handler 
router.get('/',  async (req, res) => {
    try {
        const { page = 1, limit = 10, year } = req.query;
        const filter = year ? { year: Number(year) } : {};
        const exams = await Exam.find(filter)
            .limit(Number(limit))
            .skip((Number(page) - 1) * Number(limit));
        res.json(exams);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }   
});
// POST /api/v1/exams - Create a new exam
router.post('/', requireAuth, async (req, res) => {
    const exam = new Exam({
        subject: req.body.subject,
        year: Number(req.body.year),
        totalMarks: Number(req.body.totalMarks)
    });
    try {
        const newExam = await exam.save();
        res.status(201).json(newExam);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }   
});
//put /api/v1/exams/:id - Update an exam by ID
router.put('/:id', requireAuth, async (req, res) => {   
    try {  
        const exam = await Exam.findByIdAndUpdate(
            req.params.id,
            {   
                subject: req.body.subject,
                year: req.body.year,
                totalMarks: req.body.totalMarks
            },
            { new: true, runValidators: true }
        );  
        if (!exam) {
            return res.status(404).json({ message: 'Exam not found' });
        }   
        res.json(exam);
    } catch (err) {  
        res.status(400).json({ message: err.message });
    }   
});
//delete /api/v1/exams/:id - Delete an exam by ID
router.delete('/:id', requireAuth, async (req, res) => {
    try {
        const exam = await Exam.findByIdAndDelete(req.params.id);
        if (!exam) {
            return res.status(404).json({ message: 'Exam not found' });
        }   
        res.json({ message: 'Exam deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
    

module.exports = router;




 


